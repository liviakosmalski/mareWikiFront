
import { Injectable } from '@angular/core';
import { map } from 'rxjs';

import {
  TableColumn,
  TableRow,
  TableViewConfig,
  ResolvedTableViewConfig
} from '../../interfaces/table/table-config.interface';

import { AncestryService } from '../ancestry/ancestry.service';

import { createAncestryTableConfig } from '../../configs/tables/ancestry-table.config';

@Injectable({
  providedIn: 'root'
})
export class TableConfigService {

  private configs: Record<string, ResolvedTableViewConfig>;

  constructor(
    private ancestryService: AncestryService
  ) {
    this.configs = {
      ancestries: this.resolveConfig(
        createAncestryTableConfig(this.ancestryService)
      )
    };
  }

  // Adapta uma configuração específica para o formato genérico
  private resolveConfig<TSource, TRow extends TableRow>(
    config: TableViewConfig<TSource, TRow>
  ): ResolvedTableViewConfig {

    const columns: TableColumn<TableRow>[] = config.columns.map(column => {

      const sortValue = column.sortValue;

      return {
        key: column.key,
        label: column.label,
        type: column.type,
        filterable: column.filterable,
        sortable: column.sortable,

        sortValue: sortValue
          ? (row: TableRow) => sortValue(row as TRow)
          : undefined
      };
    });

    return {
      title: config.title,
      loadingMessage: config.loadingMessage,

      // A transformação dos dados acontece nesta camada
      loadData: () => config.loadData().pipe(
        map(data => config.mapData(data))
      ),

      columns,

      searchable: config.searchable,
      clickableRows: config.clickableRows,
      rowActionKey: config.rowActionKey,
      showHeader: config.showHeader
    };
  }

  getConfig(key: string): ResolvedTableViewConfig | undefined {
    return this.configs[key];
  }
}
