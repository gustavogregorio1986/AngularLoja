import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProdutoService } from '../../services/produto.service';
import { Produto } from '../../model/produto.model';

@Component({
  selector: 'app-produtos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './produtos.component.html',
  styleUrl: './produtos.component.css'
})
export class ProdutosComponent implements OnInit {
  private produtoService = inject(ProdutoService);

  produtos: Produto[] = [];
  novoProduto: Produto = { nome: '', preco: 0, estoque: 0 };

  carregando = false;
  salvando = false;
  mensagem = '';
  erro = '';

  ngOnInit(): void {
    this.carregar();
  }

  carregar(): void {
    this.carregando = true;
    this.erro = '';

    this.produtoService.listar().subscribe({
      next: (dados) => {
        this.produtos = dados;
        this.carregando = false;
      },
      error: (err) => {
        console.error(err);
        this.erro = 'Não foi possível carregar os produtos da API.';
        this.carregando = false;
      }
    });
  }

  salvar(): void {
    this.erro = '';
    this.mensagem = '';

    if (!this.novoProduto.nome?.trim() || this.novoProduto.preco <= 0) {
      this.erro = 'Informe um nome válido e um preço maior que zero.';
      return;
    }

    this.salvando = true;
    this.produtoService.criar(this.novoProduto).subscribe({
      next: () => {
        this.novoProduto = { nome: '', preco: 0, estoque: 0 };
        this.mensagem = 'Produto cadastrado com sucesso.';
        this.salvando = false;
        this.carregar();
      },
      error: (err) => {
        console.error(err);
        this.erro = 'Erro ao salvar o produto.';
        this.salvando = false;
      }
    });
  }

  excluir(id?: number): void {
    if (!id) return;
    this.erro = '';
    this.mensagem = '';

    this.produtoService.excluir(id).subscribe({
      next: () => {
        this.mensagem = `Produto #${id} removido com sucesso.`;
        this.carregar();
      },
      error: (err) => {
        console.error(err);
        this.erro = 'Erro ao remover o produto.';
      }
    });
  }
}