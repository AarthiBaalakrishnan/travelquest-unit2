package com.example.travelquest.controllers;

import com.example.travelquest.models.BucketListItem;
import com.example.travelquest.repositories.BucketListItemRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/bucketlist")

public class BucketListItemController {
    private final BucketListItemRepository repository;
    public BucketListItemController(BucketListItemRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<BucketListItem> getAllItems() {
        return repository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<BucketListItem> getItemById(@PathVariable Long id) {
        return repository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public BucketListItem addItem(@RequestBody BucketListItem item) {
        return repository.save(item);
    }

    @PutMapping("/{id}")
    public ResponseEntity<BucketListItem> updateItem(
            @PathVariable Long id,
            @RequestBody BucketListItem itemDetails) {
        return repository.findById(id).map(item -> {
            item.setPlaceName(itemDetails.getPlaceName());
            item.setCity(itemDetails.getCity());
            item.setCountry(itemDetails.getCountry());
            item.setVisited(itemDetails.isVisited());

            BucketListItem updatedItem = repository.save(item);
            return ResponseEntity.ok(updatedItem);
        }).orElse(ResponseEntity.notFound().build());
        }

        @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteItem(@PathVariable Long id) {
        if (!repository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        repository.deleteById(id);
        return ResponseEntity.noContent().build();
    }

}
