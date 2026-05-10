import { Component } from '@angular/core';
import { CardModule } from 'primeng/card';
import { SheetTabsComponent } from './components/sheet-tab';

@Component({
  standalone: true,
  selector: 'app-spreadsheet-page',
  imports: [SheetTabsComponent, CardModule],
  template: `
    <div class="grid">
      <div class="col-12">
        <p-card header="Spreadsheet Workspace">
          <app-sheet-tabs></app-sheet-tabs>
        </p-card>
      </div>
    </div>
  `
})
export class SpreadsheetPage {}