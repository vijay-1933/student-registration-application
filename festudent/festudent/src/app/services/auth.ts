import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
@Injectable({
  providedIn: 'root',
})
export class Auth {
  
  constructor(private http:HttpClient){}
  Base=environment.baseurl;
  register(data:any){
    return this.http.post(this.Base + environment.signupurl,data);
  }
  login(data:any){
    return this.http.post(this.Base + environment.signinurl,data)
  }
  saveToken(tokens:string){
    localStorage.setItem("token",tokens);
  }
  getToken(){
    return localStorage.getItem('token');
  }
  logout(){
    localStorage.removeItem("token");
  }
  
}
