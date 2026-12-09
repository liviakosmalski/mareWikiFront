import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, delay } from 'rxjs';
import { AncestryResponseDTO } from '../../DTO/ancestry.dto';
import { MOCK_ANCESTRIES } from '../../mocks/ancestry.mock';

@Injectable({
  providedIn: 'root'
})

export class AncestryService {
  private apiUrl = 'api/ancestries'; // sua rota do back

  constructor(private http: HttpClient) { }

  getAllAncestries(): Observable<AncestryResponseDTO[]> {
    // Simulação de uma chamada HTTP com atraso para demonstrar o carregamento
    return of(MOCK_ANCESTRIES).pipe(delay(500)); 

    // Descomente a linha abaixo para fazer uma chamada real ao backend
    // return this.http.get<AncestryResponseDTO[]>(this.apiUrl);
  }
}