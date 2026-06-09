import { Component } from '@angular/core';

@Component({
  selector: 'app-nonveg',
  standalone: false,
  templateUrl: './nonveg.html',
  styleUrl: './nonveg.css',
})
export class Nonveg {
  
items = [
    {
      name: 'Chicken Biryani',
      price: 250,
      desc: 'Hyderabadi style',
      image: 'https://picsum.photos/300/200?chicken'
    },
    {
      name: 'Grilled Chicken',
      price: 300,
      desc: 'Juicy grilled meat',
      image: 'https://picsum.photos/300/200?grill'
    }
  ];

}
