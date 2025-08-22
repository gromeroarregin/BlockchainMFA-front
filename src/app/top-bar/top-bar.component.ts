import { Component } from '@angular/core';
import { KeycloakService } from '../keycloak.service';

@Component({
  selector: 'app-top-bar',
  templateUrl: './top-bar.component.html',
  styleUrls: ['./top-bar.component.css'],
  standalone: false
})
export class TopBarComponent{

  constructor(
    public keyService: KeycloakService
  ){}

  login() {
    this.keyService.login();
  }

  logout() {
    this.keyService.logout();
  }
  
}