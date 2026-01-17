package com.example.guardianalert.service;

import com.example.guardianalert.entity.Alert;
import com.example.guardianalert.repository.AlertRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AlertService {

    private final AlertRepository repo;

    public AlertService(AlertRepository repo) {
        this.repo = repo;
    }

    public Alert save(Alert alert) {
        return repo.save(alert);
    }

    public List<Alert> all() {
        return repo.findAll();
    }

    public List<Alert> byUser(Long userId) {
        return repo.findByUserId(userId);
    }
}
