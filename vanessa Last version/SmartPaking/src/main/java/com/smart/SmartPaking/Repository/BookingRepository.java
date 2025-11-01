package com.smart.SmartPaking.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.smart.SmartPaking.Enum.BookingStatus;
import com.smart.SmartPaking.entity.Booking;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface BookingRepository extends JpaRepository<Booking, Long> {
    List<Booking> findByUserId(Long userId);
    List<Booking> findByParkingSlotId(Long parkingSlotId);
    List<Booking> findByStatus(BookingStatus status);
    Optional<Booking> findByBookingNumber(String bookingNumber);
    
    @Query("SELECT b FROM Booking b WHERE b.user.id = ?1 AND b.status = ?2")
    List<Booking> findByUserIdAndStatus(Long userId, BookingStatus status);
    
    @Query("SELECT b FROM Booking b WHERE b.parkingSlot.id = ?1 AND b.status IN ('CONFIRMED', 'ACTIVE') AND b.startTime <= ?2 AND b.endTime >= ?3")
    List<Booking> findConflictingBookings(Long slotId, LocalDateTime endTime, LocalDateTime startTime);
    
    @Query("SELECT b FROM Booking b WHERE b.user.id = ?1 ORDER BY b.createdAt DESC")
    List<Booking> findRecentBookingsByUser(Long userId);
}
