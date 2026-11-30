import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PedidoService } from '../../services/pedido.service';
import { ProdutoService } from '../../services/produto.service';
import { CriarPedidoRequest, ItemPedido, Pedido } from '../../model/item-pedido.model';
import { Produto } from '../../model/produto.model';

@Component({
  selector: 'app-pedidos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './pedidos.component.html',
  styleUrl: './pedidos.component.css'
})
export class PedidosComponent implements OnInit {
  private pedidoService = inject(PedidoService);
  private produtoService = inject(ProdutoService);

  pedidos: Pedido[] = [];
  produtos: Produto[] = [];

  clienteNome = '';
  clienteEmail = '';
  produtoSelecionadoId = 0;
  quantidade = 1;
  itensRascunho: ItemPedido[] = [];

  carregandoPedidos = false;
  enviandoPedido = false;
  mensagem = '';
  erro = '';

  ngOnInit(): void {
    this.carregarProdutos();
    this.carregarPedidos();
  }

  carregarProdutos(): void {
    this.produtoService.listar().subscribe({
      next: (lista) => {
        this.produtos = lista;
        if (lista.length > 0 && lista[0].id && !this.produtoSelecionadoId) {
          this.produtoSelecionadoId = lista[0].id;
        }
      },
      error: (err) => console.error(err)
    });
  }

  carregarPedidos(): void {
    this.carregandoPedidos = true;
    this.erro = '';

    this.pedidoService.listar().subscribe({
      next: (lista) => {
        this.pedidos = lista;
        this.carregandoPedidos = false;
      },
      error: (err) => {
        console.error(err);
        this.erro = 'Não foi possível carregar os pedidos.';
        this.carregandoPedidos = false;
      }
    });
  }

  nomeProduto(produtoId: number): string {
    const encontrado = this.produtos.find((p) => p.id === produtoId);
    return encontrado ? encontrado.nome : `Produto #${produtoId}`;
  }

  adicionarItem(): void {
    this.erro = '';
    const idNum = Number(this.produtoSelecionadoId);
    const qtdNum = Number(this.quantidade);

    if (!idNum || qtdNum < 1) {
      this.erro = 'Selecione um produto e informe uma quantidade válida.';
      return;
    }

    const existente = this.itensRascunho.find((i) => i.produtoId === idNum);
    if (existente) {
      existente.quantidade += qtdNum;
    } else {
      this.itensRascunho.push({
        produtoId: idNum,
        quantidade: qtdNum
      });
    }

    this.quantidade = 1;
  }

  removerItem(index: number): void {
    this.itensRascunho.splice(index, 1);
  }

  criarPedido(): void {
  this.erro = '';
  this.mensagem = '';

  const nomeLimpo = this.clienteNome.trim();
  const emailLimpo = this.clienteEmail.trim();

  if (!emailLimpo) {
    this.erro = 'Informe o e-mail do cliente antes de finalizar.';
    return;
  }

  if (this.itensRascunho.length === 0) {
    this.erro = 'Adicione pelo menos um item ao pedido antes de finalizar.';
    return;
  }

  this.enviandoPedido = true;

  const payload: CriarPedidoRequest = {
    clienteNome: nomeLimpo || undefined, // ou nomeLimpo, se o DTO no C# exigir string
    clienteEmail: emailLimpo,
    itens: this.itensRascunho
  };

  try {
    this.pedidoService.criar(payload).subscribe({
      next: () => {
        this.clienteNome = '';
        this.clienteEmail = '';
        this.itensRascunho = [];
        this.mensagem = 'Pedido criado com sucesso.';
        this.enviandoPedido = false;
        this.carregarPedidos();
        this.carregarProdutos();
      },
      error: (err) => {
        console.error('Erro ao criar pedido:', err);

        const mensagemApi =
          err?.error?.mensagem ||
          err?.error?.title ||
          (typeof err?.error === 'string' ? err.error : null);

        this.erro = mensagemApi
          ? `${mensagemApi} (status ${err.status ?? 'desconhecido'})`
          : `Falha ao enviar o pedido para a API (status ${err?.status ?? 0}). Verifique se a API está rodando e o CORS está liberado.`;

        this.enviandoPedido = false;
      }
    });
  } catch (err) {
    console.error('Erro inesperado antes do envio:', err);
    this.erro = 'Erro inesperado ao preparar o envio do pedido.';
    this.enviandoPedido = false;
  }
}

  confirmarPagamento(pedidoId?: number): void {
    if (!pedidoId) return;
    this.erro = '';
    this.mensagem = '';

    this.pedidoService.confirmarPagamento(pedidoId).subscribe({
      next: () => {
        this.mensagem = `Pagamento do pedido #${pedidoId} confirmado.`;
        this.carregarPedidos();
      },
      error: (err: any) => {
        console.error(err);
        this.erro = 'Não foi possível confirmar o pagamento.';
      }
    });
  }
}