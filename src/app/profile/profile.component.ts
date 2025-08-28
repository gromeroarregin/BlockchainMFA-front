import { Component, OnDestroy, OnInit } from '@angular/core';
import { KeyService } from '../key.service';
import { ExpressService } from '../express.service';
import { HttpParams } from '@angular/common/http';
import { Subscription, interval } from 'rxjs';
import { environment as env } from '../../environments/environment';

@Component({
  selector: 'app-profile',
  standalone: false,
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})

export class ProfileComponent implements OnInit, OnDestroy{

  verifServer = env.verif_URL;
  logged: any;
  user: any = null;
  verif_URL: any;
  currentAlias = '';
  private subscription: Subscription;
  loginSent = false;
  disableButtonVerif = false;

  constructor(public keycloakService: KeyService, private express: ExpressService){
    this.subscription = new Subscription;
  }

  ngOnInit() {
    //Inicializar para evitar nulls en el browser
    let initial: {username: string, firstName: string, email: string} = {
      username: 'loading',
      firstName: 'loading',
      email: 'loading',
    };
    this.user = initial;
    //Obtener datos desde Keycloak
    this.readLogged().then(data2 => {
      this.logged = data2;
      if (this.subscription){
        this.subscription.unsubscribe();
      } 
    })
	  this.readProfile().then(data => {this.user = data; this.currentAlias = this.keycloakService.generateAlias(); this.buildURL(this.currentAlias);});
  }

  ngOnDestroy(): void {
    if (this.subscription){
        this.subscription.unsubscribe();
      }
  }
  
  async readProfile(){
	  return this.keycloakService.getProfile();
  }
  
  async readLogged(){
	  return this.keycloakService.auth();
  }

  buildURL(alias:any){
    let params = new HttpParams();
    params = params.set('alias', alias);
    this.verif_URL = this.verifServer + "?" + params;
  }
  
  readUser(param:any){
    if (this.user == null){
      return '';
	  }
	  else{
		  return this.user[param]; 
	  }
  }


  verify(){                                  //Usar getLogin() para verificar colisiones de alias
    this.disableButtonVerif = true;
    if (this.logged){
      this.createLogin();
      window.open(this.verif_URL, "_blank");
      //Configurar intervalo de GET
      const time = interval(5000);
      this.subscription = time.subscribe(() => {
        this.checkStatus();
      })
    }
    else{
      if (this.subscription){
        this.subscription.unsubscribe();
      }
    }
  }

  //Express functions

  createLogin(){
    if (this.logged){
      this.express.postLogin(this.currentAlias, this.readUser("username"));
      this.loginSent = true;
    }
    else{
      console.log("Error POST, No hay un usuario logueado");
    }
  }

  getLogin(){
    if (this.logged){
      this.express.getStatus(this.currentAlias);
    }
    else{
      console.log("Error GET, no hay usuario logueado");
    }
  }

  checkStatus(){
    if (this.logged){
      if (this.loginSent){
        console.log("Revisando Estado en: " + this.currentAlias);
        this.getLogin();
      }
    }
    else{
      this.subscription.unsubscribe();
    }
  }


}
