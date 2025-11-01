package com.smart.SmartPaking.controller;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.smart.SmartPaking.Enum.SlotType;
import com.smart.SmartPaking.entity.ParkingLot;
import com.smart.SmartPaking.entity.ParkingSlot;
import com.smart.SmartPaking.service.ParkingSlotService;

import java.util.List;

@RestController
@RequestMapping("/api/parking-slots")
@CrossOrigin(origins = "http://localhost:3001")
public class ParkingSlotController {

    @Autowired
    private ParkingSlotService parkingSlotService;

    @GetMapping
    public ResponseEntity<List<ParkingSlot>> getAllSlots() {
        return ResponseEntity.ok(parkingSlotService.getAllSlots());
    }
       

    @GetMapping("/{id}")
    public ResponseEntity<ParkingSlot> getSlotById(@PathVariable Long id) {
        return parkingSlotService.getSlotById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/parking-lot/{parkingLotId}")
    public ResponseEntity<List<ParkingSlot>> getSlotsByParkingLot(@PathVariable Long parkingLotId) {
        return ResponseEntity.ok(parkingSlotService.getSlotsByParkingLot(parkingLotId));
    }

    @GetMapping("/parking-lot/{parkingLotId}/available")
    public ResponseEntity<List<ParkingSlot>> getAvailableSlots(@PathVariable Long parkingLotId) {
        return ResponseEntity.ok(parkingSlotService.getAvailableSlots(parkingLotId));
    }

    @GetMapping("/parking-lot/{parkingLotId}/type/{slotType}")
    public ResponseEntity<List<ParkingSlot>> getAvailableSlotsByType(
            @PathVariable Long parkingLotId,
            @PathVariable SlotType slotType) {
        return ResponseEntity.ok(parkingSlotService.getAvailableSlotsByType(parkingLotId, slotType));
    }
    
    
  
    

    @PostMapping
    public ResponseEntity<ParkingSlot> createSlot(@RequestBody ParkingSlot slot) {
        return ResponseEntity.ok(parkingSlotService.createSlot(slot));
    }

    
        		
        		@PutMapping("/{id}")
        public ResponseEntity<ParkingSlot> updateSlot(
                @PathVariable Long id,
                @RequestBody ParkingSlot slotDetails) {
            return ResponseEntity.ok(parkingSlotService.updateSlot(id, slotDetails));
        }

        @DeleteMapping("/{id}")
        public ResponseEntity<Void> deleteSlot(@PathVariable Long id) {
            parkingSlotService.deleteSlot(id);
            return ResponseEntity.noContent().build();
        }
    }