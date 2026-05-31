package com.busreservation.api.controller;

import java.security.Principal;
import java.util.Map;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.busreservation.api.dto.AuthDtos.AuthResponse;
import com.busreservation.api.dto.AuthDtos.ForgotPasswordRequest;
import com.busreservation.api.dto.AuthDtos.LoginRequest;
import com.busreservation.api.dto.AuthDtos.RegisterRequest;
import com.busreservation.api.dto.AuthDtos.UpdateProfileRequest;
import com.busreservation.api.dto.AuthDtos.UserResponse;
import com.busreservation.api.service.AuthService;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/register")
    public AuthResponse register(@Valid @RequestBody RegisterRequest request) {
        return authService.register(request);
    }

    @PostMapping("/login")
    public AuthResponse login(@Valid @RequestBody LoginRequest request) {
        return authService.login(request);
    }

    @PostMapping("/forgot-password")
    public Map<String, String> forgotPassword(@Valid @RequestBody ForgotPasswordRequest request) {
        return Map.of("message", "Password reset instructions sent if the email exists.");
    }

    @GetMapping("/me")
    public UserResponse me(Principal principal) {
        return authService.profile(principal.getName());
    }

    @PatchMapping("/me")
    public UserResponse update(@Valid @RequestBody UpdateProfileRequest request, Principal principal) {
        return authService.updateProfile(principal.getName(), request);
    }
}
