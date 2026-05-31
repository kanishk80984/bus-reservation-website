package com.busreservation.api.dto;

import java.util.List;
import com.busreservation.api.model.Passenger;

public class BookingDtos {
    public record CreateBookingRequest(String busId, List<Integer> seatNumbers, List<Passenger> passengers, String paymentMethod) {}
    public record BookingResponse(String bookingId, String status, double amount, String message) {}
}
