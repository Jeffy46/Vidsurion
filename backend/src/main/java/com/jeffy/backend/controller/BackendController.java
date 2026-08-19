package com.jeffy.backend.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

import com.jeffy.backend.dto.SearchResults;
import com.jeffy.backend.model.SearchResult;
import com.jeffy.backend.service.BackendService;

@RestController
public class BackendController {
    private final BackendService backendService;
    public BackendController(BackendService backendService){
        this.backendService = backendService;
        System.out.println("controler made");
    }

    @GetMapping("/{name}")
    public SearchResult getFirstResult(@PathVariable String name){
        SearchResults searchResults = backendService.searchByName(name);
        SearchResult firstResult = searchResults.getResults().get(0);
        return firstResult;
    }
    
}
