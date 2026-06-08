package com.example.awf.controller.controller;

import com.example.awf.controller.entity.Contact;
import com.example.awf.controller.service.ContactService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin("*")
public class ContactController {

    @Autowired
    private ContactService service;

    // Save form data
    @PostMapping("/save")
    public Contact saveContact(@RequestBody Contact contact) {
        return service.saveContact(contact);
    }

    // Get all contacts
    @GetMapping("/contacts")
    public List<Contact> getContacts() {
        return service.getAllContacts();
    }
}