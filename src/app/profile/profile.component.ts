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

  verifServer = 'http://localhost:4201/';
  logged: any;
  user: any;
  verif_URL: any;

  constructor(
    public keycloakService: KeyService
  ){}

  ngOnInit() {
	  this.readProfile().then(data => {this.user = data; this.buildURL(this.user.username);});
	  this.readLogged().then(data2 => {this.logged = data2; console.log(this.logged);})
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


}
