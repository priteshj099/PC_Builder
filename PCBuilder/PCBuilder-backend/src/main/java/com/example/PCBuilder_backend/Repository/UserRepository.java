package com.example.PCBuilder_backend.Repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.PCBuilder_backend.Model.User;

public interface UserRepository extends JpaRepository<User,String>{

}
