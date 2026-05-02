import { Component, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IProduct } from '../../models/product';
import { RouterLink } from '@angular/router';
import { Cart } from '../../services/cart';

@Component({
  selector: 'app-card-produto',
  imports: [CommonModule, RouterLink],
  templateUrl: './card-produto.html',
  styleUrl: './card-produto.css',
})
export class CardProduto {
  @Input() produto!: IProduct; //recebe o produto do componente pai

  private cartService = inject(Cart);

  adicionarAoCarrinho(): void {
    this.cartService.adicionarProduto(this.produto);
  }

}
