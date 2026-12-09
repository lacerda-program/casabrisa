package br.com.casabrisa.api.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.time.LocalDate;
import java.time.LocalTime;

public record CreateReservationRequest(
    @NotBlank @Size(max = 120) String fullName,
    @NotBlank @Size(max = 32) String phone,
    @Email @Size(max = 180) String email,
    @NotNull LocalDate checkIn,
    @NotNull LocalDate checkOut,
    @NotNull @Min(1) @Max(16) Integer guests,
    @NotNull LocalTime arrivalTime,
    @NotNull LocalTime departureTime,
    @NotNull Long preferredRoomId,
    Boolean wholeHouse,
    @Size(max = 1000) String notes
) {}
