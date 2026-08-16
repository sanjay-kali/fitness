package com.example.demo.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

import com.example.demo.entity.bmi;
import com.example.demo.repository.bmirepository;
import com.example.demo.entity.User_Progress;
import com.example.demo.repository.UserProgressRepository;

@Controller
public class bmicontroller {

    @Autowired
    private bmirepository bmiRepo;

    @Autowired
    private UserProgressRepository progressRepository;
    
    @GetMapping("/bmi")
    public String showbmi(Model model) {

        model.addAttribute("userBMI",new bmi());

        return "/html/bmi";
    }

    @PostMapping("/saveBMI")
    public String save(@ModelAttribute("bmiData") bmi bmiData) {

        // save BMI history
        bmiRepo.save(bmiData);
        
        // Get latest progress record
        User_Progress progress = progressRepository.findFirstByOrderByIdDesc();

        // If no progress record exists, create one
        if (progress == null) {
            progress = new User_Progress();
        }
        
        // Update BMI
        progress.setBmi(bmiData.getBmi());

        // Save progress
        progressRepository.save(progress);

    return "redirect:/bmi";
    }
}