package com.jeffy.backend.model;


import java.util.ArrayList;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
@JsonIgnoreProperties(ignoreUnknown = true)
public class ShowDetails {
    private ArrayList<Object> seasons;

    public ArrayList<Object> getSeasons() {
        return seasons;
    }

    public void setSeasons(ArrayList<Object> seasons) {
        this.seasons = seasons;
    }
}
