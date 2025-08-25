import { Component, OnInit, inject } from '@angular/core';
import { KeyService } from '../key.service';
import { HttpParams } from '@angular/common/http';

@Component({
  selector: 'app-profile',
  standalone: false,
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})

export class ProfileComponent implements OnInit{

  verifServer = 'http://localhost:4201/?';
  logged: any;
  user: any = null;
  verif_URL: any;

  constructor(
    public keycloakService: KeyService
  ){}

  ngOnInit() {
    let initial: {username: string, firstName: string, email: string} = {
      username: 'loading',
      firstName: 'loading',
      email: 'loading',
    };
    this.user = initial;
	  this.readProfile().then(data => {this.user = data; this.buildURL(this.readUser('username'));});
	  this.readLogged().then(data2 => {this.logged = data2;})
  }
  
  async readProfile(){
	  return this.keycloakService.getProfile();
  }
  
  async readLogged(){
	  return this.keycloakService.auth();
  }

  buildURL(username:any){
    let params = new HttpParams();
    params = params.set('user', username);
    this.verif_URL = this.verifServer + params;
  }
  
  readUser(param:any){
    if (this.user == null){
      return '';
	  }
	  else{
		  return this.user[param]; 
	  }
  }

  generateAlias(){
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    const len = characters.length;
    for (let i = 0; i < 20; i++){
      result += characters.charAt(Math.floor(Math.random() * len));
    }
    return result;
  }


}
