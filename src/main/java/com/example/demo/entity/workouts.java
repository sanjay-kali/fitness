package com.example.demo.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class workouts {

	@Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;
	
	private String yourlevel;
	private String exerciseList;
	private int percentage;
	private int calories;
	private int timer;
	public int getId() {
		return id;
	}
	public void setId(int id) {
		this.id = id;
	}
	public String getYourlevel() {
		return yourlevel;
	}
	public void setYourlevel(String yourlevel) {
		this.yourlevel = yourlevel;
	}
	
	public String getExerciseList() {
		return exerciseList;
	}
	public void setExerciseList(String exerciseList) {
		this.exerciseList = exerciseList;
	}
	public int getPercentage() {
		return percentage;
	}
	public void setPercentage(int percentage) {
		this.percentage = percentage;
	}
	public int getCalories() {
		return calories;
	}
	public void setCalories(int calories) {
		this.calories = calories;
	}
	public int getTimer() {
		return timer;
	}
	public void setTimer(int timer) {
		this.timer = timer;
	}
	
}
