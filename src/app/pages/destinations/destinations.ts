import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../../firebase';
import { Destination, DESTINATIONS } from '../../data/destinations.data';

@Component({
  selector: 'app-destinations',
  standalone: true,
  imports: [CommonModule, RouterLink, MatCardModule],
  templateUrl: './destinations.html',
  styleUrl: './destinations.css'
})
export class Destinations implements OnInit {
  destinations: Destination[] = DESTINATIONS;
  counts = signal<Record<number, number>>({});

  async ngOnInit() {
    try {
      const snapshot = await getDocs(collection(db, 'comments'));
      const result: Record<number, number> = {};

      snapshot.forEach(d => {
        const id = d.data()['destinationId'] as number;
        result[id] = (result[id] ?? 0) + 1;
      });

      this.counts.set(result);
    } catch (error) {
      console.error(error);
    }
  }
}