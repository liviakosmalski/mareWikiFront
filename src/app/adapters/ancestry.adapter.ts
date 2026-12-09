
import { Article } from '../interfaces/article/article.interface';
import { ArticleSection } from '../interfaces/article/article-section.interface';

import { MOCK_ANCESTRIES } from '../mocks/ancestry.mock';

import { formatDate } from '../utils/formatters.utils';

import { ANCESTRY_ARTICLE_CONFIG } from '../configs/articles/ancestry-article.config';

export function getAncestryArticle(id: string): Article | null {

    const ancestry = MOCK_ANCESTRIES.find(
        item => String(item.anc_id) === String(id)
    );

    if (!ancestry) {
        return null;
    }

    // Conteúdo das seções associado aos seus respectivos IDs
    const contentBySection: Record<string, string | undefined> = {
        overview: ancestry.anc_description,
        history: ancestry.anc_history,
        traits: ancestry.anc_traits
    };

    const sections: ArticleSection[] = [];

    // Percorre a configuração e monta as seções do artigo
    for (const template of ANCESTRY_ARTICLE_CONFIG.sections) {

        // Seção de referências
        if (template.type === 'references-list') {

            if (ancestry.anc_references?.length) {
                sections.push({
                    ...template,
                    references: ancestry.anc_references.map(ref => ({
                        type: ref.anc_type,
                        id: String(ref.anc_id),
                        name: ref.anc_name
                    }))
                });
            }

            continue;
        }

        // Demais seções de texto
        const content = contentBySection[template.id];

        if (content) {
            sections.push({
                ...template,
                content
            });
        }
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
