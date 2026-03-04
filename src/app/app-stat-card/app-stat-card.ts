
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-stat-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="card shadow-sm p-3 text-center">
      <h6 class="text-muted">{{ title }}</h6>
      <h3 class="fw-bold">{{ value }}</h3>
      <p>Testing</p>
       <p>Teaching method</p>
       <p>success</p>
    </div>
  `
})
export class AppStatCardComponent {

  @Input() title!: string;
  @Input() value!: string | number;
}
