import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NetworkVisualization } from './network-visualization.component';

describe('NetworkVisualization', () => {
  let component: NetworkVisualization;
  let fixture: ComponentFixture<NetworkVisualization>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NetworkVisualization]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NetworkVisualization);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
