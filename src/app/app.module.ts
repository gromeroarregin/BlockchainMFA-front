import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { RouterModule } from '@angular/router';
import { AppComponent } from './app.component';

import { provideKeycloak } from 'keycloak-angular';

import { TopBarComponent } from './top-bar/top-bar.component';
import { ProfileComponent } from './profile/profile.component';


@NgModule({
  declarations: [
    AppComponent,
    TopBarComponent,
    ProfileComponent,
  ],
  imports: [
    BrowserModule,
    RouterModule.forRoot([
      { path: '', component: ProfileComponent},
    ])
  ],
  providers: [
    provideKeycloak({
      config: {
        url: 'https://one-keycloak-main.onrender.com',
        realm: 'Guille',
        clientId: 'BlockchainMFA-front'
      },
      initOptions: {
        checkLoginIframe: true,
		    onLoad: "check-sso",
      }
    }),
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
