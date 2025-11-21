import { Component, inject, Input } from '@angular/core';
import { Pokemon } from '../../models/pokemon.model';
import { PokemonService } from '../../services/pokemon.service';

@Component({
  selector: 'app-pokemon-card',
  imports: [],
  templateUrl: './pokemon-card.component.html',
  styleUrl: './pokemon-card.component.scss'
})
export class PokemonCardComponent {
  public pokemonService = inject(PokemonService);
  @Input() pokemon: Pokemon | null = null;

  get imageUrl(): string {
    return this.pokemonService.getPokemonImage(this.pokemon!);
  }

  /**
 * Récupère le numéro formaté (avec zéros)
 */
  get pokemonNumber(): string {
    return `#${this.pokemon?.id.toString().padStart(3, '0')}`;
  }

  /**
   * Récupère le type principal
   */
  get primaryType(): string {
    return this.pokemon?.types[0]?.type.name || 'unknown';
  }

  /**
   * Gère le clic sur la carte
   */
  onCardClick(): void {

  }
}
