
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-recent-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="card p-3 shadow-sm">
      <h5>{{ title }}</h5>

      <ul class="list-group list-group-flush">
        @for (item of items; track item.id) {
          <li class="list-group-item">
            {{ item.name }}
          </li>
        }
      </ul>
    </div>
  `
})
export class AppRecentListComponent {

  @Input() title!: string;
  @Input() items: any[] = [];
}

// import { Component, Input } from '@angular/core';
// import { CommonModule } from '@angular/common';


// @Component({
//   selector: 'app-recent-list',
//   standalone: true,
//   imports: [CommonModule],
//   template: '../app-recent-list/app-recent-list.html',
//   styleUrls: ['./app-recent-list.css']
// })
// export class AppRecentListComponent {

//   @Input() title!: string;
//   @Input() items: any[] = [];
// }