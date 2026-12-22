import { Component } from '@angular/core';
import {RoomList} from './rooms/pages/room-list/room-list';
import {RouterOutlet} from '@angular/router';
import {Header} from './core/components/header/header';
import {Footer} from './core/components/footer/footer';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer],
  templateUrl: './app.html',
  standalone: true,
  styleUrl: './app.css'
})
export class App {

}
