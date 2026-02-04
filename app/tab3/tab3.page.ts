import { Component, OnInit } from '@angular/core';
import { LoadingController, ToastController } from '@ionic/angular';
import { PengajuanService, Pengajuan } from '../services/pengajuan.service';

@Component({
  selector: 'app-tab3',
  templateUrl: './tab3.page.html',
  styleUrls: ['./tab3.page.scss'],
  standalone: false
})
export class Tab3Page implements OnInit {
  pengajuanList: Pengajuan[] = [];
  isLoading = false;

  constructor(
    private pengajuanService: PengajuanService,
    private loadingCtrl: LoadingController,
    private toastCtrl: ToastController
  ) { }

  ngOnInit() {
    this.loadData();
  }

  ionViewWillEnter() {
    this.loadData(); // supaya update saat kembali ke tab ini
  }

  async loadData() {
    if (this.isLoading) return;

    this.isLoading = true;

    // Tampilkan loading
    const loading = await this.loadingCtrl.create({
      message: 'Memuat data...',
    });
    await loading.present();

    this.pengajuanService.getAllPengajuan().subscribe({
      next: async (response) => {
        await loading.dismiss();
        this.isLoading = false;

        if (response.success && response.data) {
          // Mapping field no_hp dari API ke noHp untuk template
          this.pengajuanList = response.data.map((item: any) => ({
            ...item,
            noHp: item.no_hp || item.noHp
          }));
        } else {
          this.pengajuanList = [];
        }
      },
      error: async (error) => {
        await loading.dismiss();
        this.isLoading = false;

        console.error('Error loading data:', error);

        // Tampilkan error toast
        const toast = await this.toastCtrl.create({
          message: 'Gagal memuat data. Pastikan server sudah berjalan.',
          duration: 3000,
          color: 'danger',
          position: 'top'
        });
        await toast.present();

        this.pengajuanList = [];
      }
    });
  }

  // Method untuk refresh data (pull to refresh)
  async handleRefresh(event: any) {
    await this.loadData();
    event.target.complete();
  }
}
