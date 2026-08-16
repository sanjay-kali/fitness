package com.example.demo.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class User_Progress {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;
    
    private int steps;
    private double bmi;
    private int water;
    private int calories;
    private int workouts;
    
    public User_Progress() {}
    
    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id=id;
    }
    
    public int getSteps() {
        return steps;
    }

    public void setSteps(int steps) {
        this.steps=steps;
    }
   
    public double getBmi() {
        return bmi;
    }

    public void setBmi(double bmi) {
        this.bmi=bmi;
    }


    public int getWater() {
        return water;
    }

    public void setWater(int water) {
        this.water=water;
    }
    
    public int getCalories() {
        return calories;
    }

    public void setCalories(int calories) {
        this.calories= calories;
    }
    
    public int getWorkouts() {
        return workouts;
    }

    public void setWorkouts(int workouts) {
        this.workouts=workouts;
    }
}
