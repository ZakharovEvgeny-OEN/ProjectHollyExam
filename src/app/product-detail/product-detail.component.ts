import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../services/product.service';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';


import { SearchFormComponent } from '../serch-form/serch-form.component';
import { CapitalizePipe } from '../title-case.pipe';
import { HighlightIdDirective } from '../highlight.directive';


@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, MatCardModule, HighlightIdDirective, CapitalizePipe, SearchFormComponent],
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.scss']
})
export class ProductDetailComponent implements OnInit {
  product: any;
  searchId!: number;

  constructor(private route: ActivatedRoute, private productService: ProductService) {}

  ngOnInit() {
    // Получаем продукт по ID из URL
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (!isNaN(id)) {
      this.loadProduct(id);
    }
  }

  loadProduct(id: number) {
    this.productService.getProducts().subscribe(res => {
      this.product = res.data.find((p: any) => p.id === id);
      this.searchId = id; // чтобы директива подсветила карточку
    });
  }

  onSearch(id: number) {
    this.loadProduct(id); // обновляем продукт при вводе ID в форме поиска
  }
}