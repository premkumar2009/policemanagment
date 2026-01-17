package com.example.guardianalert.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.guardianalert.entity.User;

public interface UserRepository extends JpaRepository<User, Long> {
}
