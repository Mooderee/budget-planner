package com.budgetplanner.backend.controller;

import com.budgetplanner.backend.dto.SummaryRequestDto;
import com.budgetplanner.backend.dto.TransactionRequestDto;
import com.budgetplanner.backend.dto.TransactionResponseDto;
import com.budgetplanner.backend.model.TransactionType;
import com.budgetplanner.backend.service.TransactionService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/transactions")
@CrossOrigin(origins = "${cors.allowed-origins}")
public class TransactionController {

    private final TransactionService transactionService;

    public TransactionController(TransactionService transactionService) {
        this.transactionService = transactionService;
    }

    @GetMapping
    public ResponseEntity<List<TransactionResponseDto>> getAll() {
        return ResponseEntity.ok(transactionService.getAll());
    }

    @GetMapping("/expenses")
    public ResponseEntity<List<TransactionResponseDto>> getExpenses() {
        return ResponseEntity.ok(transactionService.getByType(TransactionType.EXPENSE));
    }

    @GetMapping("/incomes")
    public ResponseEntity<List<TransactionResponseDto>> getIncomes() {
        return ResponseEntity.ok(transactionService.getByType(TransactionType.INCOME));
    }

    @GetMapping("/summary")
    public ResponseEntity<SummaryRequestDto> getSummary() {
        return ResponseEntity.ok(transactionService.getSummary());
    }

    @PostMapping("/expenses")
    public ResponseEntity<?> createExpense(@Valid @RequestBody TransactionRequestDto request, BindingResult bindingResult) {

        if (bindingResult.hasErrors()) {
            return ResponseEntity.badRequest().body("Validation failed: Please ensure all fields are correct and positive.");
        }

        try{
            TransactionResponseDto savedExpense = transactionService.saveTransaction(request, TransactionType.EXPENSE);
            return ResponseEntity.status(HttpStatus.CREATED).body(savedExpense);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(("An unexpected error occurred while saving the expense."));
        }
    }

    @PostMapping("/incomes")
    public ResponseEntity<?> createIncome(@Valid @RequestBody TransactionRequestDto request, BindingResult bindingResult) {

        if (bindingResult.hasErrors()) {
            return ResponseEntity.badRequest().body("Validation failed: Please ensure all fields are correct and positive.");
        }

        try{
            TransactionResponseDto savedIncomes = transactionService.saveTransaction(request, TransactionType.INCOME);
            return ResponseEntity.status(HttpStatus.CREATED).body(savedIncomes);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(("An unexpected error occurred while saving the incomes."));
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteTransaction(@PathVariable Long id) {
        try{
            transactionService.deleteTransaction(id);
            return ResponseEntity.noContent().build();
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Failed to delete transaction. It may not exist.");
        }

    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateTransaction(
            @PathVariable Long id,
            @Valid @RequestBody TransactionRequestDto request,
            BindingResult bindingResult) {

        if (bindingResult.hasErrors()) {
            return ResponseEntity.badRequest().body("Validation failed: Please ensure all fields are correct and positive.");
        }

        try{
            TransactionResponseDto updated =  transactionService.updateTransaction(id, request);

            return updated != null
                    ? ResponseEntity.ok(updated)
                    : ResponseEntity.status(HttpStatus.NOT_FOUND).body("Transaction with ID " + id + " not found.");
        }catch (Exception e){
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("An unexpected error occurred while updating.");
        }
    }
}