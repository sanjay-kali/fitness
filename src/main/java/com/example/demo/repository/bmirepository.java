package com.example.demo.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.demo.entity.bmi;

public interface bmirepository extends JpaRepository<bmi,Integer>{
	
	bmi findFirstByOrderByIdDesc();
}
