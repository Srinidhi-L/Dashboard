import { Component } from '@angular/core';
import { GuardianComponent } from '../guardian/guardian.component';
import { TransactionsComponent } from '../transactions/transactions.component';
import { WalletComponent } from '../wallet/wallet.component';
import { AiPriceInsightsComponent } from '../ai-price-insights/ai-price-insights.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [GuardianComponent, TransactionsComponent,WalletComponent,AiPriceInsightsComponent, TransactionsComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {
  walletCard = {
    title: 'Wallet',
    items: [
      { label: 'Connected Wallet' },
      { label: 'View Connected Wallets' },
    ],
  };

  txCard = {
    title: 'Transactions',
    items: [
      { label: 'Manage Approvals' },
      { label: 'Manage Transactions' },
    ],
  };
}
