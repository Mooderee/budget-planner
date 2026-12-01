import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TransactionService } from '../services/transaction';
import { TransactionRequest, TransactionResponse, TransactionType } from '../models/transaction.model';

@Component({
  selector: 'app-expenses',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './expenses.html',
  styleUrl: './expenses.css'
})
export class Expenses implements OnInit {

  // Modal State Variables
  isModalOpen: boolean = false;
  editingId: number | null = null;

  // Form Variables
  description: string = '';
  amount: number | null = null;

  expenseList: TransactionResponse[] = [];

  // Add this new variable to hold backend error messages
  errorMessage: string | null = null;

  constructor(
    private transactionService: TransactionService,
    private cdr: ChangeDetectorRef
  ) {}


  ngOnInit() {
    this.loadExpenses();
  }

  loadExpenses() {
    this.transactionService.getExpenses().subscribe({
      next: (data) => {
        this.expenseList = data;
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
    this.isModalOpen = true;
  }

  openEditModal(item: TransactionResponse) {
    this.editingId = item.id;
    this.description = item.description;
    this.amount = item.amount;
    this.isModalOpen = true;
  }

  closeModal() {
    this.isModalOpen = false;
  }

  // --- CRUD OPERATIONS ---
  saveExpense() {
    // 1. Clear any old errors when the user tries again
    this.errorMessage = null;

    if (this.amount !== null && this.amount <= 0) {
      alert("Please enter a positive amount greater than zero.");
      return;
    }

    if (!this.description || !this.amount) return;

    const requestData: TransactionRequest = {
      description: this.description,
      amount: this.amount,
      type: TransactionType.EXPENSE
    };

    if (this.editingId) {
      // EDIT EXISTING
      this.transactionService.updateTransaction(this.editingId, requestData).subscribe({
        next: () => {
          this.loadExpenses();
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
      this.transactionService.saveExpense(requestData).subscribe({
        next: () => {
          this.loadExpenses();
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

  deleteExpense(id: number) {
    if (confirm("Are you sure you want to delete this expense?")) {
      this.transactionService.deleteTransaction(id).subscribe({
        next: () => {
          this.loadExpenses();
          this.transactionService.notifyTransactionChanged();
        },
        error: (err) => console.error("Delete failed", err)
      });
    }
  }
}
