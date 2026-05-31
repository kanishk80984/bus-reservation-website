package com.busreservation.api.service;

import java.util.Map;
import org.springframework.stereotype.Service;
import com.busreservation.api.dto.AdminDtos.DashboardStats;
import com.busreservation.api.model.BookingStatus;
import com.busreservation.api.model.User;
import com.busreservation.api.repository.BookingRepository;
import com.busreservation.api.repository.BusRepository;
import com.busreservation.api.repository.UserRepository;

@Service
public class AdminService {
    private final UserRepository userRepository;
    private final BusRepository busRepository;
    private final BookingRepository bookingRepository;

    public AdminService(UserRepository userRepository, BusRepository busRepository, BookingRepository bookingRepository) {
        this.userRepository = userRepository;
        this.busRepository = busRepository;
        this.bookingRepository = bookingRepository;
    }

    public DashboardStats stats() {
        double revenue = bookingRepository.findAll().stream()
                .filter(b -> b.getStatus() == BookingStatus.CONFIRMED)
                .mapToDouble(b -> b.getAmount())
                .sum();
        return new DashboardStats(userRepository.count(), busRepository.count(), bookingRepository.count(), revenue,
                Map.of("Jan", revenue * .18, "Feb", revenue * .24, "Mar", revenue * .31, "Apr", revenue * .27));
    }

    public User toggleBlock(String id) {
        User user = userRepository.findById(id).orElseThrow();
        user.setBlocked(!user.isBlocked());
        return userRepository.save(user);
    }
}
