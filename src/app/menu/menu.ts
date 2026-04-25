import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
interface MenuItem {
  name: string;
  description: string;
  price: string;
  tag?: string;
}
 
interface MenuSection {
  category: string;
  items: MenuItem[];
}

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './menu.html',
  styleUrl: './menu.scss',
})
export class Menu {
  menuData: MenuSection[] = [
    {
      category: 'Espresso',
      items: [
        { name: 'Espresso', description: 'Pure, concentrated, bold.', price: '3.50₾' },
        { name: 'Americano', description: 'Espresso with hot water — long and smooth.', price: '4.00₾' },
        { name: 'Cortado', description: 'Equal parts espresso and warm steamed milk.', price: '4.50₾' },
        { name: 'Flat White', description: 'Velvety microfoam on a double ristretto.', price: '5.50₾', tag: 'Popular' },
      ]
    },
    {
      category: 'Milk Drinks',
      items: [
        { name: 'Cappuccino', description: 'Classic thirds — espresso, milk, foam.', price: '5.00₾' },
        { name: 'Latte', description: 'Silky and smooth with seasonal latte art.', price: '5.50₾' },
        { name: 'Oat Latte', description: 'House blend espresso with creamy oat milk.', price: '6.00₾', tag: 'Vegan' },
        { name: 'Honey Latte', description: 'Warm latte with wildflower honey and cinnamon.', price: '6.50₾', tag: 'Signature' },
      ]
    },
    {
      category: 'Cold Drinks',
      items: [
        { name: 'Cold Brew', description: 'Steeped 18 hours. Silky, low-acid, strong.', price: '6.00₾', tag: 'Popular' },
        { name: 'Iced Latte', description: 'Double shot over ice with fresh whole milk.', price: '5.50₾' },
        { name: 'Tonic Espresso', description: 'Sparkling tonic with a bright espresso pour.', price: '6.50₾', tag: 'Signature' },
        { name: 'Cold Matcha', description: 'Ceremonial grade matcha with oat milk, iced.', price: '7.00₾' },
      ]
    }
  ];
}
