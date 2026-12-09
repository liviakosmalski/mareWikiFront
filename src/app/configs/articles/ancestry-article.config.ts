
import { ArticleTypeConfig } from '../../interfaces/article/article-type.interface';

export const ANCESTRY_ARTICLE_CONFIG: ArticleTypeConfig = {
    type: 'ancestry',
    label: 'Ancestralidade',
    sections: [
        {
            id: 'overview',
            heading: 'Visão Geral',
            type: 'text'
        },
        {
            id: 'history',
            heading: 'História e Origem',
            type: 'text'
        },
        {
            id: 'traits',
            heading: 'Características',
            type: 'text'
        },
        {
            id: 'references',
            heading: 'Referências',
            type: 'references-list'
        }
    ]
};
