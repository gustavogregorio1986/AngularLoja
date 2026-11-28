export interface ItemPedido {
  id?: number;
  pedidoId?: number;
  produtoId: number;
  quantidade: number;
}

export interface CriarPedidoRequest {
  clienteNome?: string;
  clienteEmail?: string;
  itens: ItemPedido[];
}

export interface Pedido {
  id?: number;
  clienteNome?: string;
  status?: string;
  valorTotal?: number;
  itens?: ItemPedido[];
}