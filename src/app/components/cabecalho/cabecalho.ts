import { Component, inject } from '@angular/core';
import { Cart } from '../../services/cart';
import { CommonModule, AsyncPipe } from '@angular/common';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-cabecalho',
  imports: [CommonModule, AsyncPipe, RouterLink],
  templateUrl: './cabecalho.html',
  styleUrl: './cabecalho.css',
})
export class Cabecalho {
  cartService = inject(Cart);

  carrinho$ = this.cartService.cart$; //só pra lembrar o $ boas práticas pra saber que é um Observable

  limparCarrinho(): void {
    this.cartService.limparCarrinho();
  }
}
