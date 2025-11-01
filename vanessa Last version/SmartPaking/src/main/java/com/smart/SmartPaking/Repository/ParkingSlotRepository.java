package com.smart.SmartPaking.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.smart.SmartPaking.Enum.SlotStatus;
import com.smart.SmartPaking.Enum.SlotType;
import com.smart.SmartPaking.entity.ParkingSlot;

import java.util.List;
import java.util.Optional;

@Repository
public interface ParkingSlotRepository extends JpaRepository<ParkingSlot, Long> {
    List<ParkingSlot> findByParkingLotId(Long parkingLotId);
    List<ParkingSlot> findByStatus(SlotStatus status);
    List<ParkingSlot> findBySlotType(SlotType slotType);
    
    @Query("SELECT ps FROM ParkingSlot ps WHERE ps.parkingLot.id = ?1 AND ps.status = 'AVAILABLE'")
    List<ParkingSlot> findAvailableSlotsByParkingLot(Long parkingLotId);
    
    @Query("SELECT ps FROM ParkingSlot ps WHERE ps.parkingLot.id = ?1 AND ps.slotType = ?2 AND ps.status = 'AVAILABLE'")
    List<ParkingSlot> findAvailableSlotsByTypeAndParkingLot(Long parkingLotId, SlotType slotType);
    
    Optional<ParkingSlot> findBySlotNumber(String slotNumber);
}