import { Component, inject, OnInit } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';
import { Pokemon } from '../../models/pokemon.model';

@Component({
  selector: 'app-pokemon-details',
  imports: [],
  templateUrl: './pokemon-details.component.html',
  styleUrl: './pokemon-details.component.scss'
})
export class PokemonDetailsComponent implements OnInit {
  private route = inject(ActivatedRoute);

  id = toSignal(this.route.paramMap.pipe(
    map(params => params.get('id'))
  ));

  public pokemon: Pokemon | null = null;

  ngOnInit(): void {
    if(this.id()) {
      console.log('Pokémon ID:', this.id());
    }
  }
}
