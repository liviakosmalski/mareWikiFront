import { ArticleSection } from './article-section.interface';
import { InfoboxConfig } from './infobox.interface';

export interface Article {
    id: string;
    type: string;
    title: string;

    tags: string[];

    author: string;
    createdAt: string;

    lastEditedBy: string;
    lastEditedAt: string;

    sections: ArticleSection[];

    infobox?: InfoboxConfig;
}