package com.busreservation.api.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

public class AuthDtos {
    public record RegisterRequest(@NotBlank String name, @Email String email, @NotBlank String password, String phone) {}
    public record LoginRequest(@Email String email, @NotBlank String password) {}
    public record AuthResponse(String token, UserResponse user) {}
    public record UserResponse(String id, String name, String email, String phone, String role, boolean blocked) {}
    public record UpdateProfileRequest(@NotBlank String name, String phone) {}
    public record ForgotPasswordRequest(@Email String email) {}
}
