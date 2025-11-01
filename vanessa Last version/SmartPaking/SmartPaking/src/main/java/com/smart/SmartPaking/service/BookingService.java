package com.smart.SmartPaking.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.smart.SmartPaking.Enum.BookingStatus;
import com.smart.SmartPaking.Enum.SlotStatus;
import com.smart.SmartPaking.Repository.BookingRepository;
import com.smart.SmartPaking.entity.Booking;
import com.smart.SmartPaking.entity.ParkingSlot;

import java.time.Duration;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class BookingService {

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private ParkingSlotService parkingSlotService;

    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

    public Optional<Booking> getBookingById(Long id) {
        return bookingRepository.findById(id);
    }

    public Optional<Booking> getBookingByNumber(String bookingNumber) {
        return bookingRepository.findByBookingNumber(bookingNumber);
    }

    public List<Booking> getBookingsByUser(Long userId) {
        return bookingRepository.findByUserId(userId);
    }

    public List<Booking> getBookingsByStatus(BookingStatus status) {
        return bookingRepository.findByStatus(status);
    }

    public Booking createBooking(Booking booking) {
        // Check if slot is available
        ParkingSlot slot = parkingSlotService.getSlotById(booking.getParkingSlot().getId())
                .orElseThrow(() -> new RuntimeException("Parking slot not found"));

        if (slot.getStatus() != SlotStatus.AVAILABLE) {
            throw new RuntimeException("Parking slot is not available");
        }

        // Check for conflicting bookings
        List<Booking> conflicts = bookingRepository.findConflictingBookings(
                slot.getId(), 
                booking.getEndTime(), 
                booking.getStartTime()
        );

        if (!conflicts.isEmpty()) {
            throw new RuntimeException("Slot is already booked for this time period");
        }

        // Generate booking number
        booking.setBookingNumber("BK" + UUID.randomUUID().toString().substring(0, 8).toUpperCase());
        
        // Calculate duration and amount
        long hours = Duration.between(booking.getStartTime(), booking.getEndTime()).toHours();
        booking.setDurationHours((int) hours);
        booking.setTotalAmount(hours * slot.getPricePerHour());
        
        booking.setStatus(BookingStatus.PENDING);
        booking.setCreatedAt(LocalDateTime.now());
        booking.setUpdatedAt(LocalDateTime.now());

        // Generate QR code (simplified - you'd use a library for actual QR generation)
        booking.setQrCode(UUID.randomUUID().toString());

        Booking savedBooking = bookingRepository.save(booking);

        // Update slot status
        parkingSlotService.updateSlotStatus(slot.getId(), SlotStatus.RESERVED);

        return savedBooking;
    }

    public Booking confirmBooking(Long bookingId) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking not found"));

        booking.setStatus(BookingStatus.CONFIRMED);
        booking.setUpdatedAt(LocalDateTime.now());

        return bookingRepository.save(booking);
    }

    public Booking checkIn(Long bookingId) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking not found"));

        booking.setActualCheckIn(LocalDateTime.now());
        booking.setStatus(BookingStatus.ACTIVE);
        booking.setUpdatedAt(LocalDateTime.now());

        // Update slot status
        parkingSlotService.updateSlotStatus(booking.getParkingSlot().getId(), SlotStatus.OCCUPIED);

        return bookingRepository.save(booking);
    }

    public Booking checkOut(Long bookingId) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking not found"));

        booking.setActualCheckOut(LocalDateTime.now());
        booking.setStatus(BookingStatus.COMPLETED);
        booking.setUpdatedAt(LocalDateTime.now());

        // Recalculate amount if actual time differs
        if (booking.getActualCheckOut().isAfter(booking.getEndTime())) {
            long extraHours = Duration.between(booking.getEndTime(), booking.getActualCheckOut()).toHours();
            ParkingSlot slot = booking.getParkingSlot();
            booking.setTotalAmount(booking.getTotalAmount() + (extraHours * slot.getPricePerHour()));
        }

        Booking savedBooking = bookingRepository.save(booking);

        // Update slot status
        parkingSlotService.updateSlotStatus(booking.getParkingSlot().getId(), SlotStatus.AVAILABLE);

        return savedBooking;
    }

    public Booking cancelBooking(Long bookingId) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking not found"));

        if (booking.getStatus() == BookingStatus.ACTIVE || booking.getStatus() == BookingStatus.COMPLETED) {
            throw new RuntimeException("Cannot cancel active or completed booking");
        }

        booking.setStatus(BookingStatus.CANCELLED);
        booking.setUpdatedAt(LocalDateTime.now());

        // Update slot status back to available
        parkingSlotService.updateSlotStatus(booking.getParkingSlot().getId(), SlotStatus.AVAILABLE);

        return bookingRepository.save(booking);
    }

    public Booking updateBooking(Long id, Booking bookingDetails) {
        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Booking not found"));

        booking.setStartTime(bookingDetails.getStartTime());
        booking.setEndTime(bookingDetails.getEndTime());
        booking.setSpecialRequests(bookingDetails.getSpecialRequests());
        booking.setUpdatedAt(LocalDateTime.now());

        // Recalculate duration and amount
        long hours = Duration.between(booking.getStartTime(), booking.getEndTime()).toHours();
        booking.setDurationHours((int) hours);
        booking.setTotalAmount(hours * booking.getParkingSlot().getPricePerHour());

        return bookingRepository.save(booking);
    }

    public void deleteBooking(Long id) {
        bookingRepository.deleteById(id);
    }
}