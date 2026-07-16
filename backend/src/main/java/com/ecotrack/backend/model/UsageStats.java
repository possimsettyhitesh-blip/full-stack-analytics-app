package com.ecotrack.backend.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class UsageStats {
    @Id
    private Long sessionId;

    private Long renderTime = 0L;
    private Long dataVolume = 0L;
    private Long imageCount = 0L;
    private String colorMode = "light";
}
