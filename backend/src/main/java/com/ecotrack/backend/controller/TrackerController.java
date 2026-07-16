package com.ecotrack.backend.controller;

import com.ecotrack.backend.model.Co2Report;
import com.ecotrack.backend.model.Session;
import com.ecotrack.backend.service.TrackerService;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class TrackerController {
    private final TrackerService trackerService;

    @PostMapping("/login")
    public Session login(@RequestBody LoginRequest request) {
        return trackerService.login(request.getUsername(), request.getPassword());
    }

    @PostMapping("/track")
    public void track(@RequestBody TrackRequest request) {
        trackerService.track(request.getSessionId(), request.getAction(), request.getColorMode());
    }

    @PostMapping("/logout")
    public Map<String, Double> logout(@RequestBody LogoutRequest request) {
        Double co2 = trackerService.logout(request.getSessionId());
        return Map.of("co2Emission", co2);
    }

    @GetMapping("/reports")
    public List<Co2Report> getReports() {
        return trackerService.getAllReports();
    }
}

@Data
class LoginRequest {
    private String username;
    private String password;
}

@Data
class TrackRequest {
    private Long sessionId;
    private String action;
    private String colorMode;
}

@Data
class LogoutRequest {
    private Long sessionId;
}
