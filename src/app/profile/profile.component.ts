import { Component, OnInit, inject } from '@angular/core';
import { User } from '../models/user.model';
import { KeycloakService } from '../keycloak.service';

@Component({
  selector: 'app-profile',
  standalone: false,
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})

export class ProfileComponent implements OnInit{

  user: User | any;

  constructor(
    public keyService: KeycloakService
  ){}

  async ngOnInit() {

    this.user = await this.keyService.getProfile();
  }


}
