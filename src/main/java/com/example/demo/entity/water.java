package com.example.demo.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class water {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    private int waterliter;
    private int percentage;
    private int remainingliter;
    public int getId() {
		return id;
	}
	public void setId(int id) {
		this.id = id;
	}
	
	public int getWaterliter() {
		return waterliter;
	}
	public void setWaterliter(int waterliter) {
		this.waterliter = waterliter;
	}
	
	public int getPercentage() {
		return percentage;
	}
	public void setPercentage(int percentage) {
		this.percentage = percentage;
	}
	
	public int getRemainingliter() {
		return remainingliter;
	}
	public void setRemainingliter(int remainingliter) {
		this.remainingliter = remainingliter;
	}
	
	public String getTips() {
		return tips;
	}
	public void setTips(String tips) {
		this.tips = tips;
	}
	private String tips;
	
}
