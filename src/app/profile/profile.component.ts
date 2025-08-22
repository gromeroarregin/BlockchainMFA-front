import { Component, OnInit, inject } from '@angular/core';
import { User } from '../models/user.model';
import Keycloak from 'keycloak-js';

@Component({
  selector: 'app-profile',
  standalone: false,
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})

export class ProfileComponent implements OnInit{
  public readonly keycloak = inject(Keycloak);

  user: User | undefined;

  async ngOnInit() {
    //console.log("before");
    //console.log(this.user);
    //if (this.keycloak?.authenticated){
      const profile = await this.keycloak.loadUserProfile();
      this.user = {
        name: `${profile?.firstName} ${profile.lastName}`,
        email: profile?.email,
        username: profile?.username
      };
      console.log("after");
      console.log(this.user);
    //}
    //else{
    //  console.log("No entra al If")
    //}
  }

}
