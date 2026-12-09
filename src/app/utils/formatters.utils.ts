export function formatDate(date: string | Date | null | undefined): string {
    if (!date) return '-';
    const parsedDate = new Date(date);
    if (isNaN(parsedDate.getTime())) return '-';
    return parsedDate.toLocaleDateString('pt-BR');
}

export function formatDateTime(date: string | Date | null | undefined): string {
    if (!date) return '-';

    const parsedDate = new Date(date);
    if (isNaN(parsedDate.getTime())) return '-';

    return parsedDate.toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

export function formatLabel(label: string | null | undefined): string {
    if (!label) return '';

    const cleanKey = label.replace(/^[a-z]+_/, '');

    const translations: { [label: string]: string } = {
        'name': 'Nome',
        'description': 'Descrição',
        'id': 'ID'
    };

    if (translations[cleanKey]) {
        return translations[cleanKey];
    }

    return cleanKey.charAt(0).toUpperCase() + cleanKey.slice(1);
}