import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

import { provideKeycloak } from 'keycloak-angular';

import { TopBarComponent } from './top-bar/top-bar.component';


@NgModule({
  declarations: [
    AppComponent,
    TopBarComponent
  ],
  imports: [
    BrowserModule
  ],
  providers: [
    provideKeycloak({
      config: {
        url: 'https://one-keycloak-main.onrender.com',
        realm: 'Guille',
        clientId: 'BlockchainMFA-front'
      },
      initOptions: {
        checkLoginIframe: false,
      }
    }),
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
