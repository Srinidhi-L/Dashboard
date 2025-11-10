import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AiPriceInsightsComponent } from './ai-price-insights.component';

describe('AiPriceInsightsComponent', () => {
  let component: AiPriceInsightsComponent;
  let fixture: ComponentFixture<AiPriceInsightsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AiPriceInsightsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AiPriceInsightsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
