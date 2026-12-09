import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { RouterModule } from '@angular/router';

import { InfoboxConfig, InfoboxSection } from '../../interfaces/article/infobox.interface';

@Component({
  selector: 'app-infobox',
  standalone: true,
  imports: [ CommonModule, RouterModule ],
  templateUrl: './infobox.component.html',
  styleUrl: './infobox.component.css',
})

export class InfoboxComponent {

  @Input() config: InfoboxConfig | null = null;

  toggleSection(section: InfoboxSection): void {

    if (!section.collapsible) {
      return;
    }

    section.expanded = !section.expanded;

  }

}