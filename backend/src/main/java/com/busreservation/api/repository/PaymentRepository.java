package com.busreservation.api.repository;

import java.util.Optional;
import org.springframework.data.mongodb.repository.MongoRepository;
import com.busreservation.api.model.Payment;

public interface PaymentRepository extends MongoRepository<Payment, String> {
    Optional<Payment> findByBookingId(String bookingId);
}
