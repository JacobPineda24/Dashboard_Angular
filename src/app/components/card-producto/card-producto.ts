import { Component, Input } from '@angular/core';
import { Producto } from '../../models/producto.model';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-card-producto',
  standalone: true,
  imports: [NgIf],
  templateUrl: './card-producto.html',
  styleUrls: ['./card-producto.css']
})
export class CardProducto {
  @Input() producto!: Producto;
}
