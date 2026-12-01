import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {Observable, Subject} from 'rxjs';

import { TransactionRequest, TransactionResponse, Summary } from '../models/transaction.model';
import {environment} from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class TransactionService {
  private apiUrl = environment.apiUrl;

  private transactionUpdateSource = new Subject<void>();
  transactionUpdated$ = this.transactionUpdateSource.asObservable();

  notifyTransactionChanged() {
    this.transactionUpdateSource.next();
  }

  constructor(private http: HttpClient) {}

  getIncomes(): Observable<TransactionResponse[]> {
    return this.http.get<TransactionResponse[]>(`${this.apiUrl}/incomes`);
  }

  getExpenses(): Observable<TransactionResponse[]> {
    return this.http.get<TransactionResponse[]>(`${this.apiUrl}/expenses`);
  }

  getSummary(): Observable<Summary> {
    return this.http.get<Summary>(`${this.apiUrl}/summary`);
  }

  saveIncome(request: TransactionRequest): Observable<TransactionResponse> {
    return this.http.post<TransactionResponse>(`${this.apiUrl}/incomes`, request);
  }

  saveExpense(request: TransactionRequest): Observable<TransactionResponse> {
    return this.http.post<TransactionResponse>(`${this.apiUrl}/expenses`, request);
  }

  deleteTransaction(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  updateTransaction(id: number, request: TransactionRequest): Observable<TransactionResponse> {
    return this.http.put<TransactionResponse>(`${this.apiUrl}/${id}`, request);
  }
}

export class Transaction {
}
