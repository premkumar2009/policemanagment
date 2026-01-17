package com.example.guardianalert.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.guardianalert.entity.User;
import com.example.guardianalert.repository.UserRepository;

@Service
public class UserService {

    private final UserRepository repo;

    public UserService(UserRepository repo) {
        this.repo = repo;
    }

    public User save(User user) {
        return repo.save(user);
    }

    public List<User> findAll() {
        return repo.findAll();
    }

    public User find(Long id) {
        return repo.findById(id).orElse(null);
    }
}
