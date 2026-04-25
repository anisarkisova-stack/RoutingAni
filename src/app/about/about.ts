import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {
  values = [
    {
      icon: '🌍',
      title: 'Sourced with Care',
      text: 'We work directly with farms in Ethiopia, Colombia, and Georgia — cutting out the middleman and building real relationships.'
    },
    {
      icon: '⚗️',
      title: 'Craft Roasting',
      text: 'Small batches, dialed in fresh every week. We believe freshness is the single most important factor in a great cup.'
    },
    {
      icon: '🤝',
      title: 'Community First',
      text: 'A space where strangers become regulars and regulars become friends. Coffee is just the excuse.'
    }
  ];
 
  stats = [
    { number: '6', label: 'Years open' },
    { number: '12', label: 'Origin farms' },
    { number: '40+', label: 'Regulars daily' },
  ];
}
