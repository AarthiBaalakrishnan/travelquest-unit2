
package com.example.travelquest.repositories;

import com.example.travelquest.models.Place;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface PlaceRepository extends JpaRepository<Place, Long> {
    List<Place> findByCityIgnoreCase(String city);
    List<Place> findByCityIgnoreCaseOrCountryIgnoreCase(
            String city, String country
    );
}
