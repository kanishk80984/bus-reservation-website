package com.busreservation.api.service;

import java.time.LocalDate;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import com.busreservation.api.dto.BusDtos.BusRequest;
import com.busreservation.api.exception.ApiException;
import com.busreservation.api.model.Bus;
import com.busreservation.api.repository.BusRepository;

@Service
public class BusService {
    private final BusRepository busRepository;

    public BusService(BusRepository busRepository) {
        this.busRepository = busRepository;
    }

    public List<Bus> all() {
        return busRepository.findAll();
    }

    public List<Bus> search(String source, String destination, LocalDate date) {
        if (source == null || destination == null || date == null) {
            return all();
        }
        return busRepository.findBySourceIgnoreCaseAndDestinationIgnoreCaseAndTravelDate(source, destination, date);
    }

    public Bus get(String id) {
        return busRepository.findById(id).orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Bus not found."));
    }

    public Bus create(BusRequest request) {
        return busRepository.save(apply(new Bus(), request));
    }

    public Bus update(String id, BusRequest request) {
        return busRepository.save(apply(get(id), request));
    }

    public void delete(String id) {
        busRepository.deleteById(id);
    }

    private Bus apply(Bus bus, BusRequest request) {
        bus.setBusName(request.busName());
        bus.setBusNumber(request.busNumber());
        bus.setSource(request.source());
        bus.setDestination(request.destination());
        bus.setTravelDate(request.travelDate());
        bus.setDepartureTime(request.departureTime());
        bus.setArrivalTime(request.arrivalTime());
        bus.setDurationMinutes(request.durationMinutes());
        bus.setFare(request.fare());
        bus.setTotalSeats(request.totalSeats());
        bus.setAc(request.ac());
        bus.setBusType(request.busType());
        bus.setRating(request.rating());
        bus.setAmenities(request.amenities());
        return bus;
    }
}
