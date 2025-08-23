import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { RouterModule } from '@angular/router';
import { AppComponent } from './app.component';

import { provideKeycloak, 
         createInterceptorCondition, 
         withAutoRefreshToken,
         IncludeBearerTokenCondition,
         AutoRefreshTokenService,
         UserActivityService,
         INCLUDE_BEARER_TOKEN_INTERCEPTOR_CONFIG, 
 } from 'keycloak-angular';

import { TopBarComponent } from './top-bar/top-bar.component';
import { ProfileComponent } from './profile/profile.component';

const localhostCondition = createInterceptorCondition<IncludeBearerTokenCondition>({
  urlPattern: /^(http:\/\/localhost:4200)(\/.*)?$/i
});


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
        silentCheckSsoRedirectUri: window.location.origin + '/silent-check-sso.html',
		    onLoad: "check-sso",
        redirectUri: window.location.origin + '/',
      },
      features: [
        withAutoRefreshToken({
          onInactivityTimeout: 'logout',
          sessionTimeout: 1000
        })
      ],
      providers: [
        AutoRefreshTokenService,
        UserActivityService,
        {
          provide: INCLUDE_BEARER_TOKEN_INTERCEPTOR_CONFIG,
          useValue: [localhostCondition]
        }
      ]
    }),
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
