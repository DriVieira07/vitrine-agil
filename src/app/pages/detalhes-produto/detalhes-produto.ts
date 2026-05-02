import { Component, inject, OnInit, ChangeDetectorRef} from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common'; 
import { Product } from '../../services/product';
import { IProduct } from '../../models/product';
import { Cart } from '../../services/cart';

@Component({
  selector: 'app-detalhes-produto',
  imports: [CommonModule, RouterLink],
  templateUrl: './detalhes-produto.html',
  styleUrl: './detalhes-produto.css',
})
export class DetalhesProduto implements OnInit{
  private route = inject(ActivatedRoute);
  private productService = inject(Product);
  private cartService = inject(Cart);
  private cdr = inject(ChangeDetectorRef); //forcar o carregamento, por algum motivo não carrega os produtos

  adicionarAoCarrinho(): void{
    if(this.produto) {
      this.cartService.adicionarProduto(this.produto);
    }
  }

  produto?: IProduct;
  carregando = true;

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.productService.getProductsById(id).subscribe({
      next: (dadosDaApi: IProduct) => {
        this.produto = dadosDaApi;
        this.carregando = false;
        this.cdr.detectChanges();
      },
      error: (erro: any) => {
        console.error('Erro ao buscar o produto:', erro)
        this.carregando = false;
        this.cdr.detectChanges();
      }
    });
  }
}
