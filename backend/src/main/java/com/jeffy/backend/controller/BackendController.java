package com.jeffy.backend.controller;

import java.util.ArrayList;
import java.util.List;

import org.springframework.core.annotation.MergedAnnotations.Search;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

import com.jeffy.backend.model.SearchResult;
import com.jeffy.backend.model.ShowDetails;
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
    public List<SearchResult> getSearchResults(@PathVariable String name){
        List<SearchResult> shows = backendService.searchShows(name).getResults();
        List<SearchResult> movies = backendService.searchMovies(name).getResults();
        List<SearchResult> res = new ArrayList<>();
        int i = 0;
        int j = 0;
        while (i < movies.size() && j < shows.size()){
            SearchResult movie = movies.get(i);
            SearchResult show = shows.get(j);
            if (movie.getPopularity() >= show.getPopularity()){
                res.add(movie);
                i+=1;
            }else{
                res.add(show);
                j+=1;
            }
        }
        while(i < movies.size()){
            res.add(movies.get(i));
            i+=1;
        }
        while(j < shows.size()){
            res.add(shows.get(j));
            j+=1;
        }
        return res;
    }
    @GetMapping("/popular")
    public List<SearchResult> getPopularResults(){
        List<SearchResult> movies = backendService.getPopularMovies().getResults();
        List<SearchResult> shows = backendService.getPopularShows().getResults();
        List<SearchResult> res = new ArrayList<>();
        int i = 0;
        int j = 0;
        while (i < movies.size() && j < shows.size()){
            SearchResult movie = movies.get(i);
            SearchResult show = shows.get(j);
            if (movie.getPopularity() >= show.getPopularity()){
                res.add(movie);
                i+=1;
            }else{
                res.add(show);
                j+=1;
            }
        }
        while(i < movies.size()){
            res.add(movies.get(i));
            i+=1;
        }
        while(j < shows.size()){
            res.add(shows.get(j));
            j+=1;
        }
        return res;
    }
    @GetMapping("popularShows")
    public List<SearchResult> getPopularShows(){
        return backendService.getPopularShows().getResults();
    }
    @GetMapping("popularMovies")
    public List<SearchResult> getPopularMovies(){
        return backendService.getPopularMovies().getResults();
    }
    @GetMapping("/carousel")
    public List<SearchResult> getCarouselItems(){
        List<SearchResult> movies =  backendService.getPopularMovies().getResults();
        List<SearchResult> shows =  backendService.getPopularShows().getResults();
        List<SearchResult> res = new ArrayList<>();
        for(int i = 0; i < 5; i++){
            res.add(movies.get(i));
            res.add(shows.get(i));
        }
        return res;
    }
    @GetMapping("/getShowDetails/{name}")
    public ShowDetails getShowDetails(@PathVariable String name){
        return backendService.getShowDetails(name);
    }
}
