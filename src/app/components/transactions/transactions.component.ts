import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-transactions',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './transactions.component.html',
  styleUrl: './transactions.component.scss',
})
export class TransactionsComponent {
  transactions = [
    { amount: '0.5 AVAX', address: '0x1234_5687', status: 'success' },
    { amount: '1000 USDC', address: '0x1234_5687', status: 'pending' },
    { amount: '25 USDT', address: '0x1234_5687', status: 'failed' },
  ];
}
