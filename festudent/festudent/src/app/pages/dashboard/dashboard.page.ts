import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonAvatar, IonSpinner, IonCard, IonCardContent,IonButton,  IonCardTitle, IonCardHeader, IonButtons, IonIcon, IonModal } from '@ionic/angular/standalone';
import { Api } from 'src/app/services/api'; 
import { Router } from '@angular/router';


@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss'],
  standalone: true,
  imports: [IonContent,IonButtons, IonHeader, IonTitle, IonToolbar,IonIcon, IonAvatar,IonCardTitle,IonCardHeader,  IonSpinner, IonCard, IonCardContent, IonButton, IonModal , CommonModule, FormsModule]
})
export class DashboardPage implements OnInit {
  profile : any;
  loading: boolean = true;
  showDetails: boolean = false;
  

  constructor(public api: Api, public router: Router) { }

  ngOnInit() {
    this.loadprofile();
  }

  loadprofile(){
    this.api.getprofile().subscribe({
      next: (res: any)=>{
        this.profile = res[0];this.loading=false;
      },
      error:(err:any)=>{
        this.router.navigate(['/login']);
      }
    });
  }
  toggleDetails() {
    this.showDetails = !this.showDetails;
  }
  upload() {
    this.router.navigateByUrl('/upload-documents');
    console.log("Upload clicked");
  }
  openSettings() {
  console.log('Settings clicked');
}


}