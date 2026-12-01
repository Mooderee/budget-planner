package com.budgetplanner.backend.dto;

import java.math.BigDecimal;

public record SummaryRequestDto(
        BigDecimal totalIncome,
        BigDecimal totalExpense,
        BigDecimal balance) {}
