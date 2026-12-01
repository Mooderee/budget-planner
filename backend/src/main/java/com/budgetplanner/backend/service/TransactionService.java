package com.budgetplanner.backend.service;

import com.budgetplanner.backend.dto.SummaryRequestDto;
import com.budgetplanner.backend.dto.TransactionRequestDto;
import com.budgetplanner.backend.dto.TransactionResponseDto;
import com.budgetplanner.backend.model.Transaction;
import com.budgetplanner.backend.model.TransactionType;
import com.budgetplanner.backend.repository.TransactionRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;

@Service
public class TransactionService {

    private final TransactionRepository transactionRepository;

    public TransactionService(TransactionRepository transactionRepository) {
        this.transactionRepository = transactionRepository;
    }

    private TransactionResponseDto mapToDto(Transaction transaction){
        return new TransactionResponseDto(
                transaction.getId(),
                transaction.getDescription(),
                transaction.getAmount(),
                transaction.getType()
        );
    }

    public List<TransactionResponseDto> getAll(){
        return transactionRepository.findAll()
                .stream()
                .map(this::mapToDto)
                .toList();
    }

    public List<TransactionResponseDto> getByType(TransactionType type){
        return transactionRepository.findByType(type)
                .stream()
                .map(this::mapToDto)
                .toList();
    }

    public TransactionResponseDto saveTransaction(TransactionRequestDto request, TransactionType type) {
        Transaction transaction = new Transaction();
        transaction.setDescription(request.description());
        transaction.setAmount(request.amount());
        transaction.setType(type);

        Transaction savedTransaction = transactionRepository.save(transaction);

        return mapToDto(savedTransaction);
    }

    public SummaryRequestDto getSummary() {
        List<Transaction> all = transactionRepository.findAll();

        BigDecimal totalIncome = all.stream()
                .filter(t -> t.getType() == TransactionType.INCOME)
                .map(Transaction::getAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        BigDecimal totalExpense = all.stream()
                .filter(t -> t.getType() == TransactionType.EXPENSE)
                .map(Transaction::getAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        BigDecimal balance = totalIncome.subtract(totalExpense);

        return new SummaryRequestDto(totalIncome, totalExpense, balance);
    }

    public void deleteTransaction(long id) {
        transactionRepository.deleteById(id);
    }

    public TransactionResponseDto updateTransaction(Long id, TransactionRequestDto request) {

        Transaction existingTransaction = transactionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Transaction not found with id: " + id));

        existingTransaction.setDescription(request.description());
        existingTransaction.setAmount(request.amount());

        Transaction updatedTransaction = transactionRepository.save(existingTransaction);

        return new TransactionResponseDto(
                updatedTransaction.getId(),
                updatedTransaction.getDescription(),
                updatedTransaction.getAmount(),
                updatedTransaction.getType()
        );
    }
}
