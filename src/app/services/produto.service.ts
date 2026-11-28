import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Produto } from '../model/produto.model';

@Injectable({ providedIn: 'root' })
export class ProdutoService {
  private http = inject(HttpClient);
  private url = 'https://localhost:7101/api/produtos';

  listar() {
    return this.http.get<Produto[]>(this.url);
  }

  criar(produto: Produto) {
    return this.http.post<Produto>(this.url, produto);
  }

  excluir(id: number) {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}