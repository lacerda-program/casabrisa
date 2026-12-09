package br.com.casabrisa.api.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "rooms")
public class Room {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 40)
    private String code;

    @Column(nullable = false, length = 160)
    private String name;

    @Column(name = "floor_name", nullable = false, length = 40)
    private String floor;

    private Integer capacity;

    @Column(name = "air_conditioned", nullable = false)
    private boolean airConditioned;

    @Column(name = "bed_description", length = 400)
    private String bedDescription;

    @Column(name = "detail_notice", nullable = false, length = 400)
    private String detailNotice;

    protected Room() {}

    public Room(String code, String name, String floor, Integer capacity, boolean airConditioned, String bedDescription, String detailNotice) {
        this.code = code;
        this.name = name;
        this.floor = floor;
        this.capacity = capacity;
        this.airConditioned = airConditioned;
        this.bedDescription = bedDescription;
        this.detailNotice = detailNotice;
    }

    public Long getId() { return id; }
    public String getCode() { return code; }
    public String getName() { return name; }
    public String getFloor() { return floor; }
    public Integer getCapacity() { return capacity; }
    public boolean isAirConditioned() { return airConditioned; }
    public String getBedDescription() { return bedDescription; }
    public String getDetailNotice() { return detailNotice; }
}
