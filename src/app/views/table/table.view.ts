
import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { defer } from 'rxjs';

import { TableComponent } from '../../components/table/table.component';

import {
  TableColumn,
  TableRow,
  ResolvedTableViewConfig
} from '../../interfaces/table/table-config.interface';

import { TableConfigService } from '../../services/tables-config/tables.service';

@Component({
  selector: 'app-table-view',
  standalone: true,
  imports: [TableComponent],
  templateUrl: './table.view.html',
  styleUrl: './table.view.css',
})
export class TableView implements OnInit {

  title = signal('');
  loadingMessage = signal('');

  data = signal<TableRow[]>([]);
  tableColumns = signal<TableColumn[]>([]);

  isLoading = signal(true);
  errorMessage = signal('');

  config = signal<ResolvedTableViewConfig | null>(null);

  constructor(
    private route: ActivatedRoute,
    private tableConfigService: TableConfigService
  ) { }

  ngOnInit(): void {
    const configKey = this.route.snapshot.data['tableConfig'];

    const config = this.tableConfigService.getConfig(configKey);

    if (!config) {
      console.error(`Configuração de tabela não encontrada: ${configKey}`);

      this.errorMessage.set(
        'Não foi possível encontrar a configuração desta tabela.'
      );

      this.isLoading.set(false);
      return;
    }

    this.config.set(config);

    this.title.set(config.title);
    this.loadingMessage.set(config.loadingMessage);
    this.tableColumns.set(config.columns);

    this.loadData(config);
  }

  loadData(config: ResolvedTableViewConfig): void {

    this.isLoading.set(true);
    this.errorMessage.set('');
    this.data.set([]);

    defer(() => config.loadData()).subscribe({

      next: (data) => {
        this.data.set(data);
        this.isLoading.set(false);
      },

      error: (err) => {
        console.error(`Erro ao carregar ${config.title}`, err);

        this.errorMessage.set(
          'Não foi possível carregar os registros. Tente novamente.'
        );

        this.isLoading.set(false);
      }

    });
  }

  retryLoad(): void {
    const config = this.config();

    if (config) {
      this.loadData(config);
    }
  }
}
