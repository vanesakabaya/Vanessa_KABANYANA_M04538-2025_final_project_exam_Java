package com.smart.SmartPaking.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.smart.SmartPaking.Enum.SlotStatus;
import com.smart.SmartPaking.Enum.SlotType;
import com.smart.SmartPaking.Repository.ParkingSlotRepository;
import com.smart.SmartPaking.entity.ParkingSlot;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class ParkingSlotService {

    @Autowired
    private ParkingSlotRepository parkingSlotRepository;

    @Autowired
    private ParkingLotService parkingLotService;

    public List<ParkingSlot> getAllSlots() {
        return parkingSlotRepository.findAll();
    }

    public Optional<ParkingSlot> getSlotById(Long id) {
        return parkingSlotRepository.findById(id);
    }

    public List<ParkingSlot> getSlotsByParkingLot(Long parkingLotId) {
        return parkingSlotRepository.findByParkingLotId(parkingLotId);
    }

    public List<ParkingSlot> getAvailableSlots(Long parkingLotId) {
        return parkingSlotRepository.findAvailableSlotsByParkingLot(parkingLotId);
    }

    public List<ParkingSlot> getAvailableSlotsByType(Long parkingLotId, SlotType slotType) {
        return parkingSlotRepository.findAvailableSlotsByTypeAndParkingLot(parkingLotId, slotType);
    }

    public ParkingSlot createSlot(ParkingSlot slot) {
        slot.setStatus(SlotStatus.AVAILABLE);
        slot.setCreatedAt(LocalDateTime.now());
        slot.setUpdatedAt(LocalDateTime.now());
        return parkingSlotRepository.save(slot);
    }

    public ParkingSlot updateSlot(Long id, ParkingSlot slotDetails) {
        ParkingSlot slot = parkingSlotRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Parking slot not found"));

        SlotStatus oldStatus = slot.getStatus();
        
        slot.setSlotNumber(slotDetails.getSlotNumber());
        slot.setSlotType(slotDetails.getSlotType());
        slot.setStatus(slotDetails.getStatus());
        slot.setFloor(slotDetails.getFloor());
        slot.setSection(slotDetails.getSection());
        slot.setPricePerHour(slotDetails.getPricePerHour());
        slot.setUpdatedAt(LocalDateTime.now());

        // Update parking lot available slots if status changed
        if (oldStatus != slotDetails.getStatus()) {
            updateParkingLotAvailability(slot.getParkingLot().getId(), oldStatus, slotDetails.getStatus());
        }

        return parkingSlotRepository.save(slot);
    }

    public void deleteSlot(Long id) {
        parkingSlotRepository.deleteById(id);
    }

    public void updateSlotStatus(Long slotId, SlotStatus newStatus) {
        ParkingSlot slot = parkingSlotRepository.findById(slotId)
                .orElseThrow(() -> new RuntimeException("Parking slot not found"));
        
        SlotStatus oldStatus = slot.getStatus();
        slot.setStatus(newStatus);
        slot.setUpdatedAt(LocalDateTime.now());
        parkingSlotRepository.save(slot);

        // Update parking lot available slots
        updateParkingLotAvailability(slot.getParkingLot().getId(), oldStatus, newStatus);
    }

    private void updateParkingLotAvailability(Long parkingLotId, SlotStatus oldStatus, SlotStatus newStatus) {
        if (oldStatus == SlotStatus.AVAILABLE && newStatus != SlotStatus.AVAILABLE) {
            parkingLotService.updateAvailableSlots(parkingLotId, -1);
        } else if (oldStatus != SlotStatus.AVAILABLE && newStatus == SlotStatus.AVAILABLE) {
            parkingLotService.updateAvailableSlots(parkingLotId, 1);
        }
    }
}