
import { Injectable } from '@angular/core';

import { Article } from '../../interfaces/article/article.interface';
import {
  ArticleSection,
  ArticleSectionType
} from '../../interfaces/article/article-section.interface';

import { ArticleTypeConfig } from '../../interfaces/article/article-type.interface';

import { getAncestryArticle } from '../../adapters/ancestry.adapter';

@Injectable({
  providedIn: 'root'
})
export class ArticleService {

  // ARTICLES

  // Busca um artigo conforme sua categoria
  getArticle(type: string, id: string): Article | null {

    switch (type) {
      case 'ancestry':
        return getAncestryArticle(id);

      default:
        console.warn('Tipo de artigo desconhecido:', type);
        return null;
    }
  }


  // ARTICLES' SECTIONS

  // Gera as seções iniciais a partir da configuração da categoria
  generateInitialSections(
    config: ArticleTypeConfig
  ): ArticleSection[] {

    return config.sections.map(template => ({
      id: template.id,
      heading: template.heading,
      type: template.type
    }));
  }


  // Adiciona uma nova seção
  addSection(
    sections: ArticleSection[],
    type: ArticleSectionType = 'text'
  ): ArticleSection[] {

    const newSection: ArticleSection = {
      id: crypto.randomUUID(),
      heading: 'Nova seção',
      type,
      ...(type === 'text' ? { content: '' } : {}),
      ...(type === 'references-list' ? { references: [] } : {})
    };

    return [...sections, newSection];
  }


  // Remove uma seção pelo ID
  removeSection(
    sections: ArticleSection[],
    id: string
  ): ArticleSection[] {

    return sections.filter(section => section.id !== id);
  }


  // Renomeia uma seção
  renameSection(
    sections: ArticleSection[],
    id: string,
    heading: string
  ): ArticleSection[] {

    return sections.map(section =>
      section.id === id
        ? { ...section, heading }
        : section
    );
  }


  // Altera o tipo de uma seção
  changeSectionType(
    sections: ArticleSection[],
    id: string,
    type: ArticleSectionType
  ): ArticleSection[] {

    return sections.map(section => {

      if (section.id !== id) {
        return section;
      }

      return {
        ...section,
        type,
        content: type === 'text'
          ? section.content ?? ''
          : undefined,
        references: type === 'references-list'
          ? section.references ?? []
          : undefined
      };
    });
  }


  // Reordena uma seção
  reorderSections(
    sections: ArticleSection[],
    fromIndex: number,
    toIndex: number
  ): ArticleSection[] {

    if (
      fromIndex < 0 ||
      toIndex < 0 ||
      fromIndex >= sections.length ||
      toIndex >= sections.length ||
      fromIndex === toIndex
    ) {
      return sections;
    }

    const reorderedSections = [...sections];

    const [movedSection] = reorderedSections.splice(fromIndex, 1);

    reorderedSections.splice(toIndex, 0, movedSection);

    return reorderedSections;
  }
}
