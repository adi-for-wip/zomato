import { Component } from '@angular/core';

@Component({
  selector: 'app-veg',
  standalone: false,
  templateUrl: './veg.html',
  styleUrl: './veg.css',
})
export class Veg {
  
vegItems = [
    {
      name: 'Paneer Butter Masala',
      price: 250,
      desc: 'Rich creamy paneer curry',
      image: 'https://picsum.photos/300/200?paneer'
    },
    {
      name: 'Veg Biryani',
      price: 180,
      desc: 'Delicious spiced rice',
      image: 'https://picsum.photos/300/200?biryani'
    },
    {
      name: 'Masala Dosa',
      price: 120,
      desc: 'Crispy dosa with filling',
      image: 'https://picsum.photos/300/200?dosa'
    }
  ]; 

}
