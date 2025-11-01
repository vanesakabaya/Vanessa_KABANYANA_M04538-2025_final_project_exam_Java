package com.smart.SmartPaking.service;


import java.util.List;

import org.springframework.stereotype.Service;

import com.smart.SmartPaking.Repository.ParkingRateRepository;
import com.smart.SmartPaking.entity.ParkingRate;


@Service
public class ParkingRateService {

    private final ParkingRateRepository parkingRateRepository;

    public ParkingRateService(ParkingRateRepository parkingRateRepository) {
        this.parkingRateRepository = parkingRateRepository;
    }

    public List<ParkingRate> getAllRates() {
        return parkingRateRepository.findAll();
    }

    public List<ParkingRate> getRatesByParkingLot(Long parkingLotId) {
        return parkingRateRepository.findByParkingLotId(parkingLotId);
    }

    public ParkingRate saveRate(ParkingRate rate) {
        return parkingRateRepository.save(rate);
    }

    public void deleteRate(Long id) {
        parkingRateRepository.deleteById(id);
    }
}

