import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonAvatar, IonSpinner, IonCard, IonCardContent,IonButton,  IonCardTitle, IonCardHeader, IonButtons, IonIcon, IonModal, IonInput, IonItem, IonLabel, IonList, IonToggle } from '@ionic/angular/standalone';
import { ToastController } from '@ionic/angular/standalone';
import { Api } from 'src/app/services/api'; 
import { Router } from '@angular/router';


@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss'],
  standalone: true,
  imports: [IonContent,IonButtons, IonHeader, IonTitle, IonToolbar,IonIcon, IonAvatar,IonCardTitle,IonCardHeader,  IonSpinner, IonCard, IonCardContent, IonButton, IonModal, IonInput, IonItem, IonLabel, IonList, IonToggle, CommonModule, FormsModule]
})
export class DashboardPage implements OnInit {
  profile : any;
  loading: boolean = true;
  showDetails: boolean = false;
  showSettings: boolean = false;
  isEditing: boolean = false;
  editProfileData: any = {};
  passwordData = {
    current_password: '',
    new_password: ''
  };

  constructor(public api: Api, public router: Router, private toastCtrl: ToastController) { }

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
    this.showSettings = true;
  }
  startEditing() {
    this.editProfileData = {
      first_name: this.profile.first_name,
      last_name: this.profile.last_name,
      username: this.profile.username,
      contact: this.profile.contact,
      course: this.profile.course,
      address: this.profile.address
    };
    this.isEditing = true;
  }
  saveProfile() {
    this.api.updateprofile(this.profile.id, this.editProfileData).subscribe({
      next: async (res: any) => {
        this.profile = res;
        this.isEditing = false;
        this.showToast('Profile updated successfully!', 'success');
      },
      error: async (err: any) => {
        this.showToast('Failed to update profile. Please try again.', 'danger');
      }
    });
  }
  savePassword() {
    if (!this.passwordData.current_password || !this.passwordData.new_password) {
      this.showToast('Please fill out both fields.', 'warning');
      return;
    }
    this.api.changePassword(this.passwordData).subscribe({
      next: async () => {
        this.passwordData = { current_password: '', new_password: '' };
        this.showSettings = false;
        this.showToast('Password updated successfully!', 'success');
      },
      error: async (err: any) => {
        let errorMsg = 'Failed to update password.';
        if (err.error) {
          if (typeof err.error === 'object') {
            const keys = Object.keys(err.error);
            if (keys.length > 0) {
              const firstKey = keys[0];
              const val = err.error[firstKey];
              const fieldName = firstKey.replace('_', ' ');
              const readableFieldName = fieldName.charAt(0).toUpperCase() + fieldName.slice(1);
              errorMsg = `${readableFieldName}: ${Array.isArray(val) ? val.join(', ') : val}`;
            }
          } else if (typeof err.error === 'string') {
            errorMsg = err.error;
          }
        }
        this.showToast(errorMsg, 'danger');
      }
    });
  }
  async showToast(msg: string, color: string) {
    const toast = await this.toastCtrl.create({
      message: msg,
      duration: 2000,
      color: color
    });
    await toast.present();
  }
}