import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root',

  
})
export class Api {
  private Base=environment.baseurl;
  constructor(private http:HttpClient){}
  headers(){
    return{
      headers: new HttpHeaders({
        Authorization: 'Bearer '+ localStorage.getItem('token') 
      })
    }
  }
  getprofile() {
  return this.http.get(
    this.Base + environment.profileurl,
    this.headers()
  );
}
uploaddocuments(file:File,title:string){
  const formData= new FormData();
  formData.append('title',title);
  formData.append('file',file);

  return this.http.post(this.Base + environment.documenturl,
    formData,
    {
      headers:{
        Authorization: 'Bearer ' + localStorage.getItem('token'),
      }
    })

}
getdocuments() {
  return this.http.get(
    this.Base + environment.documenturl,
    this.headers()
  );
}
updateprofile(id: number, data: any) {
  return this.http.put(
    this.Base + environment.profileurl + id + '/',
    data,
    this.headers()
  );
}
changePassword(data: any) {
  return this.http.post(
    this.Base + '/auth/users/set_password/',
    data,
    this.headers()
  );
}

}
