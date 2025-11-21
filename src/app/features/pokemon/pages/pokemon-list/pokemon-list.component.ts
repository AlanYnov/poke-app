import { Component, inject, OnInit } from '@angular/core';
import { Pokemon } from '../../models/pokemon.model';
import { PokemonService } from '../../services/pokemon.service';
import { firstValueFrom } from 'rxjs';
import { PokemonCardComponent } from "../../components/pokemon-card/pokemon-card.component";
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-pokemon-list',
  imports: [PokemonCardComponent, RouterLink],
  templateUrl: './pokemon-list.component.html',
  styleUrl: './pokemon-list.component.scss'
})
export class PokemonListComponent implements OnInit {
  private pokemonService = inject(PokemonService);

  public pokemons: Pokemon[] = [];
  public isLoading: boolean = false;
  public error: string | null = null;

  ngOnInit(): void {
    this.loadPokemons();
  }

  /**
 * Charge les Pokémon
 */
  async loadPokemons(): Promise<void> {
    this.isLoading = true;
    this.error = null;

    try {
      const pokemons = await firstValueFrom(this.pokemonService.getPokemonList());
      this.pokemons = pokemons;
    } catch (error) {
      this.error = 'Impossible de charger les Pokémon. Veuillez réessayer.';
      console.error('Error loading Pokémon:', error);
    } finally {
      this.isLoading = false;
    }
  }

}
