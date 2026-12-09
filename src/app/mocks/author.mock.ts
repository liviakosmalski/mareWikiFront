
import { AuthorResponseDTO } from "../DTO/author.dto";

export const MOCK_AUTHORS: AuthorResponseDTO[] = [
    {
        aut_id: "1",
        aut_name: "Livia"
    },
    {
        aut_id: "2",
        aut_name: "Nathan"
    },
    {
        aut_id: "3",
        aut_name: "Administrador"
    },
    {
        aut_id: "4",
        aut_name: "Mestre Arkan"
    }
];

// Mantido para compatibilidade com os mocks antigos
export const MOCK_AUTHOR: AuthorResponseDTO = MOCK_AUTHORS[0];
