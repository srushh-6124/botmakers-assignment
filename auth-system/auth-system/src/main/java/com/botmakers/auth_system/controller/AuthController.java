package com.botmakers.auth_system.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import com.botmakers.auth_system.service.AuthService;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:3000")
public class AuthController {

@Autowired
private AuthService authService;

@PostMapping("/register")
public String register() {
return authService.register();
}

@PostMapping("/login")
public String login() {
return authService.login();
}

}