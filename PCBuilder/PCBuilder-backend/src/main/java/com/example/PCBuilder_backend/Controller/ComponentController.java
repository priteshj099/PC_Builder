package com.example.PCBuilder_backend.Controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.PCBuilder_backend.Model.Component;
import com.example.PCBuilder_backend.Service.ComponentService;


@CrossOrigin
@RestController
@RequestMapping("/Parts")
public class ComponentController {

    @Autowired
    private ComponentService componentService;

    @GetMapping("/{componentId}")
    public Component getComponentById(@PathVariable String componentId) {
        return componentService.getComponentById(componentId);
    }

    @GetMapping("/path")
    public List<Component> getAllComponent() {
        return componentService.getAllComponent();
    }

    @GetMapping("/component/{componentType}")
    public List<Component> getComponents(@PathVariable String componentType) {
        return componentService.getComponents(componentType);
    }

}
