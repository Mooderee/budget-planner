import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TransactionService } from '../services/transaction';
import { TransactionRequest, TransactionResponse, TransactionType } from '../models/transaction.model';

@Component({
  selector: 'app-incomes',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './incomes.html',
  styleUrl: './incomes.css'
})
export class Incomes implements OnInit {

  // Modal State Variables
  isModalOpen: boolean = false;
  editingId: number | null = null;

  // Form Variables
  description: string = '';
  amount: number | null = null;

  incomeList: TransactionResponse[] = [];

  errorMessage: string | null = null;

  constructor(
    private transactionService: TransactionService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.loadIncomes();
  }

  loadIncomes() {
    this.transactionService.getIncomes().subscribe({
      next: (data) => {
        this.incomeList = data;
        this.cdr.detectChanges();
      },
      error: (err) => console.error(err)
    });
  }

  // --- MODAL CONTROLS ---
  openAddModal() {
    this.editingId = null;
    this.description = '';
    this.amount = null;
    this.errorMessage = null; // Czyszczenie starych błędów
    this.isModalOpen = true;
  }

  openEditModal(item: TransactionResponse) {
    this.editingId = item.id;
    this.description = item.description;
    this.amount = item.amount;
    this.errorMessage = null; // Czyszczenie starych błędów
    this.isModalOpen = true;
  }

  closeModal() {
    this.errorMessage = null; // Czyszczenie starych błędów
    this.isModalOpen = false;
  }

  // --- CRUD OPERATIONS ---
  saveIncome() {
    // 1. Clear any old errors when the user tries again
    this.errorMessage = null;

    if (this.amount !== null && this.amount <= 0) {
      alert("Please enter a positive amount greater than zero.");
      return;
    }

    if (!this.description || !this.amount) return;

    const requestData: TransactionRequest = {
      description: this.description,
      amount: Number(this.amount), // Zabezpieczenie (konwersja na czystą liczbę)
      type: TransactionType.INCOME
    };

    if (this.editingId) {
      // EDIT EXISTING
      this.transactionService.updateTransaction(this.editingId, requestData).subscribe({
        next: () => {
          this.loadIncomes();
          this.transactionService.notifyTransactionChanged();
          this.closeModal();
        },
        error: (err) => {
          this.errorMessage = err.error || "An unexpected error occurred.";
          console.error(err);
          this.cdr.detectChanges();
        }
      });
    } else {
      // ADD NEW
      this.transactionService.saveIncome(requestData).subscribe({
        next: () => {
          this.loadIncomes();
          this.transactionService.notifyTransactionChanged();
          this.closeModal();
        },
        error: (err) => {
          this.errorMessage = err.error || "An unexpected error occurred.";
          console.error(err);
          this.cdr.detectChanges();
        }
      });
    }
  }

  deleteIncome(id: number) {
    if (confirm("Are you sure you want to delete this income?")) {
      this.transactionService.deleteTransaction(id).subscribe({
        next: () => {
          this.loadIncomes();
          this.transactionService.notifyTransactionChanged();
        },
        error: (err) => console.error("Delete failed", err)
      });
    }
  }
}
