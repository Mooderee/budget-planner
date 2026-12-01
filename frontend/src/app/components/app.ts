import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { Summary } from './summary/summary';
import { Expenses } from './expenses/expenses';
import { Incomes } from './incomes/incomes';

@Component({
  selector: 'app-root',
  imports: [Summary, Incomes, Expenses],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('frontend');
}
