package com.smart.SmartPaking.controller;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

import com.smart.SmartPaking.entity.ParkingLot;
import com.smart.SmartPaking.service.ParkingLotService;

@RestController
@RequestMapping("/api/parking-lots")
@CrossOrigin(origins = "http://localhost:3001")
public class ParkingLotController {

    @Autowired
    private ParkingLotService parkingLotService;

    @GetMapping
    public ResponseEntity<List<ParkingLot>> getAllParkingLots() {
        return ResponseEntity.ok(parkingLotService.getAllParkingLots());
    }

    @GetMapping("/{id}")
    public ResponseEntity<ParkingLot> getParkingLotById(@PathVariable Long id) {
        return parkingLotService.getParkingLotById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/available")
    public ResponseEntity<List<ParkingLot>> getAvailableParkingLots() {
        return ResponseEntity.ok(parkingLotService.getAvailableParkingLots());
    }

    @GetMapping("/city/{city}")
    public ResponseEntity<List<ParkingLot>> getParkingLotsByCity(@PathVariable String city) {
        return ResponseEntity.ok(parkingLotService.getParkingLotsByCity(city));
    }

    @PostMapping
    public ResponseEntity<ParkingLot> createParkingLot(@RequestBody ParkingLot parkingLot) {
        return ResponseEntity.ok(parkingLotService.createParkingLot(parkingLot));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ParkingLot> updateParkingLot(
            @PathVariable Long id,
            @RequestBody ParkingLot parkingLotDetails) {
        return ResponseEntity.ok(parkingLotService.updateParkingLot(id, parkingLotDetails));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteParkingLot(@PathVariable Long id) {
        parkingLotService.deleteParkingLot(id);
        return ResponseEntity.noContent().build();
    }
}