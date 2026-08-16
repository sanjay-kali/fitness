package com.example.demo.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;
import org.springframework.ui.Model;

import com.example.demo.entity.User_Progress;
import com.example.demo.repository.UserProgressRepository;
import com.example.demo.entity.steps;
import com.example.demo.repository.stepsrepository;

@Controller
public class stepscontroller {

    @Autowired
    private stepsrepository stepRepo;

    @Autowired
    private UserProgressRepository progressRepository;

    @GetMapping("/steps")
    public String showSteps(Model model) {

    	model.addAttribute("userSteps", new steps());

        return "html/steps";
    }


    @PostMapping("/saveSteps")
    @ResponseBody
    public String saveSteps(@ModelAttribute("userSteps") steps stepData) {

    	// Save steps history
        stepRepo.save(stepData);


        // Get latest progress record
        User_Progress progress =
                progressRepository.findFirstByOrderByIdDesc();

        // If no progress record exists, create one
        if (progress == null) {

            progress = new User_Progress();

        }

        // Update steps
        progress.setSteps(stepData.getSteps());


        // Save progress
        progressRepository.save(progress);


        return "redirect:/steps" ;
    }
}