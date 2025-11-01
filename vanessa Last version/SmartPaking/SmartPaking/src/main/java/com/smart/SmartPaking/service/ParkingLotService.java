package com.smart.SmartPaking.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.smart.SmartPaking.Repository.ParkingLotRepository;
import com.smart.SmartPaking.entity.ParkingLot;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class ParkingLotService {

    @Autowired
    private ParkingLotRepository parkingLotRepository;

    public List<ParkingLot> getAllParkingLots() {
        return parkingLotRepository.findAll();
    }

    public Optional<ParkingLot> getParkingLotById(Long id) {
        return parkingLotRepository.findById(id);
    }

    public List<ParkingLot> getAvailableParkingLots() {
        return parkingLotRepository.findAvailableParkingLots();
    }

    public List<ParkingLot> getParkingLotsByCity(String city) {
        return parkingLotRepository.findAvailableParkingLotsByCity(city);
    }

    public ParkingLot createParkingLot(ParkingLot parkingLot) {
        parkingLot.setCreatedAt(LocalDateTime.now());
        parkingLot.setUpdatedAt(LocalDateTime.now());
        parkingLot.setAvailableSlots(parkingLot.getTotalSlots());
        return parkingLotRepository.save(parkingLot);
    }

    public ParkingLot updateParkingLot(Long id, ParkingLot parkingLotDetails) {
        ParkingLot parkingLot = parkingLotRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Parking lot not found"));

        parkingLot.setName(parkingLotDetails.getName());
        parkingLot.setLocation(parkingLotDetails.getLocation());
        parkingLot.setAddress(parkingLotDetails.getAddress());
        parkingLot.setCity(parkingLotDetails.getCity());
        parkingLot.setZipCode(parkingLotDetails.getZipCode());
        parkingLot.setLatitude(parkingLotDetails.getLatitude());
        parkingLot.setLongitude(parkingLotDetails.getLongitude());
        parkingLot.setOperatingHours(parkingLotDetails.getOperatingHours());
        parkingLot.setContactNumber(parkingLotDetails.getContactNumber());
        parkingLot.setAmenities(parkingLotDetails.getAmenities());
        parkingLot.setActive(parkingLotDetails.isActive());
        parkingLot.setUpdatedAt(LocalDateTime.now());

        return parkingLotRepository.save(parkingLot);
    }

    public void deleteParkingLot(Long id) {
        parkingLotRepository.deleteById(id);
    }

    public void updateAvailableSlots(Long parkingLotId, int change) {
        ParkingLot parkingLot = parkingLotRepository.findById(parkingLotId)
                .orElseThrow(() -> new RuntimeException("Parking lot not found"));
        
        parkingLot.setAvailableSlots(parkingLot.getAvailableSlots() + change);
        parkingLotRepository.save(parkingLot);
    }
}