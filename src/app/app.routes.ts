import { Routes } from '@angular/router';
import { PokemonListComponent } from './features/pokemon/pages/pokemon-list/pokemon-list.component';
import { PokemonDetailsComponent } from './features/pokemon/pages/pokemon-details/pokemon-details.component';

export const routes: Routes = [
    {
        path: 'pokemons',
        component: PokemonListComponent
    },
    {
        path: 'pokemon/:id',
        component: PokemonDetailsComponent
    },
    {
        path: '',
        redirectTo: 'pokemons',
        pathMatch: 'full'
    }
];
