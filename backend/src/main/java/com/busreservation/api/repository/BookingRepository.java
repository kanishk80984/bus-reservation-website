package com.busreservation.api.repository;

import java.util.List;
import java.util.Optional;
import org.springframework.data.mongodb.repository.MongoRepository;
import com.busreservation.api.model.Booking;

public interface BookingRepository extends MongoRepository<Booking, String> {
    List<Booking> findByUserIdOrderByBookingDateDesc(String userId);
    Optional<Booking> findByBookingId(String bookingId);
}
