package com.example.guardianalert.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.guardianalert.entity.Alert;

public interface AlertRepository extends JpaRepository<Alert, Long> {
    List<Alert> findByUserId(Long userId);
}
