package com.example.PCBuilder_backend.Model;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;

@Entity
public class Component {

    @Id
    private String componentId;
    private String componentName;
    private int componentPrice;
    private String componentType;

    public String getComponentId(){
        return componentId;
    }

    public void setComponentId(String componentId){
        this.componentId=componentId;
    }

    public String getComponentName(){
        return componentName;
    }

    public void setComponentName(String ComponentName){
        this.componentName=ComponentName;
    }

    public int getComponentPrice(){
        return componentPrice;
    }

    public void setComponentPrice(String ComponentPrice){
        this.componentName=ComponentPrice;
    }

    public String getComponentType(){
        return componentType;
    }

    public void setComponentType(String ComponentType){
        this.componentType=ComponentType;
    }
}
