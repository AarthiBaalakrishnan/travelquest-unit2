package com.example.travelquest.repositories;

import com.example.travelquest.models.BucketListItem;
import org.springframework.data.jpa.repository.JpaRepository;
public interface BucketListItemRepository extends JpaRepository<BucketListItem, Long> {
}
