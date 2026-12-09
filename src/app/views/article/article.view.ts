import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { RouterLink } from '@angular/router';

import { InfoboxComponent } from '../../components/infobox/infobox.component';
import { CommentsComponent } from '../../components/comments/comments.component';

import { InfoboxConfig } from '../../interfaces/infobox.interface';

import { formatDate, formatDateTime } from '../../utils/formatters.utils';

import { MOCK_ANCESTRIES } from '../../mocks/ancestry.mock';

@Component({
  selector: 'app-article',
  standalone: true,
  imports: [ CommonModule, InfoboxComponent, CommentsComponent, RouterLink ],
  templateUrl: './article.view.html',
  styleUrl: './article.view.css',
})

export class ArticleView implements OnInit {

  article: any = null;

  infobox: InfoboxConfig | null = null;

  constructor(
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {

      const type = params.get('type');
      const id = params.get('id');

      if (type && id) {
        this.loadContentByType(type, id);
      }

    });
  }

  loadContentByType(type: string, id: string): void {

    let foundItem: any = null;

    switch (type) {
      case 'ancestry':
        foundItem = MOCK_ANCESTRIES.find(
          item => String(item.anc_id) === String(id)
        );
        break;

      default:
        console.warn(
          'Tipo de artigo desconhecido:',
          type
        );
        break;
    }

    if (!foundItem) {
      this.article = null;
      this.infobox = null;
      return;
    }

    const sectionsList = [];

    if (foundItem.anc_description) {
      sectionsList.push({
        heading: 'Visão Geral',
        content: foundItem.anc_description
      });
    }

    if (foundItem.anc_history) {
      sectionsList.push({
        heading: 'História e Origem',
        content: foundItem.anc_history
      });
    }

    if (foundItem.anc_traits) {
      sectionsList.push({
        heading: 'Características',
        content: foundItem.anc_traits
      });
    }

    if (foundItem.anc_references && foundItem.anc_references.length > 0) {
      sectionsList.push({
        heading: 'Referências',
        type: 'references-list',
        references: foundItem.anc_references
      });
    }

    this.article = {
      title: foundItem.anc_name || foundItem.anc_title || 'Registro',
      tags: ['Wiki', type.toUpperCase()],
      author: foundItem.anc_created_by?.aut_name || 'Desconhecido',
      lastEdited: formatDateTime(foundItem.anc_created_at),
      lastEditedBy: foundItem.anc_updated_by?.aut_name || 'Desconhecido',
      sections: sectionsList
    };

    this.infobox = {
      title: foundItem.anc_name || 'Ancestralidade',
      image: foundItem.anc_image,
      sections: [
        {
          title: 'Informações',
          collapsible: true,
          expanded: true,
          items: [
            {
              label: 'Criado em',
              value: formatDate(foundItem.anc_created_at)
            }
          ]
        },
      ]
    };
  }
}