package com.busreservation.api.controller;

import java.security.Principal;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.busreservation.api.dto.BookingDtos.BookingResponse;
import com.busreservation.api.dto.BookingDtos.CreateBookingRequest;
import com.busreservation.api.model.Booking;
import com.busreservation.api.service.BookingService;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/bookings")
public class BookingController {
    private final BookingService bookingService;

    public BookingController(BookingService bookingService) {
        this.bookingService = bookingService;
    }

    @PostMapping
    public BookingResponse create(@Valid @RequestBody CreateBookingRequest request, Principal principal) {
        return bookingService.create(principal.getName(), request);
    }

    @GetMapping("/my")
    public List<Booking> my(Principal principal) {
        return bookingService.myBookings(principal.getName());
    }

    @PatchMapping("/{bookingId}/cancel")
    public Booking cancel(@PathVariable String bookingId) {
        return bookingService.cancel(bookingId);
    }
}
