package com.example.demo.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

import com.example.demo.entity.bmi;
import com.example.demo.entity.User_Progress;
import com.example.demo.repository.bmirepository;
import com.example.demo.repository.UserProgressRepository;

@Controller
public class FitnessTrackerController {
    
    @Autowired
    private bmirepository bmiRepo;
    
    @Autowired
    private UserProgressRepository progressRepository;
    
    @GetMapping("/")
    public String home() {
        return "html/index";
    }

    @GetMapping("/dashboard")
    public String dashboard(Model model) {
    	
    	User_Progress progress = progressRepository.findFirstByOrderByIdDesc();

        model.addAttribute("progress", progress);
        
        return "html/dashboard";
    }
    

}