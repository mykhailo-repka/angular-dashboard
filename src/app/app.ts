import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavigationMenu } from './navigation-menu/navigation-menu';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MainMenuComponent } from './main-menu/main-menu.component';

@Component({
  selector: 'app-root',
  imports: [MainMenuComponent, MatSlideToggleModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('angular-ui-kit');
}
