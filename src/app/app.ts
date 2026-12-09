<<<<<<< HEAD
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './core/header/header';
=======
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './core/header/header';
<<<<<<< HEAD
import { Footer } from './core/footer/footer';
import { Home } from './core/home/home';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header,Footer,Home],
=======
import { Home } from './core/home/home';
>>>>>>> 094a7c1efe3537cd8c4bdfb2dd8e2110cedf17e1
import { Footer } from './core/footer/footer';

@Component({
  selector: 'app-root',
<<<<<<< HEAD
  imports: [RouterOutlet, Header, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {

}
=======
  imports: [RouterOutlet,Header,Home,Footer],
>>>>>>> 5140373d66edc0bd46fae721b34e621f2cd96a8b
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
<<<<<<< HEAD
  protected readonly title = signal('AngularProject4dasi13');
=======
  protected readonly title = signal('projet');
>>>>>>> 5140373d66edc0bd46fae721b34e621f2cd96a8b
}
>>>>>>> 094a7c1efe3537cd8c4bdfb2dd8e2110cedf17e1
