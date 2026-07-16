package com.ecotrack.backend.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class Co2Report {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long reportId;

    private Long sessionId;
    private Double co2Emission;
}
