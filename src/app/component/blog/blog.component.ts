import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-blog',
  templateUrl: './blog.component.html',
  styleUrls: ['./blog.component.css'],
})
export class BlogComponent {
  blogPosts = [
    {
      image: 'blog1',
      category: 'Construction',
      date: '25 February 2023',
      title: 'From Blueprint to Reality: The Construction Process',
      excerpt: 'Understanding the step-by-step process of turning architectural designs into completed structures.'
    },
    {
      image: 'blog2',
      category: 'Architecture',
      date: '20 February 2023',
      title: 'The Future of Sustainable Construction',
      excerpt: 'Exploring innovative materials and techniques for environmentally friendly building practices.'
    },
    {
      image: 'blog3',
      category: 'Project Management',
      date: '15 February 2023',
      title: 'Mastering Project Management in Construction',
      excerpt: 'Key strategies for successful project planning, execution, and completion in construction.'
    }
  ];
}
