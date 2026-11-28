import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { ItemPedido } from '../model/item-pedido.model';

@Injectable({ providedIn: 'root' })
export class ItemPedidoService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/itenspedido`;

  listarPorPedido(pedidoId: number): Observable<ItemPedido[]> {
    return this.http.get<ItemPedido[]>(`${this.url}/pedido/${pedidoId}`);
  }

  adicionar(item: ItemPedido): Observable<ItemPedido> {
    return this.http.post<ItemPedido>(this.url, item);
  }

  remover(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}