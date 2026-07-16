package com.ecotrack.backend.repository;

import com.ecotrack.backend.model.UsageStats;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UsageStatsRepository extends JpaRepository<UsageStats, Long> {
}
