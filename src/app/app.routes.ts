import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { DetalhesProduto } from './pages/detalhes-produto/detalhes-produto';
import { Checkout } from './pages/checkout/checkout';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'produto/:id', component: DetalhesProduto },
    { path: 'checkout', component: Checkout }
    
];
