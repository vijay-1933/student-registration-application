import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {  IonContent, IonItem,IonButton,IonCard,IonInput } from '@ionic/angular/standalone';
import { Auth } from 'src/app/services/auth';
import { Router } from '@angular/router';
@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [IonContent,  IonButton,IonItem, IonCard, IonInput, CommonModule, FormsModule]
})
export class LoginPage implements OnInit {
  form={
    username:'',
    password:''
  };

  errMsg:string='';


  constructor(private auth:Auth,private router:Router) {

   }

  ngOnInit() {
  }
  login(){
    if((!this.form.username)||(!this.form.password)){
      this.errMsg= "enter username and password"
    return;
    }
    this.auth.login(this.form).subscribe({
      next:(res:any)=>{
          this.auth.saveToken(res.access);
          alert("login is successfull");
          this.router.navigate(['/dashboard',{replaceUrl:true}]);
        },
        error:(err)=>{
          this.errMsg = 'Invalid username or password';
          console.log("login fail", err.error);
        }
    })
  }
  goToSignup(){
    this.router.navigate(['/signup']);
  }
  
}
