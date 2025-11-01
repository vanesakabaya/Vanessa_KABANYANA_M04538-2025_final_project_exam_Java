package com.smart.SmartPaking.Repository;


import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.smart.SmartPaking.entity.ParkingLot;

import java.util.List;

@Repository
public interface ParkingLotRepository extends JpaRepository<ParkingLot, Long> {
    List<ParkingLot> findByCity(String city);
    List<ParkingLot> findByIsActive(boolean isActive);
    
    @Query("SELECT p FROM ParkingLot p WHERE p.availableSlots > 0 AND p.isActive = true")
    List<ParkingLot> findAvailableParkingLots();
    
    @Query("SELECT p FROM ParkingLot p WHERE p.city = ?1 AND p.availableSlots > 0")
    List<ParkingLot> findAvailableParkingLotsByCity(String city);
}