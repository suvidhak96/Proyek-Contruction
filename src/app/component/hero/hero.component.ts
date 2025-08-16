import {
  Component,
  OnInit,
  OnDestroy,
  ViewChild,
  ElementRef,
} from '@angular/core';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.css']
})
export class HeroComponent implements OnInit, OnDestroy {
  @ViewChild('backgroundSlider', { static: true })
  backgroundSlider!: ElementRef;

  private intervalId: any;
  currentSlide = 0;
  totalSlides = 4;

  ngOnInit() {
    this.startSlideShow();
  }

  ngOnDestroy() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  startSlideShow() {
    this.intervalId = setInterval(() => {
      this.nextSlide();
    }, 4000); // Change slide every 2 seconds
  }

  nextSlide() {
    this.currentSlide = (this.currentSlide + 1) % this.totalSlides;
    this.updateActiveSlide();
  }

  updateActiveSlide() {
    if (!this.backgroundSlider) return;

    const slides =
      this.backgroundSlider.nativeElement.querySelectorAll('.slide');
    slides.forEach((slide: Element, index: number) => {
      slide.classList.remove('active');
      if (index === this.currentSlide) {
        slide.classList.add('active');
      }
    });
  }
}
