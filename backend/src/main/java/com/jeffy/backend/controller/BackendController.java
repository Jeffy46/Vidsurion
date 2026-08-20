package com.jeffy.backend.controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

import com.jeffy.backend.model.SearchResult;
import com.jeffy.backend.service.BackendService;

@RestController
@CrossOrigin("*")
public class BackendController {
    private final BackendService backendService;
    public BackendController(BackendService backendService){
        this.backendService = backendService;
        System.out.println("controler made");
    }

    @GetMapping("/{name}")
    public List<SearchResult> getFirstResult(@PathVariable String name){
        List<SearchResult> results = backendService.searchByName(name).getResults();
        return results;
    }
}
