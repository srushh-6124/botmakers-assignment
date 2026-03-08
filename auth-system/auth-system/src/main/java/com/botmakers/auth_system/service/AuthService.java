package com.botmakers.auth_system.service;

import org.springframework.stereotype.Service;

@Service
public class AuthService {

    public String register() {
        return "User Registered";
    }

    public String login() {
        return "User Logged In";
    }
}