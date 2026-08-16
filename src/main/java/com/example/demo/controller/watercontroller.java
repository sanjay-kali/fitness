package com.example.demo.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

import com.example.demo.entity.User_Progress;
import com.example.demo.entity.water;
import com.example.demo.repository.waterRepository;
import com.example.demo.repository.UserProgressRepository;

@Controller
public class watercontroller {

	@Autowired
    private waterRepository waterRepo;

    @Autowired
    private UserProgressRepository progressRepository;
    
    @GetMapping("/water")
    public String showwater(Model model) {

        model.addAttribute("userwater",new water());

        return "/html/water";
    }
    
    @PostMapping("/savewater")
    public String save(@ModelAttribute("waterData") water waterData) {

    	// Save water history
        waterRepo.save(waterData);

        // Get latest progress
        User_Progress progress =
                progressRepository.findFirstByOrderByIdDesc();

        if (progress == null) {
            progress = new User_Progress();
        }

        // Update water
        progress.setWater(waterData.getWaterliter());

        // Save progress
        progressRepository.save(progress);

    return "redirect:/water";
    }
}