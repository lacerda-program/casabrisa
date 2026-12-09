package br.com.casabrisa.api.controller;

import br.com.casabrisa.api.dto.RoomResponse;
import br.com.casabrisa.api.model.Room;
import br.com.casabrisa.api.repository.RoomRepository;
import java.util.Comparator;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/rooms")
public class RoomController {
    private final RoomRepository roomRepository;

    public RoomController(RoomRepository roomRepository) {
        this.roomRepository = roomRepository;
    }

    @GetMapping
    public List<RoomResponse> list() {
        return roomRepository.findAll().stream()
            .sorted(Comparator.comparing(Room::getId))
            .map(RoomResponse::from)
            .toList();
    }
}
