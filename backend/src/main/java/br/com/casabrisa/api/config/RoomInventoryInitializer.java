package br.com.casabrisa.api.config;

import br.com.casabrisa.api.model.Room;
import br.com.casabrisa.api.repository.RoomRepository;
import java.util.List;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

@Component
public class RoomInventoryInitializer implements ApplicationRunner {
    private final RoomRepository roomRepository;

    public RoomInventoryInitializer(RoomRepository roomRepository) {
        this.roomRepository = roomRepository;
    }

    @Override
    @Transactional
    public void run(ApplicationArguments args) {
        if (roomRepository.count() > 0) return;
        List<Room> rooms = List.of(
            new Room("terreo-ar", "Quarto térreo com ar-condicionado", "Térreo", 6, true,
                "1 cama de casal, 1 colchão de casal e 1 beliche", "A única acomodação com configuração e capacidade já informadas."),
            new Room("terreo-2", "Quarto térreo 2", "Térreo", null, false,
                null, "Capacidade e configuração das camas a confirmar com o anfitrião."),
            new Room("superior-1", "Quarto superior 1", "Piso superior", null, false,
                null, "Capacidade e configuração das camas a confirmar com o anfitrião."),
            new Room("superior-2", "Quarto superior 2", "Piso superior", null, false,
                null, "Capacidade e configuração das camas a confirmar com o anfitrião."),
            new Room("superior-3", "Quarto superior 3", "Piso superior", null, false,
                null, "Capacidade e configuração das camas a confirmar com o anfitrião."),
            new Room("superior-4", "Quarto superior 4", "Piso superior", null, false,
                null, "Capacidade e configuração das camas a confirmar com o anfitrião.")
        );
        roomRepository.saveAll(rooms);
    }
}
