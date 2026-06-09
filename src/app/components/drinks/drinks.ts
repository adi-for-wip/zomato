import { Component } from '@angular/core';

@Component({
  selector: 'app-drinks',
  standalone: false,
  templateUrl: './drinks.html',
  styleUrl: './drinks.css',
})
export class Drinks {
  
items = [
    {
      name: 'Cold Coffee',
      price: 120,
      desc: 'Chilled coffee delight',
      image: 'https://picsum.photos/300/200?coffee'
    },
    {
      name: 'Mojito',
      price: 150,
      desc: 'Refreshing mint drink',
      image: 'https://picsum.photos/300/200?drink'
    }
  ];

}
