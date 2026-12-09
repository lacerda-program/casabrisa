package br.com.casabrisa.api.dto;

import br.com.casabrisa.api.model.Room;

public record RoomResponse(
    Long id,
    String code,
    String name,
    String floor,
    Integer capacity,
    boolean airConditioned,
    String bedDescription,
    String detailNotice
) {
    public static RoomResponse from(Room room) {
        return new RoomResponse(room.getId(), room.getCode(), room.getName(), room.getFloor(),
            room.getCapacity(), room.isAirConditioned(), room.getBedDescription(), room.getDetailNotice());
    }
}
