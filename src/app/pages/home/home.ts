import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { DESTINATIONS } from '../../data/destinations.data';

// Tikjda, Paris, Barcelona, Como, Helsinki, Milan, Monaco, Rovaniemi, Venice
const HOME_IDS = [1, 2, 4, 7, 8, 11, 12, 18, 22];

@Component({
  selector: 'app-home',
  imports: [RouterLink, MatButtonModule, MatCardModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  featured = DESTINATIONS.filter(d => HOME_IDS.includes(d.id));
}