import { Component } from '@angular/core';
import { Child } from '../child/child';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-parent',
  standalone: true,
  imports: [Child, CommonModule],
  templateUrl: './parent.html',
  styleUrl: './parent.css',
})
export class Parent {
  froParent: string = '';
}
