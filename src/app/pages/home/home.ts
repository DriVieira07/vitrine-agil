import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { Product } from '../../services/product';
import { IProduct } from '../../models/product';
import { CardProduto } from '../../components/card-produto/card-produto';
import { ReactiveFormsModule } from '@angular/forms';
import { FormControl } from '@angular/forms';

@Component({
  selector: 'app-home',
  imports: [CardProduto, ReactiveFormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit{
  private productService = inject(Product);
  private cdr = inject(ChangeDetectorRef); //forcar o carregamento, por algum motivo não carrega os produtos

  produtos: IProduct[] = [];
  produtosFiltrados: IProduct[] = [];
  carregando = true;

  campoBusca = new FormControl(''); //cria um campo para input

  ngOnInit(): void {
    this.productService.getProducts().subscribe({ //chama a api e quando chegar execute o subscribe
      next: (dadosDaApi: IProduct[]) => { //resultado da api
        this.produtos = dadosDaApi; //guarda produtos dentro do componente
        this.produtosFiltrados = dadosDaApi;
        this.carregando = false;
        this.cdr.detectChanges();
        this.campoBusca.valueChanges.subscribe((textoDigitado) => {
          const texto = textoDigitado?.toLowerCase() ?? '';

          this.produtosFiltrados = this.produtos.filter((produto) =>
            produto.title.toLowerCase().includes(texto)
          );
        });
      },
      error: (erro: any) => {
        console.log('Erro ao buscar produtos', erro);
        this.carregando = false;
        this.cdr.detectChanges();
      }
    });
  }
}
