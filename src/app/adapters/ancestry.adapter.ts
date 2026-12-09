
import { Article } from '../interfaces/article/article.interface';
import { ArticleSection } from '../interfaces/article/article-section.interface';

import { MOCK_ANCESTRIES } from '../mocks/ancestry.mock';

import { formatDate } from '../utils/formatters.utils';

export function getAncestryArticle(id: string): Article | null {

    const ancestry = MOCK_ANCESTRIES.find(
        item => String(item.anc_id) === String(id)
    );

    if (!ancestry) {
        return null;
    }

    const sections: ArticleSection[] = [];

    if (ancestry.anc_description) {
        sections.push({
            id: 'overview',
            heading: 'Visão Geral',
            type: 'text',
            content: ancestry.anc_description
        });
    }

    if (ancestry.anc_references?.length) {
        sections.push({
            id: 'references',
            heading: 'Referências',
            type: 'references-list',
            references: ancestry.anc_references.map(ref => ({
                type: ref.anc_type,
                id: String(ref.anc_id),
                name: ref.anc_name
            }))
        });
    }

    return {
        id: String(ancestry.anc_id),
        type: 'ancestry',
        title: ancestry.anc_name || 'Registro',
        tags: ['Wiki', 'ANCESTRY'],

        author: ancestry.anc_created_by?.aut_name || 'Desconhecido',
        createdAt: ancestry.anc_created_at,

        lastEditedBy: ancestry.anc_updated_by?.aut_name || 'Desconhecido',
        lastEditedAt: ancestry.anc_updated_at || ancestry.anc_created_at,

        sections,

        infobox: {
            title: ancestry.anc_name || 'Ancestralidade',
            image: ancestry.anc_image || undefined,
            sections: [
                {
                    title: 'Informações',
                    collapsible: true,
                    expanded: true,
                    items: [
                        {
                            label: 'Criado em',
                            value: formatDate(ancestry.anc_created_at)
                        }
                    ]
                }
            ]
        }
    };
}
