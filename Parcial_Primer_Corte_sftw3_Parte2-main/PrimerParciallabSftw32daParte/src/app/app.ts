import { Component, signal } from '@angular/core';
import { Header } from './header/header';
import { CommonModule } from '@angular/common';
import { FooterComponent } from './footer/footer';
import { RouterOutlet } from '@angular/router';


@Component({
  selector: 'app-root',
  imports: [Header, CommonModule, FooterComponent, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = 'PrimerParciallabSftw32daParte';
}
