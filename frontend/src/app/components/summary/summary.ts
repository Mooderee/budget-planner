import { Component, OnInit, ChangeDetectorRef } from '@angular/core';

import { TransactionService } from '../services/transaction';
import { Summary as SummaryModel } from '../models/transaction.model';

@Component({
  selector: 'app-summary',
  standalone: true,
  templateUrl: './summary.html',
  styleUrl: './summary.css'
})
export class Summary implements OnInit {

  // Create a bucket initialized with zeros so the screen looks nice before data loads
  dashboardMath: SummaryModel = {
    totalIncome: 0,
    totalExpense: 0,
    balance: 0
  };

  // Inject the Service and the Megaphone
  constructor(
    private transactionService: TransactionService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.loadSummary();

    this.transactionService.transactionUpdated$.subscribe(() => {
      this.loadSummary();
    });
  }

  loadSummary() {
    this.transactionService.getSummary().subscribe({
      next: (data) => {
        // Pour the Spring Boot math into our variable
        this.dashboardMath = data;

        // Tell Angular to redraw the numbers immediately
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error("Failed to load summary:", err);
      }
    });
  }
}
