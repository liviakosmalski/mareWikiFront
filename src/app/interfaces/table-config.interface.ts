
import { Observable } from 'rxjs';

export type TableValue = string | number | boolean | null;

export type TableRow = Record<string, TableValue>;

export type ColumnType =
    | 'text'
    | 'number'
    | 'date'
    | 'datetime'
    | 'boolean';

export interface TableColumn<TRow extends TableRow = TableRow> {
    key: keyof TRow & string;
    label: string;
    type?: ColumnType;
    filterable?: boolean;
    sortable?: boolean;
    hideable?: boolean;

    // Permite definir um valor específico para ordenação
    sortValue?: (row: TRow) => string | number | null;
}

// Configuração tipada individualmente para cada entidade
export interface TableViewConfig<
    TSource = unknown,
    TRow extends TableRow = TableRow
> {
    title: string;
    loadingMessage: string;

    loadData: () => Observable<TSource[]>;

    mapData: (data: TSource[]) => TRow[];

    columns: TableColumn<TRow>[];

    searchable?: boolean;
    clickableRows?: boolean;
    rowActionKey?: string;
    showHeader?: boolean;
}

// Configuração adaptada para ser consumida pelo TableView
export interface ResolvedTableViewConfig {
    title: string;
    loadingMessage: string;

    loadData: () => Observable<TableRow[]>;

    columns: TableColumn<TableRow>[];

    searchable?: boolean;
    clickableRows?: boolean;
    rowActionKey?: string;
    showHeader?: boolean;
}
