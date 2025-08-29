import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { provideRouter } from '@angular/router';
import { HomeComponent } from './app/home/home.component';
import { ProductsListComponent } from './app/products-list/products-list.component';
import { ProductDetailComponent } from './app/product-detail/product-detail.component';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { importProvidersFrom } from '@angular/core';
import { HttpClientModule } from '@angular/common/http'; 
bootstrapApplication(AppComponent, {
  providers: [
    provideRouter([
      { path: '', component: ProductsListComponent },
      { path: 'products', component: HomeComponent },
      { path: 'products/:id', component: ProductDetailComponent },
      { path: '**', redirectTo: '' }
    ]),
    provideNoopAnimations(),
    importProvidersFrom(HttpClientModule) 
  ]
})
.catch(err => console.error(err));