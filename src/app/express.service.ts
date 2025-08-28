import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment as env } from '../environments/environment';

@Injectable({
  providedIn: 'root'
})


export class ExpressService {
  SERVER = env.express_SERVER;
  LOGIN_ENDPOINT = env.express_LOGIN_ENDPOINT;
  KEY_ENDPOINT = env.express_KEY_ENDPOINT;

  login = {
    alias: '',
    main: '',
  };

  headers: any;

  constructor(private http: HttpClient) { 
    this.headers = new HttpHeaders({
      'Content-Type': 'application/json'    //NO USAR JSON.stringify()!!!!!
    });
  }

  postLogin(loginAlias:string, publicKey:string): boolean{
    let result = false;
    this.login.alias = loginAlias;
    this.login.main = publicKey;
    this.http.post<any>(this.SERVER + this.LOGIN_ENDPOINT, this.login, this.headers)
      .subscribe(res => {
        console.log('POST enviado' , res);
        return true;
      },
      error => {
        console.log('Error en POST', error);
        return false;
      });
    return false;
  }

  getStatus(alias:string){
    this.http.get<any>(this.SERVER + this.LOGIN_ENDPOINT + "/" + alias, this.headers)
      .subscribe(res => {
        console.log("GET login enviado ", res);
      },
      error => {
        console.log("Error en GET login ", error);
      });
  }

  deleteLogin(alias:string){
    this.http.delete<any>(this.SERVER + this.LOGIN_ENDPOINT + "/" + alias, this.headers)
      .subscribe(res => {
        console.log("DELETE Correcto", res);
      },
      error => {
        console.log("Error en DELETE", error);
      });
  }
}
