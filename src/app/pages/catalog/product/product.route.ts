import { Routes } from '@angular/router';



export default [
    {path: 'products', loadComponent: () => import('./product-list/product-list').then(m => m.ProductList)},
    {path: 'products/new', loadComponent: () => import('./product-create/product-create').then(m => m.ProductCreate)},
    { path: '**', redirectTo: '/notfound' }
] as Routes;
