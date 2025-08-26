import { Component, OnInit, inject } from '@angular/core';
import { KeyService } from '../key.service';
import { ExpressService } from '../express.service';
import { HttpParams } from '@angular/common/http';

@Component({
  selector: 'app-profile',
  standalone: false,
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})

export class ProfileComponent implements OnInit{

  verifServer = 'http://localhost:4201/';
  logged: any;
  user: any = null;
  verif_URL: any;
  currentAlias = '';

  constructor(
    public keycloakService: KeyService,
    private express: ExpressService
  ){}

  ngOnInit() {
    let initial: {username: string, firstName: string, email: string} = {
      username: 'loading',
      firstName: 'loading',
      email: 'loading',
    };
    this.user = initial;
    this.readLogged().then(data2 => {this.logged = data2;})
	  this.readProfile().then(data => {this.user = data; this.currentAlias = this.generateAlias(); this.buildURL(this.currentAlias);});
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

  private generateAlias(){
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    const len = characters.length;
    for (let i = 0; i < 20; i++){
      result += characters.charAt(Math.floor(Math.random() * len));
    }
    return result;
  }

  verify(){
    if (this.logged){
      this.createLogin();
      window.open(this.verif_URL, "_blank");
    }
  }

  //Express functions

  createLogin(){
    if (this.logged){
      this.express.postLogin(this.currentAlias, this.readUser("username"));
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

  deleteLogin(){
    if (this.logged){
      this.express.deleteLogin(this.currentAlias);
    }
    else{
      console.log("Error DELETE, no hay usuario logueado");
    }
  }


}
