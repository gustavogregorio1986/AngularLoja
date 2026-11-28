import { ItemPedido } from './item-pedido.model';

export interface Pedido {
  id?: number;
  clienteNome?: string;
  dataPedido?: string;
  status?: string;
  valorTotal?: number;
  itens?: ItemPedido[];
}

export interface CriarPedidoRequest {
  clienteNome?: string;
  itens: ItemPedido[];
}