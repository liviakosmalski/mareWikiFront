
import { Component, Input, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import {
    TableColumn,
    TableRow,
    TableValue
} from '../../interfaces/table/table-config.interface';

import {
    formatDate,
    formatDateTime
} from '../../utils/formatters.utils';

import { ModalComponent } from '../../components/modal/modal.component';

type SortDirection = 'asc' | 'desc' | null;

interface ColumnFilter {
    value?: string;
    min?: string;
    max?: string;
    start?: string;
    end?: string;
}

@Component({
    selector: 'app-table',
    standalone: true,
    imports: [CommonModule, FormsModule, RouterLink, ModalComponent],
    templateUrl: './table.component.html',
    styleUrl: './table.component.css',
})
export class TableComponent<TRow extends TableRow = TableRow> {

    private _columns = signal<TableColumn<TRow>[]>([]);
    private _data = signal<TRow[]>([]);

    isModalOpen = false;

    // Controle das colunas visíveis
    visibleColumnKeys = signal<string[]>([]);
    showColumnMenu = signal(false);

    @Input()
    set columns(value: TableColumn<TRow>[]) {
        const previousColumns = this._columns();
        const currentVisible = this.visibleColumnKeys();

        const visibleKeys = value
            .filter(col => {
                const isNewColumn = !previousColumns.some(
                    previous => previous.key === col.key
                );

                return (
                    col.hideable === false ||
                    currentVisible.length === 0 ||
                    currentVisible.includes(col.key) ||
                    isNewColumn
                );
            })
            .map(col => col.key);

        this._columns.set(value);
        this.visibleColumnKeys.set(visibleKeys);
    }

    get columns(): TableColumn<TRow>[] {
        return this._columns();
    }

    // Retorna somente as colunas atualmente visíveis
    visibleColumns = computed(() => {
        const visibleKeys = this.visibleColumnKeys();

        return this._columns().filter(col =>
            visibleKeys.includes(col.key)
        );
    });

    @Input()
    set data(value: TRow[]) {
        this._data.set(value);
        this.currentPage.set(1);
    }

    get data(): TRow[] {
        return this._data();
    }

    @Input() searchable = true;
    @Input() clickableRows = false;
    @Input() rowActionKey = 'actions';
    @Input() showHeader = true;

    // Pesquisa, ordenação e filtros
    searchTerm = signal('');
    sortColumn = signal<string | null>(null);
    sortDirection = signal<SortDirection>(null);
    columnFilters = signal<Record<string, ColumnFilter>>({});

    // Erros de validação dos intervalos
    dateRangeErrors = signal<Record<string, string>>({});
    numberRangeErrors = signal<Record<string, string>>({});

    // Verifica se existem campos de filtro preenchidos
    hasFilterCriteria = computed(() => {
        return Object.values(this.columnFilters()).some(filter =>
            Object.values(filter).some(value =>
                value !== undefined && value.trim() !== ''
            )
        );
    });

    // Conta as colunas com filtros válidos aplicados
    activeFilterCount = computed(() => {
        const filters = this.columnFilters();
        const dateErrors = this.dateRangeErrors();
        const numberErrors = this.numberRangeErrors();

        return Object.entries(filters).filter(([key, filter]) => {

            // Não contabiliza filtros com intervalos inválidos
            if (dateErrors[key] || numberErrors[key]) {
                return false;
            }

            return Object.values(filter).some(value =>
                value !== undefined && value.trim() !== ''
            );

        }).length;
    });

    // Verifica se existe algum filtro válido ativo
    hasActiveFilters = computed(() => {
        return this.activeFilterCount() > 0;
    });

    // Verifica se existem colunas que aceitam filtros
    hasFilterableColumns = computed(() => {
        return this._columns().some(col => {

            if (!col.filterable) return false;

            if (!col.type || col.type === 'text') {
                return this.hasMultipleFilterOptions(col.key);
            }

            return true;
        });
    });

    // Paginação
    currentPage = signal(1);
    pageSize = signal(10);

    pageSizeOptions = [10, 25, 50, 100];

    totalPages = computed(() => {
        return Math.ceil(
            this.filteredData().length / this.pageSize()
        );
    });

    startItem = computed(() => {
        if (this.filteredData().length === 0) return 0;

        return (this.currentPage() - 1) * this.pageSize() + 1;
    });

    endItem = computed(() => {
        return Math.min(
            this.currentPage() * this.pageSize(),
            this.filteredData().length
        );
    });

    visiblePages = computed(() => {
        const total = this.totalPages();
        const current = this.currentPage();

        const maxVisible = 5;

        let start = Math.max(1, current - 2);
        let end = Math.min(total, start + maxVisible - 1);

        start = Math.max(1, end - maxVisible + 1);

        return Array.from(
            { length: end - start + 1 },
            (_, index) => start + index
        );
    });

    paginatedData = computed(() => {
        const start = (this.currentPage() - 1) * this.pageSize();

        return this.filteredData().slice(
            start,
            start + this.pageSize()
        );
    });

    // Abre ou fecha o menu de personalização
    toggleColumnMenu(): void {
        this.showColumnMenu.update(value => !value);
    }

    // Fecha o menu de colunas
    closeColumnMenu(): void {
        this.showColumnMenu.set(false);
    }

    // Fecha o modal de filtros
    closeFiltersModal(): void {
        this.isModalOpen = false;
    }

    // Limpa todos os filtros individuais das colunas
    clearAllFilters(): void {
        this.columnFilters.set({});
        this.dateRangeErrors.set({});
        this.numberRangeErrors.set({});

        this.currentPage.set(1);
    }

    // Verifica se uma coluna está visível
    isColumnVisible(columnKey: string): boolean {
        return this.visibleColumnKeys().includes(columnKey);
    }

    // Alterna a visibilidade de uma coluna
    toggleColumn(columnKey: string): void {

        const column = this._columns().find(
            col => col.key === columnKey
        );

        if (!column || column.hideable === false) return;

        const currentVisible = this.visibleColumnKeys();
        const isVisible = currentVisible.includes(columnKey);

        // Impede que todas as colunas sejam ocultadas
        if (isVisible && currentVisible.length === 1) return;

        if (isVisible) {
            this.visibleColumnKeys.set(
                currentVisible.filter(key => key !== columnKey)
            );
        } else {
            this.visibleColumnKeys.set([
                ...currentVisible,
                columnKey
            ]);
        }

        this.currentPage.set(1);
    }

    // Formata o valor conforme o tipo definido na coluna
    formatValue(value: TableValue, column: TableColumn<TRow>): string {

        if (value === null || value === '') {
            return '-';
        }

        switch (column.type) {

            case 'number':
                return new Intl.NumberFormat('pt-BR', {
                    maximumFractionDigits: 2
                }).format(Number(value));

            case 'date':
                return formatDate(String(value));

            case 'datetime':
                return formatDateTime(String(value));

            case 'boolean':
                return value ? 'Sim' : 'Não';

            case 'text':
            default:
                return String(value);
        }
    }

    // Valores disponíveis para os filtros de texto
    filterOptions = computed(() => {
        const rawData = this._data();
        const cols = this._columns();

        const optionsMap: Record<string, string[]> = {};

        cols.forEach(col => {
            const uniqueValues = new Set<string>();

            rawData.forEach(row => {
                const value = row[col.key];

                if (value !== null && value !== '') {
                    uniqueValues.add(this.formatValue(value, col));
                }
            });

            optionsMap[col.key] = Array.from(uniqueValues).sort(
                (a, b) => a.localeCompare(b, 'pt-BR')
            );
        });

        return optionsMap;
    });

    hasMultipleFilterOptions(columnKey: string): boolean {
        return (this.filterOptions()[columnKey]?.length ?? 0) > 1;
    }

    // Atualiza a pesquisa global
    onSearchChange(value: string): void {
        this.searchTerm.set(value);
        this.currentPage.set(1);
    }

    // Atualiza um campo do filtro de uma coluna
    onColumnFilterChange(
        columnKey: string,
        field: keyof ColumnFilter,
        value: string
    ): void {

        const currentFilters = { ...this.columnFilters() };
        const currentFilter = { ...currentFilters[columnKey] };

        const column = this._columns().find(col => col.key === columnKey);

        if (!value) {
            delete currentFilter[field];
        } else {
            currentFilter[field] = value;
        }

        // Validação dos intervalos numéricos
        if (column?.type === 'number' && (field === 'min' || field === 'max')) {

            const min = currentFilter.min;
            const max = currentFilter.max;

            if (
                min !== undefined &&
                max !== undefined &&
                Number(min) > Number(max)
            ) {

                this.numberRangeErrors.update(errors => ({
                    ...errors,
                    [columnKey]: field === 'min'
                        ? 'O valor mínimo não pode ser maior que o valor máximo.'
                        : 'O valor máximo não pode ser menor que o valor mínimo.'
                }));

            } else {

                this.numberRangeErrors.update(errors => {
                    const updatedErrors = { ...errors };
                    delete updatedErrors[columnKey];
                    return updatedErrors;
                });

            }
        }

        // Validação dos intervalos de data e data/hora
        if (
            (column?.type === 'date' || column?.type === 'datetime') &&
            (field === 'start' || field === 'end')
        ) {

            const start = currentFilter.start;
            const end = currentFilter.end;

            if (start && end && start > end) {

                this.dateRangeErrors.update(errors => ({
                    ...errors,
                    [columnKey]: field === 'start'
                        ? 'A data inicial não pode ser posterior à data final.'
                        : 'A data final não pode ser anterior à data inicial.'
                }));

            } else {

                this.dateRangeErrors.update(errors => {
                    const updatedErrors = { ...errors };
                    delete updatedErrors[columnKey];
                    return updatedErrors;
                });

            }
        }

        // Atualiza os filtros
        if (Object.keys(currentFilter).length === 0) {
            delete currentFilters[columnKey];
        } else {
            currentFilters[columnKey] = currentFilter;
        }

        this.columnFilters.set(currentFilters);
        this.currentPage.set(1);
    }

    // Verifica se o valor atende ao filtro da coluna
    private matchesColumnFilter(
        value: TableValue,
        column: TableColumn<TRow>,
        filter: ColumnFilter
    ): boolean {

        if (column.type === 'number') {

            if (value === null || value === '') return false;

            const numberValue = Number(value);

            if (!Number.isFinite(numberValue)) return false;

            if (
                filter.min !== undefined &&
                numberValue < Number(filter.min)
            ) {
                return false;
            }

            if (
                filter.max !== undefined &&
                numberValue > Number(filter.max)
            ) {
                return false;
            }

            return true;
        }

        if (column.type === 'date') {

            if (value === null || value === '') return false;

            const dateValue = this.getDateKey(value);

            if (!dateValue) return false;

            if (filter.start && dateValue < filter.start) {
                return false;
            }

            if (filter.end && dateValue > filter.end) {
                return false;
            }

            return true;
        }

        if (column.type === 'datetime') {

            if (value === null || value === '') return false;

            const dateValue = new Date(String(value)).getTime();

            if (Number.isNaN(dateValue)) return false;

            if (filter.start) {
                const start = new Date(filter.start).getTime();

                if (dateValue < start) return false;
            }

            if (filter.end) {
                let end = new Date(filter.end).getTime();

                end += filter.end.length === 16 ? 59999 : 999;

                if (dateValue > end) return false;
            }

            return true;
        }

        if (column.type === 'boolean') {
            return String(value) === filter.value;
        }

        return this.formatValue(value, column) === filter.value;
    }

    // Normaliza uma data para comparação no formato YYYY-MM-DD
    private getDateKey(value: TableValue): string | null {

        const rawValue = String(value);

        if (/^\d{4}-\d{2}-\d{2}/.test(rawValue)) {
            return rawValue.slice(0, 10);
        }

        const date = new Date(rawValue);

        if (Number.isNaN(date.getTime())) return null;

        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');

        return `${year}-${month}-${day}`;
    }

    // Altera a quantidade de registros por página
    onPageSizeChange(value: number): void {
        this.pageSize.set(Number(value));
        this.currentPage.set(1);
    }

    // Navegação entre páginas
    goToPage(page: number): void {
        const total = this.totalPages();

        if (page < 1 || page > total) return;

        this.currentPage.set(page);
    }

    previousPage(): void {
        this.goToPage(this.currentPage() - 1);
    }

    nextPage(): void {
        this.goToPage(this.currentPage() + 1);
    }

    // Obtém o valor utilizado na ordenação
    private getSortValue(
        row: TRow,
        column: TableColumn<TRow>
    ): TableValue {

        return column.sortValue
            ? column.sortValue(row)
            : row[column.key];
    }

    // Compara dois valores considerando o tipo da coluna
    private compareValues(
        valueA: TableValue,
        valueB: TableValue,
        column: TableColumn<TRow>
    ): number {

        if (valueA === valueB) return 0;

        if (valueA === null || valueA === '') return 1;
        if (valueB === null || valueB === '') return -1;

        switch (column.type) {

            case 'number': {
                const numberA = Number(valueA);
                const numberB = Number(valueB);

                return numberA - numberB;
            }

            case 'date':
            case 'datetime': {
                const dateA = new Date(String(valueA)).getTime();
                const dateB = new Date(String(valueB)).getTime();

                return dateA - dateB;
            }

            case 'boolean':
                return Number(valueA) - Number(valueB);

            default:
                return String(valueA).localeCompare(
                    String(valueB),
                    'pt-BR',
                    {
                        numeric: true,
                        sensitivity: 'base'
                    }
                );
        }
    }

    // Pesquisa, filtros e ordenação
    filteredData = computed(() => {

        const term = this.searchTerm().toLowerCase().trim();
        const rawData = this._data();

        const colKey = this.sortColumn();
        const direction = this.sortDirection();

        const activeFilters = this.columnFilters();
        const cols = this._columns();

        const dateErrors = this.dateRangeErrors();
        const numberErrors = this.numberRangeErrors();

        let result = rawData.filter(row => {

            // Filtros individuais das colunas
            for (const [key, filter] of Object.entries(activeFilters)) {

                if (dateErrors[key] || numberErrors[key]) continue;

                const column = cols.find(col => col.key === key);

                if (!column) continue;

                if (
                    !this.matchesColumnFilter(
                        row[column.key],
                        column,
                        filter
                    )
                ) {
                    return false;
                }
            }

            // Pesquisa global
            if (!term) return true;

            return cols.some(col => {
                const value = this.formatValue(row[col.key], col);

                return value.toLowerCase().includes(term);
            });
        });

        // Ordenação
        if (colKey && direction) {

            const column = cols.find(col => col.key === colKey);

            if (column) {
                result = [...result].sort((a, b) => {

                    const valueA = this.getSortValue(a, column);
                    const valueB = this.getSortValue(b, column);

                    const comparison = this.compareValues(
                        valueA,
                        valueB,
                        column
                    );

                    if (
                        valueA === null || valueA === '' ||
                        valueB === null || valueB === ''
                    ) {
                        return comparison;
                    }

                    return direction === 'asc'
                        ? comparison
                        : -comparison;
                });
            }
        }

        return result;
    });

    // Permite ativar uma linha navegável pelo teclado com Enter
    activateRow(event: Event): void {
        (event.currentTarget as HTMLElement).click();
    }

    // Alterna entre crescente, decrescente e sem ordenação
    onSort(columnKey: string): void {

        const column = this._columns().find(col => col.key === columnKey);

        if (column?.sortable === false) return;

        if (this.sortColumn() === columnKey) {

            if (this.sortDirection() === 'asc') {
                this.sortDirection.set('desc');

            } else if (this.sortDirection() === 'desc') {
                this.sortColumn.set(null);
                this.sortDirection.set(null);
            }

        } else {
            this.sortColumn.set(columnKey);
            this.sortDirection.set('asc');
        }

        this.currentPage.set(1);
    }

}