package br.com.casabrisa.api.repository;

import br.com.casabrisa.api.model.ReservationRequest;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ReservationRequestRepository extends JpaRepository<ReservationRequest, Long> {
    Optional<ReservationRequest> findByIdempotencyKey(String idempotencyKey);
}
