import { Component } from "@angular/core";
import { Cabecalho } from "./components/cabecalho/cabecalho";
import { Rodape } from "./components/rodape/rodape";
import { RouterOutlet } from "@angular/router";

@Component({
  selector: 'app-root',
  imports: [Cabecalho, Rodape, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}