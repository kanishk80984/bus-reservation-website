package com.busreservation.api.controller;

import java.time.LocalDate;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import com.busreservation.api.model.Bus;
import com.busreservation.api.service.BusService;

@RestController
@RequestMapping("/api/buses")
public class BusController {
    private final BusService busService;

    public BusController(BusService busService) {
        this.busService = busService;
    }

    @GetMapping
    public List<Bus> search(@RequestParam(required = false) String source,
                            @RequestParam(required = false) String destination,
                            @RequestParam(required = false) LocalDate date) {
        return busService.search(source, destination, date);
    }

    @GetMapping("/{id}")
    public Bus detail(@PathVariable String id) {
        return busService.get(id);
    }
}
