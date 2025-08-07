import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    redirectTo: '/home',
    pathMatch: 'full'
  },
  {
    path: 'home',
    loadChildren: () => import('./features/home/home.module').then(m => m.HomeModule)
  },
  {
    path: 'auth',
    loadChildren: () => import('./features/auth/auth.module').then(m => m.AuthModule)
  },
  {
    path: 'trading',
    loadChildren: () => import('./features/trading/trading.module').then(m => m.TradingModule)
  },
  {
    path: 'market',
    loadChildren: () => import('./features/market/market.module').then(m => m.MarketModule)
  },
  {
    path: 'portfolio',
    loadChildren: () => import('./features/portfolio/portfolio.module').then(m => m.PortfolioModule)
  },
  {
    path: 'education',
    loadChildren: () => import('./features/education/education.module').then(m => m.EducationModule)
  },
  {
    path: 'support',
    loadChildren: () => import('./features/support/support.module').then(m => m.SupportModule)
  },
  {
    path: 'funding',
    loadChildren: () => import('./features/funding/funding.module').then(m => m.FundingModule)
  },
  {
    path: '**',
    redirectTo: '/home'
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { } 