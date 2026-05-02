import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Cart } from '../../services/cart';

@Component({
  selector: 'app-checkout',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css',
})
export class Checkout {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private cartService = inject(Cart);

  carrinho$ = this.cartService.cart$;

  checkoutForm = this.fb.group({ //novo formato o mesmo que new FormGroup({ nome: new FormControl(...)})
    nome: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    endereco: ['', [Validators.required, Validators.minLength(8)]],
  });

  finalizarCompra(): void {
    if (this.checkoutForm.valid) {
      alert('Pedido finalizado com sucesso!');

      this.cartService.limparCarrinho();
      this.checkoutForm.reset();

      this.router.navigate(['/']);
    }
  }
}
