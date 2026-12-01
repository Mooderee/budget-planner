package com.budgetplanner.backend.dto;

import com.budgetplanner.backend.model.TransactionType;
import java.math.BigDecimal;


public record TransactionResponseDto(
        Long id,
        String description,
        BigDecimal amount,
        TransactionType type
){}
