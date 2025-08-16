import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-achievements',
  templateUrl: './achievements.component.html',
  styleUrls: ['./achievements.component.css'],
})
export class AchievementsComponent {
  achievements = [
    { number: '287+', label: 'Completed Project' },
    { number: '98.5%', label: 'Happy Customer' },
    { number: '189', label: 'Professional Worker' },
    { number: '122+', label: 'Win Award' }
  ];
}
