/**
 * Interface pour un Pokémon (vue liste)
 */
export interface PokemonListItem {
  name: string;
  url: string;
}

/**
 * Interface pour les détails d'un Pokémon
 */
export interface Pokemon {
  id: number;
  name: string;
  height: number;
  weight: number;
  types: PokemonType[];
  sprites: PokemonSprites;
  stats: PokemonStat[];
}

/**
 * Interface pour un type de Pokémon
 */
export interface PokemonType {
  slot: number;
  type: {
    name: string;
    url: string;
  };
}

/**
 * Interface pour les sprites (images)
 */
export interface PokemonSprites {
  front_default: string;
  other: {
    'official-artwork': {
      front_default: string;
    };
  };
}

/**
 * Interface pour une statistique
 */
export interface PokemonStat {
  base_stat: number;
  stat: {
    name: string;
  };
}