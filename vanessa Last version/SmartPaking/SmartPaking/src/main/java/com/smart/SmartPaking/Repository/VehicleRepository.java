package com.smart.SmartPaking.Repository;


import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.smart.SmartPaking.entity.Vehicle;
import com.smart.SmartPaking.entity.VehicleType;

import java.util.List;
import java.util.Optional;

@Repository
public interface VehicleRepository extends JpaRepository<Vehicle, Long> {
    List<Vehicle> findByUserId(Long userId);
    Optional<Vehicle> findByLicensePlate(String licensePlate);
    List<Vehicle> findByVehicleType(VehicleType vehicleType);
    Optional<Vehicle> findByUserIdAndIsPrimary(Long userId, boolean isPrimary);
}