package com.busreservation.api.service;

import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.List;
import java.util.UUID;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import com.busreservation.api.dto.BookingDtos.BookingResponse;
import com.busreservation.api.dto.BookingDtos.CreateBookingRequest;
import com.busreservation.api.exception.ApiException;
import com.busreservation.api.model.Booking;
import com.busreservation.api.model.BookingStatus;
import com.busreservation.api.model.Bus;
import com.busreservation.api.model.Payment;
import com.busreservation.api.model.User;
import com.busreservation.api.repository.BookingRepository;
import com.busreservation.api.repository.BusRepository;
import com.busreservation.api.repository.PaymentRepository;

@Service
public class BookingService {
    private final BookingRepository bookingRepository;
    private final BusRepository busRepository;
    private final PaymentRepository paymentRepository;
    private final AuthService authService;

    public BookingService(BookingRepository bookingRepository, BusRepository busRepository,
                          PaymentRepository paymentRepository, AuthService authService) {
        this.bookingRepository = bookingRepository;
        this.busRepository = busRepository;
        this.paymentRepository = paymentRepository;
        this.authService = authService;
    }

    public BookingResponse create(String userEmail, CreateBookingRequest request) {
        User user = authService.findByEmail(userEmail);
        Bus bus = busRepository.findById(request.busId()).orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Bus not found."));
        if (request.seatNumbers() == null || request.seatNumbers().isEmpty()) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Select at least one seat.");
        }
        HashSet<Integer> booked = new HashSet<>(bus.getBookedSeats());
        boolean hasConflict = request.seatNumbers().stream().anyMatch(booked::contains);
        if (hasConflict) {
            throw new ApiException(HttpStatus.CONFLICT, "One or more selected seats are already booked.");
        }
        bus.getBookedSeats().addAll(request.seatNumbers());
        busRepository.save(bus);

        Booking booking = new Booking();
        booking.setBookingId("BR-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase());
        booking.setUserId(user.getId());
        booking.setBusId(bus.getId());
        booking.setSeatNumbers(request.seatNumbers());
        booking.setPassengers(request.passengers());
        booking.setAmount(bus.getFare() * request.seatNumbers().size());
        booking.setBookingDate(LocalDateTime.now());
        bookingRepository.save(booking);

        Payment payment = new Payment();
        payment.setBookingId(booking.getBookingId());
        payment.setPaymentMethod(request.paymentMethod());
        payment.setAmount(booking.getAmount());
        payment.setPaidAt(LocalDateTime.now());
        paymentRepository.save(payment);

        return new BookingResponse(booking.getBookingId(), booking.getStatus().name(), booking.getAmount(), "Ticket confirmation email queued.");
    }

    public List<Booking> myBookings(String email) {
        User user = authService.findByEmail(email);
        return bookingRepository.findByUserIdOrderByBookingDateDesc(user.getId());
    }

    public List<Booking> allBookings() {
        return bookingRepository.findAll();
    }

    public Booking cancel(String bookingId) {
        Booking booking = bookingRepository.findByBookingId(bookingId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Booking not found."));
        booking.setStatus(BookingStatus.CANCELLED);
        Bus bus = busRepository.findById(booking.getBusId()).orElse(null);
        if (bus != null) {
            bus.getBookedSeats().removeAll(booking.getSeatNumbers());
            busRepository.save(bus);
        }
        return bookingRepository.save(booking);
    }
}
