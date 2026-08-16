package com.example.demo.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

import com.example.demo.entity.calories;
import com.example.demo.repository.caloriesrepository;
import com.example.demo.entity.User_Progress;
import com.example.demo.repository.UserProgressRepository;

@Controller
public class caloriescontroller {

	@Autowired
    private caloriesrepository caloriesRepo;

    @Autowired
    private UserProgressRepository progressRepository;

    
    @GetMapping("/calories")
    public String showbmi(Model model) {

        model.addAttribute("usercal",new calories());

        return "/html/calories";
    }
    
    @PostMapping("/savecalories")
    public String save(@ModelAttribute("caloriesData") calories caloriesData) {

    	 // Save calories history
        caloriesRepo.save(caloriesData);

        // Get latest progress
        User_Progress progress =
                progressRepository.findFirstByOrderByIdDesc();

        if (progress == null) {
            progress = new User_Progress();
        }

        // Update calories
        progress.setCalories(caloriesData.getCalories());

        // Save progress
        progressRepository.save(progress);


    return "redirect:/calories";
    }
}