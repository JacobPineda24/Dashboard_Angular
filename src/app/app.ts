import { Component } from '@angular/core';
import { Header } from './components/header/header';
import { Hero } from './components/hero/hero';
import { Footer } from './components/footer/footer';
import { CardProducto } from './components/card-producto/card-producto';
import { Producto } from './models/producto.model';
import { NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Header, Hero, Footer, CardProducto, NgFor, NgIf],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {

  productos: Producto[] = [
    { id: 1, nombre: 'Leche Entera 1L', descripcion: 'Pack 6 unidades', precio: 20.50, enOferta: false },
    { id: 2, nombre: 'Yogurt Natural 500g', descripcion: 'Sin azúcar', precio: 15.00, enOferta: true },
    { id: 3, nombre: 'Queso Fresco 250g', descripcion: 'Hecho local', precio: 35.00, enOferta: false },
    { id: 4, nombre: 'Mantequilla 200g', descripcion: 'Salada', precio: 30.00, enOferta: true }
  ];

}
