import { Component } from '@angular/core';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: false
})
export class Tab1Page {

  layanan = [
    { nama: 'Surat Domisili', icon: 'home-outline' },
    { nama: 'Surat Usaha', icon: 'briefcase-outline' },
    { nama: 'Surat Kematian', icon: 'document-text-outline' },
    { nama: 'Surat Kelahiran', icon: 'baby-outline' },
    { nama: 'Surat Pindah', icon: 'swap-horizontal-outline' },
    { nama: 'Pengaduan', icon: 'chatbubble-ellipses-outline' },
  ];

}
