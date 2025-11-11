import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CartService } from '../../services/cart.service';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-order',
  standalone: true,
  imports: [ReactiveFormsModule, CurrencyPipe],
  template: `
    <div class="order-page">
      <h1>Tu Pedido</h1>
      @if (cartItemCount() === 0) {
        <p class="empty-cart">Tu carrito está vacío. ¡Añade algunos productos!</p>
      } @else {
        <div class="order-summary">
          <h2>Resumen del Carrito</h2>
          <ul class="cart-items-list">
            @for (item of cartItems(); track item.product.id) {
              <li class="cart-item">
                <span class="item-name">{{ item.product.name }}</span>
                <div class="item-controls">
                  <input
                    type="number"
                    [value]="item.quantity"
                    (change)="updateQuantity(item.product.id,+$any($event.target).value)"
                    min="1"
                    class="item-quantity"
                  />
                  <span class="item-price">{{ item.product.price * item.quantity | currency:'USD' }}</span>
                  <button (click)="removeFromCart(item.product.id)" class="remove-btn">Eliminar</button>
                </div>
              </li>
            }
          </ul>
          <p class="total-price">Total: {{ cartTotal() | currency:'USD' }}</p>
        </div>

        <form [formGroup]="orderForm" (ngSubmit)="placeOrder()" class="order-form">
          <h2>Datos de Entrega</h2>

          <div class="form-field">
            <label for="name">Nombre Completo</label>
            <input id="name" formControlName="name" placeholder="Tu nombre">
            @if (name?.invalid && (name?.dirty || name?.touched)) {
              <small class="error-message">El nombre es requerido.</small>
            }
          </div>

          <div class="form-field">
            <label for="address">Dirección de Envío</label>
            <input id="address" formControlName="address" placeholder="Tu dirección">
            @if (address?.invalid && (address?.dirty || address?.touched)) {
              <small class="error-message">La dirección es requerida.</small>
            }
          </div>

          <div class="form-field">
            <label for="email">Email de Contacto</label>
            <input id="email" type="email" formControlName="email" placeholder="tu@email.com">
            @if (email?.invalid && (email?.dirty || email?.touched)) {
              <small class="error-message">
                @if(email?.hasError('required')) {Email es requerido.}
                @if(email?.hasError('email')) {Introduce un email válido.}
              </small>
            }
          </div>

          <button type="submit" [disabled]="orderForm.invalid" class="submit-order-btn">Realizar Pedido</button>
        </form>
      }
    </div>
  `,
  styles: [`
    .order-page { max-width: 900px; margin: 2rem auto; padding: 1rem; }
    .empty-cart { text-align: center; font-size: 1.2rem; color: #666; }
    .order-summary, .order-form { background: #f9f9f9; padding: 1.5rem; border-radius: 8px; margin-bottom: 2rem; }
    .cart-items-list { list-style: none; padding: 0; }
    .cart-item { display: flex; justify-content: space-between; align-items: center; padding: 0.8rem 0; border-bottom: 1px solid #eee; }
    .item-name { font-weight: bold; }
    .item-controls { display: flex; align-items: center; gap: 1rem; }
    .item-quantity { width: 50px; text-align: center; border: 1px solid #ccc; border-radius: 4px; }
    .remove-btn { background: #ff4d4d; color: white; border: none; padding: 0.3rem 0.6rem; border-radius: 4px; cursor: pointer; }
    .total-price { text-align: right; font-size: 1.4rem; font-weight: bold; margin-top: 1rem; }
    .form-field { display: flex; flex-direction: column; margin-bottom: 1rem; }
    .form-field label { margin-bottom: 0.5rem; font-weight: bold; }
    .form-field input { padding: 0.8rem; border: 1px solid #ccc; border-radius: 4px; }
    .error-message { color: #d93025; font-size: 0.8rem; margin-top: 0.2rem; }
    .submit-order-btn { background-color: #28a745; color: white; padding: 1rem; border: none; border-radius: 8px; width: 100%; font-size: 1.2rem; cursor: pointer; }
    .submit-order-btn:disabled { background-color: #aaa; }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export default class OrderComponent {
  private readonly cartService = inject(CartService);
  private readonly fb = inject(FormBuilder);

  // Señales del servicio del carrito
  readonly cartItems = this.cartService.cartItems;
  readonly cartTotal = this.cartService.cartTotal;
  readonly cartItemCount = this.cartService.cartItemCount;

  // Formulario para los datos del cliente
  protected orderForm = this.fb.group({
    name: ['', Validators.required],
    address: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]]
  });

  // Getters para fácil acceso en el template
  protected get name() { return this.orderForm.get('name'); }
  protected get address() { return this.orderForm.get('address'); }
  protected get email() { return this.orderForm.get('email'); }

  protected updateQuantity(productId: number, quantity: number): void {
    if (quantity > 0) {
      this.cartService.updateQuantity(productId, quantity);
    }
  }

  protected removeFromCart(productId: number): void {
    this.cartService.removeFromCart(productId);
  }

  protected placeOrder(): void {
    if (this.orderForm.invalid) {
      this.orderForm.markAllAsTouched();
      return;
    }

    console.log('--- Pedido Realizado ---');
    console.log('Datos del Cliente:', this.orderForm.value);
    console.log('Artículos del Pedido:', this.cartItems());
    console.log('Total del Pedido:', this.cartTotal());

    alert('¡Gracias por tu pedido! Hemos registrado tu compra.');

    this.cartService.clearCart();
    this.orderForm.reset();
  }
}
