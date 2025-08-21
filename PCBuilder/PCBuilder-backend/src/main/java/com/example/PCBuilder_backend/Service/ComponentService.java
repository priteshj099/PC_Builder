package com.example.PCBuilder_backend.Service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.PCBuilder_backend.Model.Component;
import com.example.PCBuilder_backend.Repository.ComponentRepository;

@Service
public class ComponentService {

    @Autowired
    private ComponentRepository componentRepository;

    public Component getComponentById(String componentId)
    {
        return componentRepository.findById(componentId).orElse(null);
    }

    public List<Component> getAllComponent(){
        return componentRepository.findAll();
    }

    public List<Component> getComponents(String componentType){
        return componentRepository.findByComponentType(componentType);
    }
}
