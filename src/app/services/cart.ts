import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { IProduct } from '../models/product';


@Injectable({
  providedIn: 'root',
})
export class Cart {
  private items: IProduct[] = []; //lista interna de produtos do carrinho

  private cartSubject = new BehaviorSubject<IProduct[]>(this.items); //guarda o estado atual do carrinho

  cart$ = this.cartSubject.asObservable(); //sinal públicod de que outros componentes podem observar

  adicionarProduto(produto: IProduct): void {
    this.items.push(produto);
    this.cartSubject.next(this.items); //ativa a aplicação indica que o carrinho mudou
  }

  limparCarrinho(): void {
    this.items = [];
    this.cartSubject.next(this.items);
  }

  obterQuantidade(): number {
    return this.items.length;
  }
}
