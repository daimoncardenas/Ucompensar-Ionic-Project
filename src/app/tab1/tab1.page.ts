import { Component, OnInit } from '@angular/core';
import { CommonModule, NgFor } from '@angular/common';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonButton, IonGrid, IonRow, IonCol, IonCard } from '@ionic/angular/standalone';
import { PhotoService } from '../photos/photo.service';
import { RemotePhotosService } from '../photos/remote.photo.service';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  imports: [CommonModule, NgFor, IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonButton, IonGrid, IonRow, IonCol, IonCard],
})
export class Tab1Page implements OnInit {
  constructor(public photos: PhotoService, private remote: RemotePhotosService) {}
  testApi() { this.remote.list().subscribe(x => console.log('API photos', x)); }
  async ngOnInit() { await this.photos.loadSaved(); }
  async addPhoto() { await this.photos.addNewToGallery(); }
  async delete(p: any, i: number) { await this.photos.deletePhoto(p, i); }
}
