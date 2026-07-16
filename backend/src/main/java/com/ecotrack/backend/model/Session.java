package com.ecotrack.backend.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Entity
@Data
public class Session {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long sessionId;

    private Long userId;
    private LocalDateTime loginTime;
    private LocalDateTime logoutTime;
    private Double totalCo2;
}
