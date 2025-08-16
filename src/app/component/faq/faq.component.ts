import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface FaqItem {
  question: string;
  answer: string;
  isExpanded: boolean;
}

@Component({
  selector: 'app-faq',
  templateUrl: './faq.component.html',
  styleUrls: ['./faq.component.css'],
})
export class FaqComponent {
  faqs: FaqItem[] = [
    {
      question: 'How long does construction take?',
      answer:
        'Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.',
      isExpanded: true,
    },
    {
      question: 'What factors affect construction costs?',
      answer:
        'Construction costs are influenced by materials, labor, location, project complexity, and timeline. We provide detailed estimates to help you plan your budget effectively.',
      isExpanded: false,
    },
    {
      question: 'How do I stay within my construction budget?',
      answer:
        'We work closely with clients to establish realistic budgets and provide regular updates. Our transparent pricing and value engineering help maximize your investment.',
      isExpanded: false,
    },
    {
      question: 'What permits do I need for construction?',
      answer:
        'Required permits depend on your location and project type. We handle all permit applications and ensure compliance with local regulations.',
      isExpanded: false,
    },
    {
      question: 'How can I ensure quality construction?',
      answer:
        'We maintain strict quality control standards, use premium materials, and have experienced professionals overseeing every aspect of your project.',
      isExpanded: false,
    },
  ];

  toggleFaq(index: number): void {
    this.faqs[index].isExpanded = !this.faqs[index].isExpanded;
  }
}
