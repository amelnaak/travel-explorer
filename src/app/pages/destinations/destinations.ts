
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
interface VisitorRemark {
  author: string;
  comment: string;
  date: string;
}

interface Destination {
  id: number;
  name: string;
  country: string;
  image: string;
  rating: number | null;
  personalNote: string;
  budget: 'Low' | 'Medium' | 'High' | null;
  remarks: VisitorRemark[];
}

@Component({
  selector: 'app-destinations',
  standalone: true,
  imports: [CommonModule, RouterLink ],
  templateUrl: './destinations.html',
  styleUrl: './destinations.css'
})
export class Destinations {

  destinations: Destination[] = [
    {  personalNote: '',id: 1, name: 'Tikjda', country: 'Algeria', image: '/images/tickejda.jfif', rating: null, budget: null, remarks: [] },
    {  personalNote: '',id: 2, name: 'Paris', country: 'France', image: '/images/paris.jpg', rating: null, budget: null, remarks: [] },
    {  personalNote: '',id: 3, name: 'Avignon', country: 'France', image: '/images/avignon.jpg', rating: null, budget: null, remarks: [] },
    {  personalNote: '',id: 4, name: 'Barcelona', country: 'Spain', image: '/images/barcelona.jpg', rating: null, budget: null, remarks: [] },
    { personalNote: '',id: 5, name: 'Cannes', country: 'France', image: '/images/cannes.jpg', rating: null, budget: null, remarks: [] },
    { personalNote: '', id: 6, name: 'Carcassonne', country: 'France', image: '/images/carcassonne.jpg', rating: null, budget: null, remarks: [] },
    {  personalNote: '',id: 7, name: 'Como', country: 'Italy', image: '/images/como.jpg', rating: null, budget: null, remarks: [] },
    { personalNote: '', id: 8, name: 'Helsinki', country: 'Finland', image: '/images/helsinki.jpg', rating: null, budget: null, remarks: [] },
    {  personalNote: '',id: 9, name: 'Marseille', country: 'France', image: '/images/marseille.jpg', rating: null, budget: null, remarks: [] },
    {  personalNote: '',id: 10, name: 'Menton', country: 'France', image: '/images/menton.jpg', rating: null, budget: null, remarks: [] },
    {  personalNote: '',id: 11, name: 'Milan', country: 'Italy', image: '/images/milan.jpg', rating: null, budget: null, remarks: [] },
    {  personalNote: '',id: 12, name: 'Monaco', country: 'Monaco', image: '/images/monaco.jpg', rating: null, budget: null, remarks: [] },
    {  personalNote: '',id: 13, name: 'Montpellier', country: 'France', image: '/images/montpellier.jpg', rating: null, budget: null, remarks: [] },
    {  personalNote: '',id: 14, name: 'Narbonne', country: 'France', image: '/images/narbonne.jpg', rating: null, budget: null, remarks: [] },
    {  personalNote: '',id: 15, name: 'Nice', country: 'France', image: '/images/nice.jpg', rating: null, budget: null, remarks: [] },
    {  personalNote: '',id: 16, name: 'Nîmes', country: 'France', image: '/images/Nimes.jpg', rating: null, budget: null, remarks: [] },
    { personalNote: '',id: 17, name: 'Ventimiglia', country: 'Italy', image: '/images/ventimiglia.jpg', rating: null, budget: null, remarks: [] },
    {  personalNote: '',id: 18, name: 'Rovaniemi', country: 'Finland', image: '/images/rovaniemi.jpg', rating: null, budget: null, remarks: [] },
    {  personalNote: '',id: 19, name: 'Sanary', country: 'France', image: '/images/sanary.jpg', rating: null, budget: null, remarks: [] },
    { personalNote: '',id: 20, name: 'Tallinn', country: 'Estonia', image: '/images/tallinn.jpg', rating: null, budget: null, remarks: [] },
    {  personalNote: '',id: 21, name: 'Växjö', country: 'Sweden', image: '/images/vaxjo.jpg', rating: null, budget: null, remarks: [] },
    {  personalNote: '',id: 22, name: 'Venice', country: 'Italy', image: '/images/venice.jpg', rating: null, budget: null, remarks: [] }
  ];

}
