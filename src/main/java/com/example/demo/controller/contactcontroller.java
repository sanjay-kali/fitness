package com.example.demo.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;

@Controller
public class contactcontroller {

    @Autowired
    private JavaMailSender mailSender;

    @PostMapping("/contact")
    public String sendMessage(@RequestParam String name,
                              @RequestParam String email,
                              @RequestParam String message) {

        SimpleMailMessage mail = new SimpleMailMessage();

        mail.setTo("sanjayalaguvel@gmail.com");
        System.out.println("Mail sent");
        mail.setReplyTo(email);
        mail.setSubject("Fitness-Tracker");

        mail.setText("Name: " + name
                + "\nEmail: " + email
                + "\n\nMessage:\n" + message);

        mailSender.send(mail);

       return "redirect:/";
    }
}