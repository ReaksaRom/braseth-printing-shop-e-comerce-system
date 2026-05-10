import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';

// PrimeNG
import { ToastModule } from 'primeng/toast';
import { CardModule } from 'primeng/card';
import { DividerModule } from 'primeng/divider';
import { ButtonModule } from 'primeng/button';

// Your app
import { ProductPayload, ProductForm } from '../product-form/product-form';
import { ProductService } from '@/app/pages/service/product.service';

@Component({
  selector: 'app-product-create',
  standalone: true,
  imports: [
    ToastModule,
    CardModule,
    DividerModule,
    ButtonModule,
    ProductForm,
    ProductForm
],
  providers: [MessageService,ProductService],
  template: `
    <p-toast position="top-right"></p-toast>

    <div class="p-4">
      <p-card>
        <ng-template pTemplate="title">
          Create Product
        </ng-template>

        <ng-template pTemplate="subtitle">
          Add a new product to your ecommerce system
        </ng-template>

        <p-divider></p-divider>

        <app-product-form (create)="onCreate($event)" />

      </p-card>
    </div>
  `
})
export class ProductCreate {
  private productService = inject(ProductService);
  private router = inject(Router);
  private toast = inject(MessageService);

  onCreate(payload: ProductPayload): void {
    this.productService.create(payload).subscribe({
      next: created => {
        this.toast.add({
          severity: 'success',
          summary: 'Success',
          detail: 'Product created successfully',
          life: 3000
        });

        this.router.navigate(['/products', created.id]);
      },
      error: err => {
        console.error('Create failed', err);

        this.toast.add({
          severity: 'error',
          summary: 'Error',
          detail: err?.error?.message ?? 'Failed to create product',
          life: 4000
        });
      }
    });
  }
}