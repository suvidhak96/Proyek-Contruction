import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-testimonials',
  templateUrl: './testimonials.component.html',
  styleUrls: ['./testimonials.component.css'],
})
export class TestimonialsComponent implements OnInit, OnDestroy {
  currentSlide = 0;
  private autoSlideInterval: any;

  testimonials = [
    {
      quote:
        'Choosing Proyek Construction for our latest office expansion was a game-changer. Their attention to detail and commitment to quality ensured that our project was completed on time and within budget. I highly recommend Proyek Construction for any construction needs.',
      name: 'John Smith',
      position: 'CEO, Smith Enterprises',
      avatar:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    },
    {
      quote:
        'We were thoroughly impressed with the professionalism and expertise demonstrated by Proyek Construction throughout our recent renovation project. From start to finish, they exceeded our expectations and delivered exceptional results. Thank you Proyek!',
      name: 'Emily Johnson',
      position: 'CFO, Johnson Corporation',
      avatar:
        'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
    },
    {
      quote:
        "Working with Proyek Construction on our manufacturing facility upgrade was a seamless experience. Their team's efficiency and dedication to excellence were evident in every aspect of the project. We couldn't be happier and gladly choose Proyek!",
      name: 'David Thompson',
      position: 'COO, Thompson Industries',
      avatar:
        'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
    },
    {
      quote:
        'Proyek Construction delivered exceptional results on our commercial building project. Their innovative approach and attention to detail transformed our vision into reality. The quality of work exceeded all expectations.',
      name: 'Sarah Wilson',
      position: 'Project Manager, Wilson Development',
      avatar:
        'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
    },
    {
      quote:
        'The team at Proyek Construction demonstrated outstanding professionalism throughout our residential complex project. Their commitment to safety, quality, and timely delivery was truly remarkable.',
      name: 'Michael Chen',
      position: 'Director, Chen Properties',
      avatar:
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
    },
    {
      quote:
        'Proyek Construction proved to be the perfect partner for our infrastructure development. Their expertise in large-scale projects and ability to handle complex challenges made all the difference.',
      name: 'Lisa Rodriguez',
      position: 'VP Operations, Rodriguez Corp',
      avatar:
        'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face',
    },
    {
      quote:
        "We chose Proyek Construction for our hospital renovation and couldn't be more satisfied. Their understanding of healthcare facility requirements and attention to detail was outstanding.",
      name: 'Dr. Robert Kim',
      position: 'Medical Director, Kim Medical Center',
      avatar:
        'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=100&h=100&fit=crop&crop=face',
    },
    {
      quote:
        "Proyek Construction's work on our educational facility was exceptional. They completed the project ahead of schedule while maintaining the highest standards of quality and safety.",
      name: 'Jennifer Adams',
      position: 'Principal, Adams Academy',
      avatar:
        'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
    },
    {
      quote:
        'The renovation of our historic building by Proyek Construction was a masterpiece. They preserved the architectural integrity while modernizing the infrastructure perfectly.',
      name: 'Thomas Martinez',
      position: 'Owner, Martinez Heritage',
      avatar:
        'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
    },
  ];

  // Create slide groups of 3 cards each
  get slideGroups() {
    const groups = [];
    for (let i = 0; i < this.testimonials.length; i += 3) {
      groups.push(this.testimonials.slice(i, i + 3));
    }
    return groups;
  }

  ngOnInit() {
    this.startAutoSlide();
  }

  ngOnDestroy() {
    this.stopAutoSlide();
  }

  setCurrentSlide(index: number) {
    this.currentSlide = index;
    this.restartAutoSlide();
  }

  private startAutoSlide() {
    this.autoSlideInterval = setInterval(() => {
      this.currentSlide = (this.currentSlide + 1) % this.slideGroups.length;
    }, 5000); // Change slide every 5 seconds
  }

  private stopAutoSlide() {
    if (this.autoSlideInterval) {
      clearInterval(this.autoSlideInterval);
    }
  }

  private restartAutoSlide() {
    this.stopAutoSlide();
    this.startAutoSlide();
  }
}
