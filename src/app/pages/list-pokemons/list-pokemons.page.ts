import { Component, inject } from '@angular/core';
import { CommonModule, JsonPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonGrid,
  IonRow,
  IonCol,
  IonCard,
  IonCardContent,
  IonImg,
  IonText,
  LoadingController
} from '@ionic/angular/standalone';

import { PokemonApiService } from '../../services/pokemon-api.service';
import { IPokemon } from '../../interfaces/pokemon';

@Component({
  selector: 'app-list-pokemons',
  templateUrl: './list-pokemons.page.html',
  styleUrls: ['./list-pokemons.page.scss'],
  standalone: true,
  imports: [
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonGrid,
    IonRow,
    IonCol,
    IonCard,
    IonCardContent,
    IonImg,
    IonText,
    CommonModule,
    FormsModule,
    JsonPipe
  ]
})
export class ListPokemonsPage {

  private pokemonService: PokemonApiService = inject(PokemonApiService);
  private loadingController: LoadingController = inject(LoadingController);

  pokemons: IPokemon[] = [];

  constructor() { }

  ionViewWillEnter() {
    this.getMorePokemons();
  }

  async getMorePokemons() {

    const promisePokemons = this.pokemonService.getPokemons();

    if (promisePokemons) {

      const loading = await this.loadingController.create({
        message: 'Cargando...',
      });

      await loading.present();

      promisePokemons
        .then((pokemons: IPokemon[]) => {
          this.pokemons = this.pokemons.concat(pokemons);
        })
        .catch((error) => {
          console.log(error);
        })
        .finally(() => {
          loading.dismiss();
        });

    }

  }

}