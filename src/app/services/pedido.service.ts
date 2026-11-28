import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { CriarPedidoRequest, Pedido } from '../model/item-pedido.model';

export interface ConfirmarPagamentoPayload {
  gatewayTransacaoId: string;
}

@Injectable({ providedIn: 'root' })
export class PedidoService {
  private http = inject(HttpClient);
  private apiBase = (environment as { apiUrl?: string }).apiUrl ?? 'https://localhost:7101/api';
  private url = `${this.apiBase}/pedidos`;

  listar(): Observable<Pedido[]> {
    return this.http.get<Pedido[]>(this.url);
  }

  obterPorId(id: number): Observable<Pedido> {
    return this.http.get<Pedido>(`${this.url}/${id}`);
  }

  criar(pedido: CriarPedidoRequest): Observable<Pedido> {
    return this.http.post<Pedido>(this.url, pedido);
  }

  excluir(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }

  confirmarPagamento(id: number, gatewayTransacaoId = 'PAGAMENTO-MANUAL'): Observable<void> {
    const body: ConfirmarPagamentoPayload = { gatewayTransacaoId };
    return this.http.patch<void>(`${this.url}/${id}/pagamento`, body);
  }
}