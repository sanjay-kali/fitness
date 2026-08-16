package com.example.demo.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.demo.entity.workouts;

public interface workoutsRepository extends JpaRepository<workouts,Integer>{

}
