import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Menu } from './menu/menu';
import { About } from './about/about';

export const routes: Routes = [
    { path: '', 
     component: Home 
    },
  { path: 'menu', 
    component: Menu 
},
  { path: 'about', 
    component: About 
},
  { path: '**', 
    redirectTo: '' }
];
