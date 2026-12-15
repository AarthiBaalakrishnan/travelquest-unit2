package com.example.travelquest.controllers;

import com.example.travelquest.models.Place;
import com.example.travelquest.repositories.PlaceRepository;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/places")
public class PlaceController {
    private final PlaceRepository placeRepository;
    public PlaceController(PlaceRepository placeRepository) {

        this.placeRepository = placeRepository;
    }

    @GetMapping
    public List<Place> getAllPlaces() {

        return placeRepository.findAll();
    }
    @GetMapping("/city/{city}")
    public List<Place> getPlaceByCity(@PathVariable String city) {

        return placeRepository.findByCityIgnoreCaseOrCountryIgnoreCase(
                city, city
        );
    }
    @GetMapping("/{id}")
    public ResponseEntity<Place> getPlaceById(@PathVariable Long id) {
        return placeRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public Place createPlace(@RequestBody Place place) {

        return placeRepository.save(place);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Place> updatePlace(
            @PathVariable Long id,
            @RequestBody Place placeDetails) {
        return placeRepository.findById(id).map(place -> {
            place.setName(placeDetails.getName());
            place.setCity(placeDetails.getCity());
            place.setCountry(placeDetails.getCountry());
            place.setDescription(placeDetails.getDescription());
            place.setImageUrl(placeDetails.getImageUrl());
            place.setCategory(placeDetails.getCategory());
            Place updatedPlace = placeRepository.save(place);
            return ResponseEntity.ok(updatedPlace);
        })
                .orElse(ResponseEntity.notFound().build());
    }
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePlace(@PathVariable Long id) {
        if (!placeRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        placeRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }


}