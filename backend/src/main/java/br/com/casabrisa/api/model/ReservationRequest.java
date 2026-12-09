package br.com.casabrisa.api.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.time.ZoneId;

@Entity
@Table(name = "reservation_requests")
public class ReservationRequest {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "full_name", nullable = false, length = 120)
    private String fullName;

    @Column(nullable = false, length = 32)
    private String phone;

    @Column(length = 180)
    private String email;

    @Column(name = "check_in", nullable = false)
    private LocalDate checkIn;

    @Column(name = "check_out", nullable = false)
    private LocalDate checkOut;

    @Column(nullable = false)
    private Integer guests;

    @Column(name = "arrival_time", nullable = false)
    private LocalTime arrivalTime;

    @Column(name = "departure_time", nullable = false)
    private LocalTime departureTime;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "preferred_room_id", nullable = false)
    private Room preferredRoom;

    @Column(name = "whole_house", nullable = false)
    private boolean wholeHouse = true;

    @Column(name = "idempotency_key", unique = true, length = 64)
    private String idempotencyKey;

    @Column(length = 1000)
    private String notes;

    @Column(nullable = false, length = 24)
    private String status = "PENDENTE";

    @Column(name = "created_at", nullable = false)
    private LocalDateTime createdAt;

    protected ReservationRequest() {}

    public ReservationRequest(String fullName, String phone, String email, LocalDate checkIn, LocalDate checkOut,
                              Integer guests, LocalTime arrivalTime, LocalTime departureTime, Room preferredRoom,
                              boolean wholeHouse, String idempotencyKey, String notes) {
        this.fullName = fullName;
        this.phone = phone;
        this.email = email;
        this.checkIn = checkIn;
        this.checkOut = checkOut;
        this.guests = guests;
        this.arrivalTime = arrivalTime;
        this.departureTime = departureTime;
        this.preferredRoom = preferredRoom;
        this.wholeHouse = wholeHouse;
        this.idempotencyKey = idempotencyKey;
        this.notes = notes;
        this.status = "PENDENTE";
    }

    @PrePersist
    void createdAt() {
        if (createdAt == null) createdAt = LocalDateTime.now(ZoneId.of("America/Sao_Paulo"));
    }

    public Long getId() { return id; }
    public String getStatus() { return status; }
}
