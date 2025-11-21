// src/app/features/pokemon/models/pokemon-response.model.ts

import { PokemonListItem } from './pokemon.model';

/**
 * Interface pour la réponse de l'API (liste)
 */
export interface PokemonListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: PokemonListItem[];
}