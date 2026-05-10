import { Routes } from '@angular/router';

export const SPREADSHEET_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./spreadsheet.page').then(m => m.SpreadsheetPage),
    title: 'Spreadsheet'
  }
];