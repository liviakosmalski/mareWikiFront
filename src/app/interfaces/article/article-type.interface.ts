import { ArticleSectionType } from './article-section.interface';

export interface ArticleSectionTemplate {
    id: string;
    heading: string;
    type: ArticleSectionType;
}

export interface ArticleTypeConfig {
    type: string;
    label: string;

    sections: ArticleSectionTemplate[];
}