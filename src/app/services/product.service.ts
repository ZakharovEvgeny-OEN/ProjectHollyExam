import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private apiUrl = 'https://fakerapi.it/api/v2/products?_quantity=20'; // запросим 20 продуктов

  constructor(private http: HttpClient) {}

  // Получить весь список продуктов
  getProducts(): Observable<any> {
    return this.http.get<any>(this.apiUrl);
  }

  // Получить один продукт по id
  getProductById(id: number): Observable<any> {
    return this.getProducts().pipe(
      map(res => res.data.find((p: any) => p.id === id))
    );
  }
}