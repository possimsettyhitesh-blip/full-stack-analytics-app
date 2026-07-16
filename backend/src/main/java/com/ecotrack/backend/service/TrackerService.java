package com.ecotrack.backend.service;

import com.ecotrack.backend.model.*;
import com.ecotrack.backend.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class TrackerService {
    private final UserRepository userRepository;
    private final SessionRepository sessionRepository;
    private final UsageStatsRepository usageStatsRepository;
    private final Co2ReportRepository co2ReportRepository;

    public Session login(String username, String password) {
        User user = userRepository.findByUsername(username).orElseGet(() -> {
            User newUser = new User();
            newUser.setUsername(username);
            newUser.setPassword(password);
            return userRepository.save(newUser);
        });

        Session session = new Session();
        session.setUserId(user.getId());
        session.setLoginTime(LocalDateTime.now());
        session = sessionRepository.save(session);

        UsageStats stats = new UsageStats();
        stats.setSessionId(session.getSessionId());
        usageStatsRepository.save(stats);

        return session;
    }

    public void track(Long sessionId, String action, String colorMode) {
        UsageStats stats = usageStatsRepository.findById(sessionId).orElseThrow();
        if ("IMAGE_LOAD".equals(action)) {
            stats.setImageCount(stats.getImageCount() + 1);
        } else if ("COLOR_CHANGE".equals(action)) {
            stats.setColorMode(colorMode);
            stats.setDataVolume(stats.getDataVolume() + 20);
        } else if ("CLICK".equals(action)) {
            stats.setRenderTime(stats.getRenderTime() + 10); // assume 10ms per click
        }
        usageStatsRepository.save(stats);
    }

    public Double logout(Long sessionId) {
        Session session = sessionRepository.findById(sessionId).orElseThrow();
        session.setLogoutTime(LocalDateTime.now());

        UsageStats stats = usageStatsRepository.findById(sessionId).orElseThrow();
        double imageEnergy = stats.getImageCount() * 50.0;
        double totalEnergy = imageEnergy + stats.getDataVolume() + stats.getRenderTime();
        double co2Emission = totalEnergy * 0.5;

        session.setTotalCo2(co2Emission);
        sessionRepository.save(session);

        Co2Report report = new Co2Report();
        report.setSessionId(sessionId);
        report.setCo2Emission(co2Emission);
        co2ReportRepository.save(report);

        return co2Emission;
    }

    public List<Co2Report> getAllReports() {
        return co2ReportRepository.findAll();
    }
}
