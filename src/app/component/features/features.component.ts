import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-features',
  templateUrl: './features.component.html',
  styleUrls: ['./features.component.css'],
})
export class FeaturesComponent {
  features = [
    {
      icon: '🏗️',
      title: "We're Experts",
      description:
        'Suspendisse accumsan quis nulla eget cursus. Nulla est mi, rhoncus eu nulla sed, placerat placerat neque.',
    },
    {
      icon: '🤝',
      title: "We're Friendly",
      description:
        'Suspendisse accumsan quis nulla eget cursus. Nulla est mi, rhoncus eu nulla sed, placerat placerat neque.',
    },
    {
      icon: '📐',
      title: "We're Accurate",
      description:
        'Suspendisse accumsan quis nulla eget cursus. Nulla est mi, rhoncus eu nulla sed, placerat placerat neque.',
    },
    {
      icon: '🛡️',
      title: "We're Trusted",
      description:
        'Suspendisse accumsan quis nulla eget cursus. Nulla est mi, rhoncus eu nulla sed, placerat placerat neque.',
    },
  ];
}
