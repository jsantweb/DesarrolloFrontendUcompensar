import { computed, Injectable, signal } from '@angular/core';
import { Product } from './product';

export interface CartItem {
  product: Product;
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {
  // El estado principal: una señal con la lista de items del carrito
  readonly cartItems = signal<CartItem[]>([]);

  // Señales computadas que derivan del estado principal
  readonly cartItemCount = computed(() => this.cartItems().reduce((acc, item) => acc + item.quantity, 0));
  readonly cartTotal = computed(() => this.cartItems().reduce((acc, item) => acc + (item.product.price * item.quantity), 0));

  addToCart(product: Product): void {
    this.cartItems.update(items => {
      const itemInCart = items.find(item => item.product.id === product.id);
      if (itemInCart) {
        // Si el item ya existe, incrementa la cantidad
        itemInCart.quantity++;
        return [...items];
      } else {
        // Si es un item nuevo, lo añade al array
        return [...items, { product, quantity: 1 }];
      }
    });
  }

  updateQuantity(productId: number, newQuantity: number): void {
    this.cartItems.update(items =>
      items.map(item =>
        item.product.id === productId ? { ...item, quantity: newQuantity } : item
      ).filter(item => item.quantity > 0) // Elimina el item si la cantidad es 0
    );
  }

  removeFromCart(productId: number): void {
    this.cartItems.update(items => items.filter(item => item.product.id !== productId));
  }

  clearCart(): void {
    this.cartItems.set([]);
  }
}
