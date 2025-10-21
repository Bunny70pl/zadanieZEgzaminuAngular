import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ZdjeciaComponent } from "./zdjecia/zdjecia.component";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, ZdjeciaComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'zadanieZegz';
}
