package com.busreservation.api.dto;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

public class BusDtos {
    public record BusRequest(
            String busName,
            String busNumber,
            String source,
            String destination,
            LocalDate travelDate,
            LocalTime departureTime,
            LocalTime arrivalTime,
            int durationMinutes,
            double fare,
            int totalSeats,
            boolean ac,
            String busType,
            double rating,
            List<String> amenities
    ) {}

    public record SearchRequest(String source, String destination, LocalDate date) {}
}
