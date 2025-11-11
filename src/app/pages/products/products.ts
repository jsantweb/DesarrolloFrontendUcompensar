import { Component, inject, OnInit } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Product, ProductService } from '../../services/product';
import { CartService } from '../../services/cart.service';
import { ToastService } from '../../services/toast.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-products',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './products.html',
  styleUrl: './products.scss'
})
export class Products implements OnInit {
  private readonly productService = inject(ProductService);
  private readonly cartService = inject(CartService);
  private readonly toastService = inject(ToastService);
  protected products: Product[] = [];

  constructor() {}

  ngOnInit(): void {
    this.products = this.productService.getProducts();
  }

  protected addToCart(product: Product): void {
    this.cartService.addToCart(product);
    this.toastService.show(`'${product.name}' añadido al carrito!`);
  }
}