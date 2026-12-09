package br.com.casabrisa.api.service;

import br.com.casabrisa.api.dto.CreateReservationRequest;
import br.com.casabrisa.api.dto.ReservationReceipt;
import br.com.casabrisa.api.model.ReservationRequest;
import br.com.casabrisa.api.model.Room;
import br.com.casabrisa.api.repository.ReservationRequestRepository;
import br.com.casabrisa.api.repository.RoomRepository;
import java.time.LocalDate;
import java.time.ZoneId;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ReservationService {
    private static final ZoneId BRASIL = ZoneId.of("America/Sao_Paulo");
    private final ReservationRequestRepository reservationRepository;
    private final RoomRepository roomRepository;

    public ReservationService(ReservationRequestRepository reservationRepository, RoomRepository roomRepository) {
        this.reservationRepository = reservationRepository;
        this.roomRepository = roomRepository;
    }

    @Transactional
    public ReservationReceipt create(CreateReservationRequest request, String idempotencyKey) {
        if (idempotencyKey == null || idempotencyKey.isBlank() || idempotencyKey.length() > 64) {
            throw new IllegalArgumentException("A chave da solicitação é inválida.");
        }
        var previous = reservationRepository.findByIdempotencyKey(idempotencyKey);
        if (previous.isPresent()) {
            ReservationRequest existing = previous.get();
            return new ReservationReceipt(existing.getId(), existing.getStatus(),
                "Este mesmo pedido já foi registrado. Ele permanece pendente; nenhum aviso automático foi enviado ao anfitrião.");
        }

        LocalDate today = LocalDate.now(BRASIL);
        if (request.checkIn().isBefore(today)) {
            throw new IllegalArgumentException("A data de chegada não pode estar no passado.");
        }
        if (!request.checkOut().isAfter(request.checkIn())) {
            throw new IllegalArgumentException("A data de saída precisa ser posterior à data de chegada.");
        }
        if (request.guests() == null || request.guests() < 1 || request.guests() > 16) {
            throw new IllegalArgumentException("A casa recebe de 1 a 16 hóspedes no total.");
        }
        if (Boolean.FALSE.equals(request.wholeHouse())) {
            throw new IllegalArgumentException("A solicitação deste protótipo é para a casa inteira.");
        }
        String phone = request.phone().trim();
        long phoneDigits = phone.chars().filter(Character::isDigit).count();
        boolean invalidPhoneCharacter = phone.chars()
            .anyMatch(character -> !Character.isDigit(character) && "+ ()- .".indexOf(character) < 0);
        if (phoneDigits < 8 || invalidPhoneCharacter) {
            throw new IllegalArgumentException("Informe um telefone válido com pelo menos 8 dígitos.");
        }

        Room preferredRoom = roomRepository.findById(request.preferredRoomId())
            .orElseThrow(() -> new IllegalArgumentException("A preferência de quarto selecionada não foi encontrada."));
        ReservationRequest entity = new ReservationRequest(
            request.fullName().trim(), phone, blankToNull(request.email()),
            request.checkIn(), request.checkOut(), request.guests(), request.arrivalTime(),
            request.departureTime(), preferredRoom, true, idempotencyKey, blankToNull(request.notes())
        );
        ReservationRequest saved = reservationRepository.save(entity);
        return new ReservationReceipt(saved.getId(), saved.getStatus(),
            "Pedido registrado no banco de demonstração. Nenhum aviso foi enviado ao anfitrião e a reserva não está confirmada.");
    }

    private String blankToNull(String value) {
        return value == null || value.isBlank() ? null : value.trim();
    }
}
