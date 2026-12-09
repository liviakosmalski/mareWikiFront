import { AncestryResponseDTO } from '../../DTO/ancestry.dto';

import { AncestryService } from '../../services/ancestry/ancestry.service';

import { AncestryTableRow } from '../../interfaces/table/ancestry-table.interface';
import { TableViewConfig } from '../../interfaces/table/table-config.interface';

import { formatLabel } from '../../utils/formatters.utils';

export function createAncestryTableConfig(
    ancestryService: AncestryService
): TableViewConfig<AncestryResponseDTO, AncestryTableRow> {

    return {
        title: 'Ancestralidades',
        loadingMessage: 'Carregando ancestralidades...',

        loadData: () => ancestryService.getAllAncestries(),

        mapData: (data) => data.map(item => ({
            anc_id: item.anc_id,
            anc_name: item.anc_name,
            anc_created_at: item.anc_created_at ?? null,
            anc_updated_at: item.anc_updated_at ?? null,
            anc_created_by: item.anc_created_by?.aut_name || 'Desconhecido',
            anc_updated_by: item.anc_updated_by?.aut_name || 'Desconhecido',
            actions: `/article/ancestry/${item.anc_id}`
        })),

        columns: [
            {
                key: 'anc_id',
                label: formatLabel('anc_id'),
                type: 'text'
            },
            {
                key: 'anc_name',
                label: formatLabel('anc_name'),
                type: 'text',
                filterable: true
            },
            {
                key: 'anc_created_by',
                label: 'Criado por',
                type: 'text',
                filterable: true
            },
            {
                key: 'anc_updated_by',
                label: 'Atualizado por',
                type: 'text',
                filterable: true
            },
            {
                key: 'anc_created_at',
                label: 'Criado em',
                type: 'date',
                filterable: true
            },
            {
                key: 'anc_updated_at',
                label: 'Atualizado em',
                type: 'datetime',
                filterable: true
            }
        ],

        searchable: true,
        clickableRows: true
    };
}