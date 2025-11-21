import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment.development';
import { Pokemon } from '../models/pokemon.model';
import { forkJoin, Observable, switchMap } from 'rxjs';
import { PokemonListResponse } from '../models/pokemon-response.model';

@Injectable({
  providedIn: 'root'
})
export class PokemonService {
  private http = inject(HttpClient);

  private readonly apiUrl: string = environment.apiUrl;
  private readonly pokemonLimit: number = environment.pokemonLimit;
  private readonly defaultOffset: number = environment.defaultOffset;

  /**
   * Récupère la liste des Pokémon avec leurs détails
   * @param offset - Position de départ (pagination)
   * @returns Observable<Pokemon[]>
   */
  getPokemonList(offset: number = this.defaultOffset): Observable<Pokemon[]> {
    const params = new HttpParams()
      .set('limit', this.pokemonLimit.toString())
      .set('offset', offset.toString());

    return this.http.get<PokemonListResponse>(`${this.apiUrl}/pokemon`, { params })
      .pipe(
        switchMap(response => {
          // Pour chaque Pokémon dans la liste, récupérer ses détails
          const detailRequests = response.results.map(item =>
            this.getPokemonDetails(item.url)
          );

          // Attendre que toutes les requêtes soient terminées
          return forkJoin(detailRequests);
        })
      );
  }

  /**
   * Récupère les détails d'un Pokémon
   * @param url - URL du Pokémon
   * @returns Observable<Pokemon>
   */
  private getPokemonDetails(url: string): Observable<Pokemon> {
    return this.http.get<Pokemon>(url);
  }

  /**
 * Retourne l'URL de l'image officielle du Pokémon
 * @param pokemon - Pokémon
 * @returns URL de l'image
 */
  getPokemonImage(pokemon: Pokemon): string {
    return pokemon.sprites.other['official-artwork'].front_default
      || pokemon.sprites.front_default;
  }

    /**
   * Retourne la couleur selon le type
   * @param typeName - Nom du type
   * @returns Couleur hexadécimale
   */
  getTypeColor(typeName: string): string {
    const typeColors: { [key: string]: string } = {
      normal: '#A8A878',
      fire: '#F08030',
      water: '#6890F0',
      electric: '#F8D030',
      grass: '#78C850',
      ice: '#98D8D8',
      fighting: '#C03028',
      poison: '#A040A0',
      ground: '#E0C068',
      flying: '#A890F0',
      psychic: '#F85888',
      bug: '#A8B820',
      rock: '#B8A038',
      ghost: '#705898',
      dragon: '#7038F8',
      dark: '#705848',
      steel: '#B8B8D0',
      fairy: '#EE99AC'
    };

    return typeColors[typeName] || '#68A090';
  }
}
