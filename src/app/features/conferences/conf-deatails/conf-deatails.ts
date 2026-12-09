
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { ConfServices } from '../../../services/conf-services';
import { Conference } from '../../../models/conference';
import { Component, inject, input, signal, OnInit } from '@angular/core';

@Component({
  selector: 'app-conf-deatails',
  imports: [CommonModule],
  templateUrl: './conf-deatails.html',
  styleUrl: './conf-deatails.css',
})
export class ConfDeatails implements OnInit {
  //id!: number;
  //id = input.required<string>(transform:numberattribut);
  condD = signal<Conference | undefined>(undefined);
  activeroute = inject(ActivatedRoute);
  confService = inject(ConfServices);


  actv!: number;

  //service pret defini par angular pour manupuler la route active
  //inject service in constructor
  //constructor(private acvroute: ActivatedRoute) {
  //console.log(acvroute)
  //his.id = acvroute.snapshot.params['param']
  //console.log(this.id)
  //}


  ngOnInit(): void {
    console.log(this.actv);

    this.condD.set(this.confService.getbyid(this.actv));

    console.log(this.condD());
  }

  constructor(private acvRoute: ActivatedRoute) //activated route un servic predefenie par angular pour recuperer les parametres
  {
    console.log(acvRoute);

    this.actv = Number(this.acvRoute.snapshot.params['id']);

    console.log(this.actv);

  }
}
