package com.busreservation.api.config;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import com.busreservation.api.model.Bus;
import com.busreservation.api.model.Role;
import com.busreservation.api.model.User;
import com.busreservation.api.repository.BusRepository;
import com.busreservation.api.repository.UserRepository;

@Component
public class DataSeeder implements CommandLineRunner {
    private final UserRepository userRepository;
    private final BusRepository busRepository;
    private final PasswordEncoder passwordEncoder;

    public DataSeeder(UserRepository userRepository, BusRepository busRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.busRepository = busRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        if (!userRepository.existsByEmail("admin@roadwise.com")) {
            User admin = new User();
            admin.setName("RoadWise Admin");
            admin.setEmail("admin@roadwise.com");
            admin.setPhone("9999999999");
            admin.setRole(Role.ADMIN);
            admin.setPassword(passwordEncoder.encode("Admin@123"));
            userRepository.save(admin);
        }
        if (!userRepository.existsByEmail("user@roadwise.com")) {
            User user = new User();
            user.setName("Demo Traveller");
            user.setEmail("user@roadwise.com");
            user.setPhone("8888888888");
            user.setPassword(passwordEncoder.encode("User@123"));
            userRepository.save(user);
        }
        if (busRepository.count() == 0) {
            busRepository.saveAll(List.of(
                    bus("SkyLine Express", "KA-01-AA-2390", "Bengaluru", "Chennai", 740, "Sleeper", true, 4.8, 36, 899, List.of(3, 4, 17)),
                    bus("MetroLink Premium", "MH-12-QR-4421", "Mumbai", "Pune", 210, "Seater", true, 4.6, 40, 499, List.of(8, 9)),
                    bus("Southern Star", "TN-09-BX-7712", "Chennai", "Hyderabad", 690, "Sleeper", true, 4.7, 36, 1099, List.of(12, 13, 14)),
                    bus("GreenMiles Travels", "DL-05-GM-1902", "Delhi", "Jaipur", 330, "Seater", false, 4.3, 42, 599, List.of(1, 2, 20)),
                    bus("Coastal Cruiser", "KL-07-CC-5332", "Kochi", "Bengaluru", 620, "Sleeper", true, 4.9, 30, 1299, List.of(5, 6))
            ));
        }
    }

    private Bus bus(String name, String number, String source, String destination, int minutes, String type, boolean ac,
                    double rating, int seats, double fare, List<Integer> bookedSeats) {
        Bus bus = new Bus();
        bus.setBusName(name);
        bus.setBusNumber(number);
        bus.setSource(source);
        bus.setDestination(destination);
        bus.setTravelDate(LocalDate.now().plusDays(1));
        bus.setDepartureTime(LocalTime.of(21, 30));
        bus.setArrivalTime(LocalTime.of(7, 0));
        bus.setDurationMinutes(minutes);
        bus.setBusType(type);
        bus.setAc(ac);
        bus.setRating(rating);
        bus.setTotalSeats(seats);
        bus.setFare(fare);
        bus.setBookedSeats(bookedSeats);
        bus.setAmenities(List.of("WiFi", "Charging Point", "Water Bottle", "Live Tracking", "Blanket"));
        bus.setReviews(List.of("Clean interiors and punctual staff.", "Smooth booking experience."));
        return bus;
    }
}
