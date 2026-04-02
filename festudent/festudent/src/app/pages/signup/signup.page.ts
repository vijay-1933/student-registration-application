import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonButton, IonItem, IonCard, IonInput,  } from '@ionic/angular/standalone';
import { Auth } from 'src/app/services/auth';
import { Router } from '@angular/router';
@Component({
  selector: 'app-signup',
  templateUrl: './signup.page.html',
  styleUrls: ['./signup.page.scss'],
  standalone: true,
  imports: [IonContent,  IonButton,IonItem,IonCard,IonInput, CommonModule, FormsModule]
})
export class SignupPage implements OnInit {
  form={
    first_name:'',
    last_name:'',
    username:'',
    password:'',
    contact:'',
    course:'',
    address:''
  };

  constructor(private auth:Auth,private router:Router) {

   }

  ngOnInit() {
  }



  signup(){ 
    console.log("payload data:",this.form);
    this.auth.register(this.form).subscribe(
      {
        next:()=>{
          alert("signup is successfull");
          this.router.navigate(['/login']);
        },
        
        error:(err)=>{
          console.log("signup fail", err.error);
          

        }
      }
    )

  }
   goToLogin(){
    this.router.navigate(['/login']);
  }

}