package com.smart.SmartPaking.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.smart.SmartPaking.entity.ParkingRate;

import java.util.List;

public interface ParkingRateRepository extends JpaRepository<ParkingRate, Long> {
    List<ParkingRate> findByParkingLotId(Long parkingLotId);
}
