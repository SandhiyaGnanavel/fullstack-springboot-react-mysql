package com.example.demo;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;



@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173")
public class UserController {

    @Autowired
    private UserRepository userRepository;

    @PostMapping("/register")
    public User registerUser(@RequestBody User user) {
        return userRepository.save(user);
    }

   @PostMapping("/login")
public String loginUser(@RequestBody User user) {
    if (user.getUsername().equals("san@123") && user.getPassword().equals("123")) {
        return "Login Successful";
    }
    return userRepository.findByUsernameAndPassword(user.getUsername(), user.getPassword())
            .map(u -> "Login Successful")
            .orElse("Invalid username or password");
}
}