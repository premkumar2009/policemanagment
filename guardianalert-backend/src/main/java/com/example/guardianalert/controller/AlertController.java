package com.example.guardianalert.controller;

import com.example.guardianalert.entity.Alert;
import com.example.guardianalert.service.AlertService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/alerts")
@CrossOrigin
public class AlertController {

    private final AlertService service;

    public AlertController(AlertService service) {
        this.service = service;
    }

    @PostMapping
    public Alert create(@RequestBody Alert alert) {
        return service.save(alert);
    }

    @GetMapping
    public List<Alert> all() {
        return service.all();
    }

    @GetMapping("/user/{userId}")
    public List<Alert> byUser(@PathVariable Long userId) {
        return service.byUser(userId);
    }
}
