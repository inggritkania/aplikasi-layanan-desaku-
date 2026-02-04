import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { LoadingController, ToastController } from '@ionic/angular';
import { PengajuanService } from '../services/pengajuan.service';

@Component({
  selector: 'app-tab2',
  templateUrl: './tab2.page.html',
  styleUrls: ['./tab2.page.scss'],
  standalone: false
})
export class Tab2Page {
  pengajuanForm: FormGroup;
  isSubmitting = false;

  constructor(
    private fb: FormBuilder,
    private pengajuanService: PengajuanService,
    private loadingCtrl: LoadingController,
    private toastCtrl: ToastController
  ) {
    this.pengajuanForm = this.fb.group({
      nama: ['', Validators.required],
      noHp: ['', Validators.required],
      alamat: ['', Validators.required],
      alasan: ['', Validators.required],
    });
  }

  async submitForm() {
    if (this.pengajuanForm.valid && !this.isSubmitting) {
      this.isSubmitting = true;

      // Tampilkan loading
      const loading = await this.loadingCtrl.create({
        message: 'Mengirim data...',
      });
      await loading.present();

      const data = {
        ...this.pengajuanForm.value,
        status: 'Selesai'
      };

      // Kirim data ke API
      this.pengajuanService.createPengajuan(data).subscribe({
        next: async (response) => {
          await loading.dismiss();
          this.isSubmitting = false;

          if (response.success) {
            // Reset form
            this.pengajuanForm.reset();

            // Tampilkan toast sukses
            const toast = await this.toastCtrl.create({
              message: 'Data berhasil diajukan!',
              duration: 2000,
              color: 'success',
              position: 'top'
            });
            await toast.present();
          } else {
            // Tampilkan error
            const toast = await this.toastCtrl.create({
              message: response.message || 'Gagal mengirim data',
              duration: 3000,
              color: 'danger',
              position: 'top'
            });
            await toast.present();
          }
        },
        error: async (error) => {
          await loading.dismiss();
          this.isSubmitting = false;

          console.error('Error submitting form:', error);

          // Tampilkan error toast
          const toast = await this.toastCtrl.create({
            message: 'Terjadi kesalahan. Pastikan server sudah berjalan.',
            duration: 3000,
            color: 'danger',
            position: 'top'
          });
          await toast.present();
        }
      });
    }
  }
}
