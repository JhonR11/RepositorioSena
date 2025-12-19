import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-stat-card',
  imports: [CommonModule],
  templateUrl: './statCard.html',
})
export class StatCard {
  @Input() title!: string;
  @Input() value!: string | number;
  @Input() borderClass!: string;
  @Input() iconBgClass!: string;
  @Input() iconColorClass!: string;
}
