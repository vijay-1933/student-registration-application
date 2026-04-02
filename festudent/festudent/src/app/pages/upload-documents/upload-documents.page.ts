import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar,IonBackButton, IonIcon,IonButton,IonButtons,IonCardTitle, IonCardContent, IonInput, IonCardHeader, IonCard } from '@ionic/angular/standalone';
import { Api } from 'src/app/services/api'; 
import { Router } from '@angular/router';
import { environment } from 'src/environments/environment';

import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-upload-documents',
  templateUrl: './upload-documents.page.html',
  styleUrls: ['./upload-documents.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader,IonCardContent,IonCardHeader,IonInput,IonCardTitle, IonTitle,IonIcon,IonButton,IonButtons,IonCard, IonToolbar,IonBackButton, CommonModule, FormsModule]
})
export class UploadDocumentsPage implements OnInit {
  Base=environment.baseurl;
  title='';
  selectedfile!:File;
  profile : any;
  loading: boolean = true;


  previewUrl: SafeResourceUrl | null = null;  isImage: boolean = false;
  isPdf: boolean = false;


  uploadedFiles: any[] = [];
  hasFiles: boolean = false;
  showFileList: boolean = false;


  viewUrl: SafeResourceUrl | null = null;
  viewIsImage: boolean = false;
  viewIsPdf: boolean = false;



  constructor(public api: Api, public router: Router,  private sanitizer: DomSanitizer) { }

  ngOnInit() {
      this.getUploadedFiles();

  }
  uploaddoc(fileInput?:HTMLInputElement){
    if(!this.selectedfile){
      alert("select file ");
      return;
    }
    
      
    if(!this.title|| this.title.trim()==''){
      this.title=this.selectedfile.name;
    }
    this.api.uploaddocuments(this.selectedfile,this.title).subscribe({
      next: ()=>{

       
        
        alert("uploaded successfully")
        this.title=undefined as any;
        this.selectedfile = undefined as any;
        if(fileInput){
          fileInput.value='';
        }

        this.getUploadedFiles(); 
      }, 


      error:(err:any)=>{
        this.router.navigate(['/upload-documents']);
      }
     
     
    });

  }
  selectfile(event:any){
    this.selectedfile = event.target.files[0];

  }

  preview() {

  if (!this.selectedfile) {
    alert("Select a file first");
    return;
  }

  if (this.previewUrl) {
    this.previewUrl = null;
    this.isImage = false;
    this.isPdf = false;
    return;
  }

  const fileType = this.selectedfile.type;
  const objectUrl = URL.createObjectURL(this.selectedfile);

  this.isImage = fileType.startsWith('image/');
  this.isPdf = fileType === 'application/pdf';

  this.previewUrl = this.sanitizer.bypassSecurityTrustResourceUrl(objectUrl);
}

getUploadedFiles() {

  this.api.getdocuments().subscribe({
    next: (res: any) => {

      console.log("FULL API RESPONSE:", res);
      console.log("TYPE:", typeof res);
      console.log("IS ARRAY:", Array.isArray(res));

      // Force correct extraction
      this.uploadedFiles = Array.isArray(res)
        ? res
        : res.documents || res.data || [];

      console.log("FINAL uploadedFiles:", this.uploadedFiles);

      this.hasFiles = this.uploadedFiles.length > 0;

    },
    error: (err: any) => {
      console.log("API ERROR:", err);
      this.uploadedFiles = [];
      this.hasFiles = false;
    }
  });

}


openFile(file: any) {

  if (!file.file) {
    alert("File not available");
    return;
  }

  const fullUrl = file.file.startsWith('http')
    ? file.file
    : this.Base + file.file;

  const isImage = fullUrl.match(/\.(jpeg|jpg|png|gif)$/i);
  const isPdf = fullUrl.toLowerCase().endsWith('.pdf');

  // If image → show inside page
  if (isImage) {

    // toggle close
    if (this.viewUrl) {
      this.viewUrl = null;
      this.viewIsImage = false;
      return;
    }

    this.viewIsImage = true;
    this.viewIsPdf = false;
    this.viewUrl = this.sanitizer.bypassSecurityTrustResourceUrl(fullUrl);
  }

  // If PDF → open in new tab
  else if (isPdf) {
    window.open(fullUrl, '_blank');
  }

  // Other files → open in new tab
  else {
    window.open(fullUrl, '_blank');
  }
}

  showFiles() {
  this.showFileList = !this.showFileList;
}

  openSettings() {
  console.log('Settings clicked');
}
}