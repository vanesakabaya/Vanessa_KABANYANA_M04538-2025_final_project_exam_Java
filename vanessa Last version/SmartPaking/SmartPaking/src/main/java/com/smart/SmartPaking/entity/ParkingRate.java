package com.smart.SmartPaking.entity;

import java.time.LocalDateTime;
import java.time.LocalTime;

import org.hibernate.type.SetType;

import com.smart.SmartPaking.Enum.RateType;
import com.smart.SmartPaking.Enum.SlotType;

import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "parking_rates")
public class ParkingRate {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne
    @JoinColumn(name = "parking_lot_id")
    private ParkingLot parkingLot;
    
    @Enumerated(EnumType.STRING)
    private  SlotType  slotType;
    
    @Enumerated(EnumType.STRING)
    private RateType rateType; // HOURLY, DAILY, WEEKLY, MONTHLY
    
    private Double baseRate;
    private Double peakHourRate;
    
    private LocalTime peakStartTime;
    private LocalTime peakEndTime;
    
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
	public Long getId() {
		return id;
	}
	public void setId(Long id) {
		this.id = id;
	}
	public ParkingLot getParkingLot() {
		return parkingLot;
	}
	public void setParkingLot(ParkingLot parkingLot) {
		this.parkingLot = parkingLot;
	}
	public  SlotType getSlotType() {
		return slotType;
	}
	public void setSlotType( SlotType slotType) {
		this.slotType = slotType;
	}
	public RateType getRateType() {
		return rateType;
	}
	public void setRateType(RateType rateType) {
		this.rateType = rateType;
	}
	public Double getBaseRate() {
		return baseRate;
	}
	public void setBaseRate(Double baseRate) {
		this.baseRate = baseRate;
	}
	public Double getPeakHourRate() {
		return peakHourRate;
	}
	public void setPeakHourRate(Double peakHourRate) {
		this.peakHourRate = peakHourRate;
	}
	public LocalTime getPeakStartTime() {
		return peakStartTime;
	}
	public void setPeakStartTime(LocalTime peakStartTime) {
		this.peakStartTime = peakStartTime;
	}
	public LocalTime getPeakEndTime() {
		return peakEndTime;
	}
	public void setPeakEndTime(LocalTime peakEndTime) {
		this.peakEndTime = peakEndTime;
	}
	public LocalDateTime getCreatedAt() {
		return createdAt;
	}
	public void setCreatedAt(LocalDateTime createdAt) {
		this.createdAt = createdAt;
	}
	public LocalDateTime getUpdatedAt() {
		return updatedAt;
	}
	public void setUpdatedAt(LocalDateTime updatedAt) {
		this.updatedAt = updatedAt;
	}
    
    // Getters and Setters
}
