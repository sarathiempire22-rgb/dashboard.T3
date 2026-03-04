import { Component, Input } from '@angular/core';
// import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration } from 'chart.js';

@Component({
  selector: 'app-chart-card',
  standalone: true,
  imports: [],
  template: `
    <div class="card shadow-sm p-3 mt-4">
      <!-- <canvas
        baseChart
        [data]="chartData"
        [type]="'bar'">
      </canvas> -->
      <p>From the chart</p>
    </div>
  ` 
})
export class AppChartCardComponent {
  // @Input() chartData!: ChartConfiguration<'bar'>['data'];
  @Input() Address!: string;
  @Input() Rollno!: string | number;
}