import { Component, signal } from '@angular/core';
import { DataTableComponent } from '../data-table/data-table.component';

@Component({
  selector: 'app-welcome',
  imports: [DataTableComponent],
  templateUrl: './welcome.html',
  styleUrl: './welcome.scss'
})
export class Welcome {
  protected readonly title = signal('angular-ui-kit');
}
