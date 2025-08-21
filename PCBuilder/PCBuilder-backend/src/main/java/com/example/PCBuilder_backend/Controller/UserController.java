package com.example.PCBuilder_backend.Controller;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.PCBuilder_backend.Model.User;
import com.example.PCBuilder_backend.Service.UserService;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

@CrossOrigin
@RestController
@RequestMapping("/PCBuilder")
public class UserController {

    @Autowired
    private UserService userService;

    @PostMapping("/Register")
    public ResponseEntity<Map<String, String>> registerUser(@RequestBody User user) {
        String result=userService.createUser(user);
        return ResponseEntity.ok(Map.of("message",result));
    }

    @PostMapping("/Login")
    public ResponseEntity<Map<String, String>> checkCredentials(@RequestBody User user){
        String result=userService.checkCredentials(user);
        return ResponseEntity.ok(Map.of("message",result));
    }

}
