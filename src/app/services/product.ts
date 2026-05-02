import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { IProduct } from '../models/product';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Product {
  private http = inject(HttpClient); //injeta o recurso que faz as chamadas http

  private apiUrl = "https://fakestoreapi.com/products"; //endereço da api

  getProducts(): Observable<IProduct[]> { //busca produto e retorna um Observable, pois os dados api chegam de forma assíncrona
    return this.http.get<IProduct[]>(this.apiUrl);
  }

  getProductsById(id: number): Observable<IProduct> {
    return this.http.get<IProduct>(`${this.apiUrl}/${id}`);
  }
}
