import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders, HttpEventType } from '@angular/common/http';
import { environment as env } from '../environments/environment';

@Injectable({
  providedIn: 'root'
})


export class ExpressService {
  //Express Setup
  SERVER = env.express_SERVER;
  LOGIN_ENDPOINT = env.express_LOGIN_ENDPOINT;
  KEY_ENDPOINT = env.express_KEY_ENDPOINT;

  login = {
    alias: '',
    main: '',
  };

  //HTTP setup
  headers: any;
  httpOptions: any;

  constructor(private http: HttpClient) { 
    this.headers = new HttpHeaders({
      'Content-Type': 'application/json'    //NO USAR JSON.stringify()!!!!!
    });
    this.httpOptions = {
      headers: this.headers,
      observe: 'response'
    }
  }

  //Express Conections
  async postLogin(loginAlias:string, publicKey:string): Promise<number>{
    this.login.alias = loginAlias;
    this.login.main = publicKey;
    return new Promise((resolve) => {
      this.http.post<any>(this.SERVER + this.LOGIN_ENDPOINT, this.login, this.httpOptions)
        .subscribe(res => {
          let status = 0;
          console.log('POST enviado');
          if (res.type === HttpEventType.Response){
            if (res.status == 200){
              console.log(res.body['completed']);
            }
            status = res.status;
          }
          return status;
        },
        error => {
          console.error('Error en POST', error);
          return 0;
        });
      });
  }

  async getStatus(alias:string): Promise<string>{
    return new Promise((resolve) => {
      this.http.get<any>(this.SERVER + this.LOGIN_ENDPOINT + "/" + alias, this.httpOptions)
        .subscribe(res => {
          let login = '';
          console.log("GET login enviado ", res);
          if (res.type === HttpEventType.Response){
            login = res.body['login_status'];
          }
          return login;
        },
        error => {
          console.log("Error en GET login ", error);
          return '';
        });
      });
  }

  deleteLogin(alias:string): Promise<boolean>{
    return new Promise((resolve) => {
      this.http.delete<any>(this.SERVER + this.LOGIN_ENDPOINT + "/" + alias, this.httpOptions)
        .subscribe(res => {
          let done = false;
          console.log("DELETE Correcto", res);
          if (res.type === HttpEventType.Response){
            console.log(res.body['message'], res.body['data']);
            if (res.status == 200)
              done = true;
          }
          return done;
        },
        error => {
          console.log("Error en DELETE", error);
          return false;
        });
      });
  }



}
