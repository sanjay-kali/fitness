package com.example.demo.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.demo.entity.User_Progress;

public interface UserProgressRepository extends JpaRepository<User_Progress,Integer>{

	User_Progress findFirstByOrderByIdDesc();
}
