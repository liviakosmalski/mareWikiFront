export interface InfoboxLink {
    type: string;
    id: string;
}

export interface InfoboxItem {
    label: string;
    value: string;
    link?: InfoboxLink;
}

export interface InfoboxSection {
    title: string;
    items: InfoboxItem[];

    collapsible?: boolean;
    expanded?: boolean;
}

export interface InfoboxConfig {
    title: string;
    image?: string;
    sections: InfoboxSection[];
}