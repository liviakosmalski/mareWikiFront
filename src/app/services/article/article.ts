
import { Injectable } from '@angular/core';

import { Article } from '../../interfaces/article/article.interface';
import { getAncestryArticle } from '../../adapters/ancestry.adapter';

@Injectable({
  providedIn: 'root'
})

export class ArticleService {

  getArticle(type: string, id: string): Article | null {

    switch (type) {
      case 'ancestry':
        return getAncestryArticle(id);

      default:
        console.warn('Tipo de artigo desconhecido:', type);
        return null;
    }
  }
}
