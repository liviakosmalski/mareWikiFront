import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import { ArticleSection } from '../../interfaces/article/article-section.interface';

@Component({
  selector: 'app-article-section',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './article-section.component.html',
  styleUrl: './article-section.component.css'
})
export class ArticleSectionComponent {

  @Input({ required: true }) section!: ArticleSection;

}