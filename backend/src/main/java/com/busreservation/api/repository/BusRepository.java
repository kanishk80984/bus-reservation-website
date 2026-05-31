package com.busreservation.api.repository;

import java.time.LocalDate;
import java.util.List;
import org.springframework.data.mongodb.repository.MongoRepository;
import com.busreservation.api.model.Bus;

public interface BusRepository extends MongoRepository<Bus, String> {
    List<Bus> findBySourceIgnoreCaseAndDestinationIgnoreCaseAndTravelDate(String source, String destination, LocalDate travelDate);
}
