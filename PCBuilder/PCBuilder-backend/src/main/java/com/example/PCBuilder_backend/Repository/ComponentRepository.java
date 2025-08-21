package com.example.PCBuilder_backend.Repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.PCBuilder_backend.Model.Component;

public interface ComponentRepository extends JpaRepository<Component,String>{

    List<Component> findByComponentType(String componentType);
}
