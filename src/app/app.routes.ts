import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'list-pokemons',
    pathMatch: 'full',
  },
  {
    path: 'list-pokemons',
    loadComponent: () =>
      import('./pages/list-pokemons/list-pokemons.page').then(
        m => m.ListPokemonsPage
      ),
  },
  {
    path: 'pokemon-detail/:name',
    loadComponent: () =>
      import('./pages/detail-pokemon/detail-pokemon.page').then(
        m => m.DetailPokemonPage
      ),
  },
];