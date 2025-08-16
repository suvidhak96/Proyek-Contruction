import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-services',
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.css'],
})
export class ServicesComponent {
  services = [
    {
      icon: '🏗️',
      title: 'Building Service',
      description:
        'Suspendisse accumsan quis nulla eget cursus. Nulla est mi, rhoncus eu nulla sed, placerat placerat neque.',
    },
    {
      icon: '🔨',
      title: 'Renovation Service',
      description:
        'Suspendisse accumsan quis nulla eget cursus. Nulla est mi, rhoncus eu nulla sed, placerat placerat neque.',
    },
    {
      icon: '🏠',
      title: 'Flooring Service',
      description:
        'Suspendisse accumsan quis nulla eget cursus. Nulla est mi, rhoncus eu nulla sed, placerat placerat neque.',
    },
    {
      icon: '⚡',
      title: 'Electrical Service',
      description:
        'Suspendisse accumsan quis nulla eget cursus. Nulla est mi, rhoncus eu nulla sed, placerat placerat neque.',
    },
    {
      icon: '💡',
      title: 'Design Service',
      description:
        'Suspendisse accumsan quis nulla eget cursus. Nulla est mi, rhoncus eu nulla sed, placerat placerat neque.',
    },
  ];
}
