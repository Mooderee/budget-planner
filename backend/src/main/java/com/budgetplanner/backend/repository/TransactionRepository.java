package com.budgetplanner.backend.repository;

import com.budgetplanner.backend.model.Transaction;
import com.budgetplanner.backend.model.TransactionType; // Import your new Enum
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TransactionRepository extends JpaRepository<Transaction, Long> {

    // SELECT * FROM transactions WHERE type = ?
    List<Transaction> findByType(TransactionType type);

}