import { Component, inject, OnInit, signal } from '@angular/core';
import { Conference } from '../../../models/conference';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Card } from '../../../core/card/card';
import { Favorite } from '../../../core/favorite/favorite';
import { ConfServices } from '../../../services/conf-services';

@Component({
  selector: 'app-conference-list',
  imports: [CommonModule, FormsModule, Card, Favorite],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css',
})
export class ConferenceList  {
  confService = inject(ConfServices);

  searchItem = '';
  title = 'Liste des conferences';
  x = signal(1);
  favoriteListe = signal<Conference[]>([]);
  confList = signal<Conference[]>([]);
  constructor() {
    this.x.set(2);
    console.log(this.x());
    this.confService.getlist().subscribe(data => this.confList.set(data));
  }

  //ngOnInit() {
    //this.confService.getlist().subscribe(data => this.confList.set(data));
  //}

  addToFavorite(conf: Conference) {
    if (this.favoriteListe().some(f => f.id === conf.id)) {
      alert('la conference existe deja dans la liste');
      return;
    }
    this.favoriteListe.update(list => [...list, conf]);
  }

  likeConference(conf: Conference) {
    this.confService.addLike(conf).subscribe(updated => {
      this.confList.update(list =>
        list.map(c => (c.id === updated.id ? updated : c))
      );
    });
  }

  search() {
    return this.confList().filter(c =>
      c.titre.toLowerCase().includes(this.searchItem.toLowerCase())
    );
  }
}
