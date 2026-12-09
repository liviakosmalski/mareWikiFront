export interface ArticleSection {
    title: string;
    paragraphs: string[];
}

export interface ArticleData {
    id: string;
    title: string;
    tags: string[];
    author: string;
    lastEdited: string;
    mainImage?: string;
    mainImageCaption?: string;
    overview: string;
    sections: ArticleSection[];
    infobox: {
        title: string;
        image: string;
        data: { label: string; value: string }[];
    };
}