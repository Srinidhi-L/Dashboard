import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-ai-price-insights',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ai-price-insights.component.html',
  styleUrl: './ai-price-insights.component.scss',
})
export class AiPriceInsightsComponent {
  prices = [
    { name: 'AVAX', price: '$42.15', change: '+5.2%', positive: true },
    { name: 'BTC', price: '$65,420', change: '-2.1%', positive: false },
    { name: 'ETH', price: '$3,240', change: '+3.8%', positive: true },
  ];
}
