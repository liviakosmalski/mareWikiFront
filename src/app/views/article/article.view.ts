
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { InfoboxComponent } from '../../components/infobox/infobox.component';
import { CommentsComponent } from '../../components/comments/comments.component';

import { Article } from '../../interfaces/article/article.interface';
import { ArticleService } from '../../services/article/article';

@Component({
  selector: 'app-article',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    InfoboxComponent,
    CommentsComponent
  ],
  templateUrl: './article.view.html',
  styleUrl: './article.view.css',
})
export class ArticleView implements OnInit {

  private readonly route = inject(ActivatedRoute);
  private readonly articleService = inject(ArticleService);

  article: Article | null = null;

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const type = params.get('type');
      const id = params.get('id');

      this.article = type && id
        ? this.articleService.getArticle(type, id)
        : null;
    });
  }
}
