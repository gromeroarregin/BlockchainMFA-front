import { Component, OnDestroy, OnInit } from '@angular/core';
import { KeyService } from '../key.service';
import { ExpressService } from '../express.service';
import { HttpParams } from '@angular/common/http';
import { Subscription, interval } from 'rxjs';
import { environment as env } from '../../environments/environment';
import { Router } from '@angular/router';

@Component({
  selector: 'app-profile',
  standalone: false,
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})

export class ProfileComponent implements OnInit, OnDestroy{

  verifServer = env.express_SERVER;
  logged: any;
  user: any = null;
  verif_URL: any;
  currentAlias = '';
  private subscription: Subscription;
  loginSent = false;
  disableButtonVerif = false;
  attribAdress: any;

  constructor(public keycloakService: KeyService, private express: ExpressService, private router: Router){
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
    this.attribAdress = 'loading';
    //Obtener datos desde Keycloak
    this.readLogged().then(data2 => {
      this.logged = data2;
      if (this.subscription){
        this.subscription.unsubscribe();
      } 
    })
	  this.readProfile().then(data => {
      this.user = data; 
      this.currentAlias = this.keycloakService.generateAlias(); 
      this.buildURL(this.currentAlias);
      this.attribAdress = this.readAttribute('address');
    });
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
    this.verif_URL = env.verif_URL + "?" + params;
  }
  
  readUser(param:any){
    if (this.user == null){
      return '';
	  }
	  else{
		  return this.user[param]; 
	  }
  }

  readAttribute(param:any){
    if (this.user == null){
      return '';
	  }
	  else{
      try{
        let attrib = this.user.attributes;
        if (Object.keys(attrib).length != 0){
          return this.user.attributes[param][0]; 
        }
        else{
          return 'No address';
        }
      } catch (error){
        return 'Loading';
      }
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
      //this.express.postLogin(this.currentAlias, this.readUser("username")).then((res) => {       Utiliza username con minusculas
      this.express.postLogin(this.currentAlias, this.attribAdress).then((res) => {
        console.log('POST Response: ', res);
        if (res == 200){
          this.loginSent = true;
        }
      },
      error => {
        console.log("Error en postLogin", error);
      }
    )
    }
    else{
      console.log("Error POST, No hay un usuario logueado");
    }
  }

  getLogin(){
    if (this.logged){
      this.express.getStatus(this.currentAlias).then((res) => {
        switch (res){
          case 'WAIT':
            console.log('Waiting for MFA');
          break;

          case 'VERIFYING':
            console.log('Verification in process');
          break;

          case 'EXPIRED':{
            console.log('Attempt Expired');
            this.router.navigate(['/expired']);
          }
          break;

          case 'OK':{                               //Considerar Session Cookie
            console.log('Access Granted');
            this.router.navigate(['/success']);
          }
          break;
        }
      })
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
