package com.ecotrack.backend.repository;

import com.ecotrack.backend.model.Co2Report;
import org.springframework.data.jpa.repository.JpaRepository;

public interface Co2ReportRepository extends JpaRepository<Co2Report, Long> {
}
