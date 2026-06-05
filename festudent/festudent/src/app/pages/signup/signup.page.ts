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

  errMsg: string = '';

  constructor(private auth:Auth,private router:Router) {

   }

  ngOnInit() {
  }



  signup(){ 
    this.errMsg = '';
    console.log("payload data:",this.form);

    // Client-side validation to ensure all fields are filled
    if (!this.form.first_name || !this.form.last_name || !this.form.username || 
        !this.form.password || !this.form.contact || !this.form.course || !this.form.address) {
      this.errMsg = 'All fields are required. Please fill in all fields.';
      return;
    }

    this.auth.register(this.form).subscribe(
      {
        next:()=>{
          alert("signup is successfull");
          this.router.navigate(['/login']);
        },
        
        error:(err)=>{
          console.log("signup fail", err.error);
          if (err.error && typeof err.error === 'object') {
            let messages: string[] = [];
            for (let key in err.error) {
              if (err.error.hasOwnProperty(key)) {
                let val = err.error[key];
                let fieldName = key.replace('_', ' ');
                // Capitalize field name
                fieldName = fieldName.charAt(0).toUpperCase() + fieldName.slice(1);
                if (Array.isArray(val)) {
                  messages.push(`${fieldName}: ${val.join(', ')}`);
                } else if (typeof val === 'string') {
                  messages.push(`${fieldName}: ${val}`);
                } else {
                  messages.push(`${fieldName}: ${JSON.stringify(val)}`);
                }
              }
            }
            this.errMsg = messages.join('\n');
          } else {
            this.errMsg = 'Signup failed. Please check your network connection or details.';
          }
        }
      }
    )

  }
   goToLogin(){
    this.router.navigate(['/login']);
  }

}