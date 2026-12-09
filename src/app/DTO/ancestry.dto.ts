import { AuthorResponseDTO } from './author.dto';

export interface AncestryResponseDTO {
    anc_id: string;

    anc_name: string;
    anc_description: string;
    anc_history?: string;
    anc_traits?: string;

    anc_image?: string;
    anc_references?: AncestryFindDTO[];

    anc_created_at: string;
    anc_updated_at: string | null;

    anc_created_by: AuthorResponseDTO;
    anc_updated_by: AuthorResponseDTO | null;
}

export interface AncestryFindDTO {
    anc_type: string;
    anc_id: string;
    anc_name: string;
}

export interface CreateAncestryDTO {
    anc_name: string;
    anc_description: string;
}