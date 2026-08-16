package com.example.demo.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

import com.example.demo.entity.login;
import com.example.demo.repository.loginRepository;

@Controller
public class logincontroller {

    @Autowired
    loginRepository repo;
    
    @GetMapping("/userlogin")
    public String showwater(Model model) {

        model.addAttribute("userlogin",new login());

        return "/html/userlogin";
    }
    
    @PostMapping("/login")
    public String save(@ModelAttribute login login) {

        repo.save(login);

    return "redirect:/dashboard";
    }
}