import { Injectable } from '@angular/core';

// Interface for the Product model
export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category: 'Pasteles' | 'Macarons' | 'Tartas' | 'Otros';
}

@Injectable({
  providedIn: 'root'
})
// Renamed class to ProductService
export class ProductService {

  private products: Product[] = [
    {
      id: 1,
      name: 'Pastel de Chocolate Intenso',
      description: 'Capas de bizcocho de chocolate húmedo con un rico ganache de chocolate negro y virutas de chocolate.',
      price: 25.50,
      imageUrl: 'assets/images/recetas-chocolate.webp',
      category: 'Pasteles'
    },
    {
      id: 2,
      name: 'Macarons Artesanales (Caja de 12)',
      description: 'Una selección de 12 macarons crujientes y sabrosos de diferentes sabores: pistacho, frambuesa, vainilla y chocolate.',
      price: 18.00,
      imageUrl: 'assets/images/postresdeleche.jpg',
      category: 'Macarons'
    },
    {
      id: 3,
      name: 'Tarta de Frutas de Temporada',
      description: 'Base de hojaldre crujiente con una suave crema pastelera y cubierta con una colorida variedad de frutas frescas de temporada.',
      price: 22.00,
      imageUrl: 'assets/images/24-postres-gourmet.webp',
      category: 'Tartas'
    },
    {
      id: 4,
      name: 'Cheesecake de Fresa',
      description: 'Clásico cheesecake estilo neoyorquino sobre una base de galleta, cubierto con una generosa capa de mermelada de fresa casera.',
      price: 24.00,
      imageUrl: 'assets/images/postre6.jpg',
      category: 'Tartas'
    },
    {
      id: 5,
      name: 'Pastel Red Velvet',
      description: 'Un bizcocho rojo aterciopelado con un toque de cacao, relleno y cubierto con un suave frosting de queso crema.',
      price: 26.00,
      imageUrl: 'assets/images/postre7.jpeg',
      category: 'Pasteles'
    },
    {
      id: 6,
      name: 'Croissants de Mantequilla (Pack de 4)',
      description: 'Croissants hojaldrados y dorados, hechos con mantequilla de alta calidad. Perfectos para el desayuno o la merienda.',
      price: 8.50,
      imageUrl: 'assets/images/postre.jpg',
      category: 'Otros'
    }
  ];

  constructor() { }

  getProducts(): Product[] {
    return this.products;
  }

  getProductById(id: number): Product | undefined {
    return this.products.find(p => p.id === id);
  }
}