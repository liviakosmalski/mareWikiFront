import { TableRow } from './table-config.interface';

export interface AncestryTableRow extends TableRow {
    anc_id: string;
    anc_name: string;
    anc_created_at: string | null;
    anc_updated_at: string | null;
    anc_created_by: string;
    anc_updated_by: string;
    actions: string;
}