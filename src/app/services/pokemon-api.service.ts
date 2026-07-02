import { Injectable } from '@angular/core';
import { CapacitorHttp, HttpResponse } from '@capacitor/core';
import { IPokemon } from '../interfaces/pokemon';

@Injectable({
  providedIn: 'root'
})
export class PokemonApiService {

  private readonly URL_BASE = 'https://pokeapi.co/api/v2/pokemon';
  private nextUrl: string | null = `${this.URL_BASE}?limit=20&offset=0`;

  constructor() { }

  getPokemon(name: string) {
    return CapacitorHttp.get({
      url: `${this.URL_BASE}/${name}`,
      params: {}
    });
  }

  getPokemons() {
    if (this.nextUrl) {

      return CapacitorHttp.get({
        url: this.nextUrl,
        params: {}
      }).then(async (response: HttpResponse) => {

        const pokemons: IPokemon[] = [];

        if (response.data) {
          const result: [] = response.data.results;
          this.nextUrl = response.data.next;

          const promises: Promise<HttpResponse>[] = [];

          result.forEach((pokemon: any) => {
            const urlPokemon = pokemon.url;
            promises.push(
              CapacitorHttp.get({
                url: urlPokemon,
                params: {}
              })
            );
          });

          await Promise.all(promises).then((responses: any) => {
            const arrayResponses: [] = responses;

            arrayResponses.forEach((respPokemon: any) => {
              const pokemon = this.processPokemon(respPokemon.data);
              pokemons.push(pokemon);
            });
          });
        }

        return pokemons;
      });
    }

    return null;
  }

  private processPokemon(pokemonData: any) {
    const pokemon: IPokemon = {
      id: pokemonData.id,
      name: pokemonData.name,
      type1: pokemonData.types[0].type.name,
      type2: '',
      sprite: pokemonData.sprites.front_default,
      height: (pokemonData.height / 10).toString(),
      weight: (pokemonData.weight / 10).toString(),
      stats: pokemonData.stats.map((stat: any) => {
        return {
          base_stat: stat.base_stat,
          name: stat.stat.name
        };
      }),
      abilities: pokemonData.abilities
        .filter((ability: any) => !ability.is_hidden)
        .map((ability: any) => ability.ability.name),
      hiddenAbility: ''
    };

    if (pokemonData.types[1]) {
      pokemon.type2 = pokemonData.types[1].type.name;
    }

    const hiddenAbility = pokemonData.abilities
      .find((ability: any) => ability.is_hidden);

    if (hiddenAbility) {
      pokemon.hiddenAbility = hiddenAbility.ability.name;
    }

    return pokemon;
  }

}