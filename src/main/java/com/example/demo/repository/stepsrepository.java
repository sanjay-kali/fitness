package com.example.demo.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.demo.entity.steps;

public interface stepsrepository extends JpaRepository<steps, Integer> {
	
	steps findFirstByOrderByIdDesc();
}