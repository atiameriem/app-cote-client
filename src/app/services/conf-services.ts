import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Conference } from '../models/conference';

@Injectable({
  providedIn: 'root',
})
export class ConfServices {
  private http = inject(HttpClient);
  private url = 'http://localhost:3000/conferences';

  getlist() {
    return this.http.get<Conference[]>(this.url);//type de retour liste conderencde
  }
//method http get post put delete path get le put encrase les aiutre valeur et mettre les nouveau meme si les meme cest pourquoi vaut mieux utiliser patch
//
    getById(id: number) {
    //retour conferenceccce
    return this.http.get<Conference>(`${this.url}/${id}`);// ou this.http.get<Conference>(this.url+"/"id)`
  }
  addLike(conf: Conference) {
    return this.http.patch<Conference>(`${this.url}/${conf.id}`, {
      nbLikes: Number(conf.nbLikes) + 1,
    });

  }


  /*getByiD(id: number) {
    return this.confList().find(conf => conf.id == id);
  }*/
}
// retourne de hhtp son observable typr de retour
