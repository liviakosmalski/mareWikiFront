import { ArticleSection } from './article-section.interface';
import { InfoboxConfig } from './infobox.interface';

export interface CreateArticle {
    type: string;
    title: string;

    tags: string[];

    sections: ArticleSection[];

    infobox?: InfoboxConfig;
}