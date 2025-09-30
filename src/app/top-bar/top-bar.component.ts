import { Component, OnInit } from '@angular/core';
import { KeyService } from '../key.service';
import { ExpressService } from '../express.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-top-bar',
  templateUrl: './top-bar.component.html',
  styleUrls: ['./top-bar.component.css'],
  standalone: false
})
export class TopBarComponent implements OnInit{

  logged: any;

  constructor(
    public keycloakService: KeyService,
    private express: ExpressService,
    private router: Router,
  ){}
  
  ngOnInit() {
	  this.readLogged().then(data2 => {
      this.logged = data2;
      if (!this.logged)
        this.router.navigate(['/']);
    })
  }

  login() {
    this.keycloakService.login();
  }

  logout() {
    this.keycloakService.logout();
    this.deleteLogin();
  }
  
  async readLogged(){
	  return this.keycloakService.auth();
  }

  deleteLogin(){
    if (this.logged){
      this.express.deleteLogin(this.keycloakService.getAlias()).then((res) => {
        if (res)
          console.log("Login Attempt deleted");
        else
          console.log("Error Deleting Attempt");
      });
    }
    else{
      console.log("Error DELETE, no hay usuario logueado");
    }
  }
}