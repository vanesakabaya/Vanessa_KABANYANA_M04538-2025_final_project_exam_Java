package com.smart.SmartPaking.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.smart.SmartPaking.Repository.ParkingRateRepository;
import com.smart.SmartPaking.entity.ParkingRate;




@RestController
@RequestMapping("/api/parkingRates")
@CrossOrigin(origins = "http://localhost:3001")
public class ParkingRateController {

    @Autowired
    private ParkingRateRepository repo;

    @GetMapping
    public List<ParkingRate> getAll() {
        return repo.findAll();
    }

    @PostMapping
    public ParkingRate create(@RequestBody ParkingRate rate) {
        return repo.save(rate);
    }

    @PutMapping("/{id}")
    public ParkingRate update(@PathVariable Long id, @RequestBody ParkingRate rate) {
        rate.setId(id);
        return repo.save(rate);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        repo.deleteById(id);
    }
}
