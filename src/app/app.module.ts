import { APP_INITIALIZER, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';
import { AppComponent } from './app.component';
import { HttpClientModule } from '@angular/common/http';
import { environment as env } from '../environments/environment';

import { KeycloakService, KeycloakAngularModule } from 'keycloak-angular';

import { TopBarComponent } from './top-bar/top-bar.component';
import { ProfileComponent } from './profile/profile.component';
import { SuccessComponent } from './success/success.component';
import { ExpiredComponent } from './expired/expired.component';

//TODO: Create guards so users can't manually access authorized URLs

function initializeKeycloak(keycloak: KeycloakService) {
  return () =>
    keycloak.init({
      config: {
        url: env.key_URL,
        realm: env.key_realm,
        clientId: env.key_clientId
      },
      initOptions: {
        //onLoad: 'check-sso',
        //silentCheckSsoRedirectUri: window.location.origin + '../assets/silent-check-sso.html',
		checkLoginIframe: false
      }
    });
}


@NgModule({
  declarations: [
    AppComponent,
    TopBarComponent,
    ProfileComponent,
    SuccessComponent,
    ExpiredComponent,
  ],
  imports: [
    KeycloakAngularModule,
    HttpClientModule,
    BrowserModule,
    RouterModule.forRoot([
      { path: '', component: ProfileComponent},
      { path: 'success', component: SuccessComponent},
      { path: 'expired', component: ExpiredComponent},
    ])
  ],
  providers: [{
    provide: APP_INITIALIZER,
    useFactory: initializeKeycloak,
    multi: true,
    deps: [KeycloakService]
  }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
