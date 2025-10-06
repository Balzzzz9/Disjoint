import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NetworkVisualizationComponent } from './network-visualization/network-visualization.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NetworkVisualizationComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class App {
  protected readonly title = signal('disjoint-demo');
}
