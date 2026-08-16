package com.example.demo.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

import com.example.demo.entity.User_Progress;
import com.example.demo.entity.workouts;
import com.example.demo.repository.UserProgressRepository;
import com.example.demo.repository.workoutsRepository;

@Controller
public class workoutscontroller {

	 @Autowired
	    private workoutsRepository workoutsRepo;

	    @Autowired
	    private UserProgressRepository progressRepository;
    
    @GetMapping("/workouts")
    public String showbmi(Model model) {

        model.addAttribute("userwork", new workouts());

        return "/html/workouts";
    }
    
    @PostMapping("/saveWorkout")
    public String save(@ModelAttribute ("userwok") workouts workoutData) {

    	// Save workouts history
        workoutsRepo.save(workoutData);

        // Get latest progress
        User_Progress progress =
                progressRepository.findFirstByOrderByIdDesc();

        if (progress == null) {
            progress = new User_Progress();
        }

        // Update workouts percentage
        progress.setWorkouts(workoutData.getPercentage());

     // Update workouts calories
        progress.setWorkouts(workoutData.getCalories());
        
        // Save progress
        progressRepository.save(progress);


    return "redirect:/workouts";
    }
}