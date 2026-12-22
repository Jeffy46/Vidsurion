package com.jeffy.backend.config;

import java.io.IOException;
import java.net.URI;
import java.util.List;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.core.Authentication;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import com.jeffy.backend.service.UserService;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    private final UserService userService;
    private final String frontendUrl;
    private final String corsAllowedOrigin;

    public SecurityConfig(
            UserService userService,
            @Value("${app.frontend-url:http://localhost:3000}") String frontendUrl,
            @Value("${app.cors-allowed-origin:}") String corsAllowedOrigin) {
        this.userService = userService;
        this.frontendUrl = normalizeUrl(frontendUrl);
        this.corsAllowedOrigin = resolveCorsOrigin(this.frontendUrl, corsAllowedOrigin);
    }

    // Configures CORS to allow credentialed requests from the frontend origin.
    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration config = new CorsConfiguration();
        config.setAllowedOrigins(List.of(corsAllowedOrigin));
        config.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "OPTIONS", "HEAD"));
        config.setAllowedHeaders(List.of("*"));
        config.setAllowCredentials(true);

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", config);
        return source;
    }

    // Defines route authorization, Google OAuth login, and session logout behavior.
    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
                .cors(Customizer.withDefaults())
                .csrf(csrf -> csrf.disable())
                .authorizeHttpRequests(auth -> auth
                        .requestMatchers("/favorites/**").authenticated()
                        .anyRequest().permitAll())
                .exceptionHandling(ex -> ex
                        .defaultAuthenticationEntryPointFor(
                                (request, response, authException) -> response
                                        .sendError(HttpServletResponse.SC_UNAUTHORIZED, "Unauthorized"),
                                request -> request.getRequestURI().startsWith("/favorites")))
                .oauth2Login(oauth2 -> oauth2
                        .successHandler(this::handleOAuthSuccess)
                        .failureHandler((request, response, exception) -> response
                                .sendRedirect(frontendUrl + "/login?error=oauth_failed")))
                .logout(logout -> logout
                        .logoutUrl("/auth/logout")
                        .invalidateHttpSession(true)
                        .deleteCookies("JSESSIONID")
                        .logoutSuccessHandler((request, response, authentication) -> response
                                .setStatus(HttpServletResponse.SC_NO_CONTENT)));

        return http.build();
    }

    // Provisions the authenticated user and redirects to the appropriate frontend route.
    private void handleOAuthSuccess(
            HttpServletRequest request,
            HttpServletResponse response,
            Authentication authentication) throws IOException {
        if (userService.findOrCreateUser(authentication).isEmpty()) {
            response.sendRedirect(frontendUrl + "/login?error=missing_email");
            return;
        }
        response.sendRedirect(frontendUrl + "/favorites");
    }

    // Strips trailing slashes from a configured URL.
    private String normalizeUrl(String url) {
        return url.replaceAll("/+$", "");
    }

    // Uses the explicit CORS origin override or derives scheme://host[:port] from the frontend URL.
    private String resolveCorsOrigin(String normalizedFrontendUrl, String override) {
        if (override != null && !override.isBlank()) {
            return normalizeUrl(override.trim());
        }
        try {
            URI uri = URI.create(normalizedFrontendUrl);
            if (uri.getScheme() != null && uri.getAuthority() != null) {
                return uri.getScheme() + "://" + uri.getAuthority();
            }
        } catch (IllegalArgumentException ignored) {
            // Fall through to returning the normalized frontend URL.
        }
        return normalizedFrontendUrl;
    }
}
