package com.jeffy.backend.controller;

import java.util.LinkedHashMap;
import java.util.Map;
import java.util.Optional;

import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.jeffy.backend.model.auth.User;
import com.jeffy.backend.service.UserService;

@RestController
@RequestMapping("/auth")
public class AuthController {

    private final UserService userService;

    public AuthController(UserService userService) {
        this.userService = userService;
    }

    // Returns the current session's authentication status and user profile details.
    @GetMapping("/me")
    public Map<String, Object> getCurrentUser(Authentication authentication) {
        Optional<User> userOpt = userService.findOrCreateUser(authentication);
        if (userOpt.isEmpty()) {
            return Map.of("authenticated", false);
        }

        User user = userOpt.get();
        Map<String, Object> response = new LinkedHashMap<>();
        response.put("authenticated", true);
        response.put("id", user.getId());
        response.put("email", user.getEmail());

        if (authentication.getPrincipal() instanceof OAuth2User oauth2User) {
            response.put("name", oauth2User.getAttribute("name"));
            response.put("picture", oauth2User.getAttribute("picture"));
        }

        return response;
    }
}
