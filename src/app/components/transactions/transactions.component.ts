import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-transactions',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './transactions.component.html',
  styleUrl: './transactions.component.scss'
})
export class TransactionsComponent {
  transactions = [
    { asset: 'AVAX', amount: 0.5, to: '0x1234_5687', status: 'success' },
    { asset: 'USDC', amount: 1000, to: '0x1234_5687', status: 'pending' },
    { asset: 'USDT', amount: 25, to: '0x1234_5687', status: 'failed' }
  ];
}
