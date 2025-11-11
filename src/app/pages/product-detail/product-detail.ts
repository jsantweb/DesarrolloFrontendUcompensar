import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Product, ProductService } from '../../services/product';
import { CartService } from '../../services/cart.service';
import { ToastService } from '../../services/toast.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CurrencyPipe, RouterLink],
  template: `
    <div class="product-detail-page">
      @if (product(); as product) {
        <div class="product-container">
          <div class="product-image">
            <img [src]="product.imageUrl" [alt]="product.name">
          </div>
          <div class="product-info">
            <h1 class="product-name">{{ product.name }}</h1>
            <p class="product-description">{{ product.description }}</p>
            <p class="product-price">{{ product.price | currency:'USD' }}</p>
            <button class="add-to-cart-btn" (click)="addToCart(product)">Añadir al Carrito</button>
          </div>
        </div>
      } @else {
        <div class="not-found">
          <h2>Producto no encontrado</h2>
          <p>El producto que buscas no existe o no está disponible.</p>
          <a routerLink="/products">Volver a la lista de productos</a>
        </div>
      }
    </div>
  `,
  styles: [`
    .product-detail-page { max-width: 1000px; margin: 2rem auto; padding: 1rem; }
    .product-container { display: grid; grid-template-columns: 1fr 1fr; gap: 3rem; align-items: start; }
    .product-image img { width: 100%; border-radius: 8px; box-shadow: 0 4px 15px rgba(0,0,0,0.1); }
    .product-name { font-size: 2.5rem; margin-bottom: 1rem; }
    .product-description { font-size: 1.1rem; color: #555; line-height: 1.6; margin-bottom: 2rem; }
    .product-price { font-size: 2rem; font-weight: bold; color: #007bff; margin-bottom: 2rem; }
    .add-to-cart-btn { background-color: #28a745; color: white; padding: 1rem 2rem; border: none; border-radius: 8px; font-size: 1.2rem; cursor: pointer; transition: background-color 0.3s; }
    .add-to-cart-btn:hover { background-color: #218838; }
    .not-found { text-align: center; padding: 4rem; }
    .not-found h2 { font-size: 2rem; }
    .not-found a { display: inline-block; margin-top: 1.5rem; color: #007bff; text-decoration: none; }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class ProductDetailComponent {
  private readonly productService = inject(ProductService);
  private readonly cartService = inject(CartService);
  private readonly toastService = inject(ToastService);

  // Input de la ruta para obtener el 'id'
  readonly id = input.required<string>();

  // Señal que busca el producto basándose en el id de la ruta.
  // El `id` es un string, así que lo convertimos a número con `+`.
  readonly product = computed<Product | undefined>(() =>
    this.productService.getProductById(+this.id())
  );

  protected addToCart(product: Product): void {
    this.cartService.addToCart(product);
    this.toastService.show(`'${product.name}' añadido al carrito!`);
  }
}
