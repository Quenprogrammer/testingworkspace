import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {LayoutComponent} from './Core/layout/layout.component';
import {HeaderComponent} from './Core/header/header.component';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, LayoutComponent, HeaderComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('jawahirulahbab');
}
