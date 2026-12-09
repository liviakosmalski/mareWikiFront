export type ArticleSectionType =
    | 'text'
    | 'bullet-list'
    | 'numbered-list'
    | 'references-list'
    | 'quotes'
    | 'table'
    | 'image';

export interface ArticleReference {
    type: string;
    id: string;
    name: string;
}

export interface ArticleSection {
    id: string;
    heading: string;
    type: ArticleSectionType;

    content?: string;
    items?: string[];
    references?: ArticleReference[];
}