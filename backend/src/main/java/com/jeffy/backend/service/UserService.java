package com.jeffy.backend.service;

import java.util.Optional;

import org.springframework.security.authentication.AnonymousAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.jeffy.backend.model.auth.User;
import com.jeffy.backend.repository.UserRepository;

@Service
public class UserService {

    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    // Returns whether the authentication represents a logged-in non-anonymous user.
    public boolean isAuthenticated(Authentication authentication) {
        return authentication != null
                && authentication.isAuthenticated()
                && !(authentication instanceof AnonymousAuthenticationToken);
    }

    // Extracts and normalizes the email address from an authenticated principal.
    public Optional<String> extractEmail(Authentication authentication) {
        if (!isAuthenticated(authentication)) {
            return Optional.empty();
        }
        if (authentication.getPrincipal() instanceof OAuth2User oauth2User) {
            String email = oauth2User.getAttribute("email");
            if (email != null && !email.isBlank()) {
                return Optional.of(normalizeEmail(email));
            }
        }
        String name = authentication.getName();
        if (name != null && !name.isBlank()) {
            return Optional.of(normalizeEmail(name));
        }
        return Optional.empty();
    }

    // Finds an existing user by normalized email or creates a new user record.
    @Transactional
    public User findOrCreateByEmail(String email) {
        String normalized = normalizeEmail(email);
        return userRepository.findByEmail(normalized)
                .orElseGet(() -> {
                    User user = new User();
                    user.setEmail(normalized);
                    return userRepository.save(user);
                });
    }

    // Finds or creates a user record for the given authentication token.
    @Transactional
    public Optional<User> findOrCreateUser(Authentication authentication) {
        return extractEmail(authentication).map(this::findOrCreateByEmail);
    }

    // Trims and lowercases an email address for consistent lookup.
    private String normalizeEmail(String email) {
        return email.trim().toLowerCase();
    }
}
