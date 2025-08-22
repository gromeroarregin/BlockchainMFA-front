import { Injectable, inject, effect } from '@angular/core';
import { KEYCLOAK_EVENT_SIGNAL, KeycloakEventType, ReadyArgs, typeEventArgs } from 'keycloak-angular';
import Keycloak from 'keycloak-js';
import { User } from './models/user.model';

@Injectable({
  providedIn: 'root'
})
export class KeycloakService {

  public readonly keycloak: any;
  authenticated = false;
  keycloakStatus: string | undefined;
  private readonly keycloakSignal = inject(KEYCLOAK_EVENT_SIGNAL);

  user: User | undefined;

  constructor() {
    this.keycloak = inject(Keycloak);

    effect(() => {
      const keycloakEvent = this.keycloakSignal();

      this.keycloakStatus = keycloakEvent.type;

      if (keycloakEvent.type === KeycloakEventType.Ready) {
        this.authenticated = typeEventArgs<ReadyArgs>(keycloakEvent.args);
      }

      if (keycloakEvent.type === KeycloakEventType.AuthLogout) {
        this.authenticated = false;
      }
    });
  }

  async getProfile() {
    if (true){
      const profile = await this.keycloak.loadUserProfile();
      this.user = {
        name: `${profile?.firstName} ${profile.lastName}`,
        email: profile?.email,
        username: profile?.username
      };
      console.log("after");
      console.log(this.user);
    }

  }

  auth() {
    return this.authenticated;
  }

  login() {
    this.keycloak.login();
  }

  logout() {
    this.keycloak.logout();
  }

} 
