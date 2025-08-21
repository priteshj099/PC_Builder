package com.example.PCBuilder_backend.Service;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.PCBuilder_backend.Model.User;
import com.example.PCBuilder_backend.Repository.UserRepository;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    public String createUser(User user){
        if(userRepository.existsById(user.getUsername()))
        {
            return "User already exists";
        }
        else{
            userRepository.save(user);
            return "User added successfully";
        }
    }

 public String checkCredentials(User user) {
    if (userRepository.existsById(user.getUsername())) {
        Optional<User> existingUser = userRepository.findById(user.getUsername());
        if (existingUser.isPresent()) {
            String storedPassword = existingUser.get().getPassword();

            // Use .equals() to compare string values
            if (user.getPassword().equals(storedPassword)) {
                return "success";
            }
        }
    }

    return "null";
}


}
