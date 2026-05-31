package com.busreservation.api.service;

import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import com.busreservation.api.dto.AuthDtos.AuthResponse;
import com.busreservation.api.dto.AuthDtos.LoginRequest;
import com.busreservation.api.dto.AuthDtos.RegisterRequest;
import com.busreservation.api.dto.AuthDtos.UpdateProfileRequest;
import com.busreservation.api.dto.AuthDtos.UserResponse;
import com.busreservation.api.exception.ApiException;
import com.busreservation.api.model.Role;
import com.busreservation.api.model.User;
import com.busreservation.api.repository.UserRepository;
import com.busreservation.api.security.JwtService;
import com.busreservation.api.security.UserPrincipalService;

@Service
public class AuthService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;
    private final UserPrincipalService userPrincipalService;

    public AuthService(UserRepository userRepository, PasswordEncoder passwordEncoder,
                       AuthenticationManager authenticationManager, JwtService jwtService,
                       UserPrincipalService userPrincipalService) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.authenticationManager = authenticationManager;
        this.jwtService = jwtService;
        this.userPrincipalService = userPrincipalService;
    }

    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.email())) {
            throw new ApiException(HttpStatus.CONFLICT, "Email already registered.");
        }
        User user = new User();
        user.setName(request.name());
        user.setEmail(request.email());
        user.setPassword(passwordEncoder.encode(request.password()));
        user.setPhone(request.phone());
        user.setRole(Role.USER);
        userRepository.save(user);
        String token = jwtService.generateToken(userPrincipalService.loadUserByUsername(user.getEmail()));
        return new AuthResponse(token, toResponse(user));
    }

    public AuthResponse login(LoginRequest request) {
        authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(request.email(), request.password()));
        User user = findByEmail(request.email());
        String token = jwtService.generateToken(userPrincipalService.loadUserByUsername(user.getEmail()));
        return new AuthResponse(token, toResponse(user));
    }

    public UserResponse profile(String email) {
        return toResponse(findByEmail(email));
    }

    public UserResponse updateProfile(String email, UpdateProfileRequest request) {
        User user = findByEmail(email);
        user.setName(request.name());
        user.setPhone(request.phone());
        return toResponse(userRepository.save(user));
    }

    public User findByEmail(String email) {
        return userRepository.findByEmail(email).orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "User not found."));
    }

    public UserResponse toResponse(User user) {
        return new UserResponse(user.getId(), user.getName(), user.getEmail(), user.getPhone(), user.getRole().name(), user.isBlocked());
    }
}
