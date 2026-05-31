package com.busreservation.api.controller;

import java.util.List;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.busreservation.api.dto.AdminDtos.DashboardStats;
import com.busreservation.api.dto.BusDtos.BusRequest;
import com.busreservation.api.model.Booking;
import com.busreservation.api.model.Bus;
import com.busreservation.api.model.User;
import com.busreservation.api.repository.UserRepository;
import com.busreservation.api.service.AdminService;
import com.busreservation.api.service.BookingService;
import com.busreservation.api.service.BusService;

@RestController
@RequestMapping("/api/admin")
public class AdminController {
    private final AdminService adminService;
    private final BusService busService;
    private final BookingService bookingService;
    private final UserRepository userRepository;

    public AdminController(AdminService adminService, BusService busService, BookingService bookingService, UserRepository userRepository) {
        this.adminService = adminService;
        this.busService = busService;
        this.bookingService = bookingService;
        this.userRepository = userRepository;
    }

    @GetMapping("/dashboard")
    public DashboardStats dashboard() {
        return adminService.stats();
    }

    @GetMapping("/users")
    public List<User> users() {
        return userRepository.findAll();
    }

    @PatchMapping("/users/{id}/block")
    public User toggleBlock(@PathVariable String id) {
        return adminService.toggleBlock(id);
    }

    @GetMapping("/bookings")
    public List<Booking> bookings() {
        return bookingService.allBookings();
    }

    @PatchMapping("/bookings/{bookingId}/cancel")
    public Booking cancelBooking(@PathVariable String bookingId) {
        return bookingService.cancel(bookingId);
    }

    @PostMapping("/buses")
    public Bus createBus(@RequestBody BusRequest request) {
        return busService.create(request);
    }

    @PutMapping("/buses/{id}")
    public Bus updateBus(@PathVariable String id, @RequestBody BusRequest request) {
        return busService.update(id, request);
    }

    @DeleteMapping("/buses/{id}")
    public void deleteBus(@PathVariable String id) {
        busService.delete(id);
    }
}
