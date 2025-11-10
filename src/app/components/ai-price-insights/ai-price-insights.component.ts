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
    { name: 'AVAX', value: '$42.15', change: '+5.2%' },
    { name: 'BTC', value: '$65,420', change: '-2.1%' },
    { name: 'ETH', value: '$3,240', change: '+3.8%' },
  ];
}
