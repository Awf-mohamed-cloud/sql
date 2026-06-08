package com.example.awf.controller.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class ViewController {

    @GetMapping("/")
    public String root() {
        return "redirect:/contact-us";
    }

    @GetMapping("/contact-us")
    public String contactUs() {
        return "forward:/contact-us.html";
    }

    @GetMapping("/contact-list")
    public String contactFormHtml() {
        return "forward:/contact-us.html";
    }
}
