import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Pengajuan {
  id?: number;
  nama: string;
  no_hp?: string;
  noHp?: string;
  alamat: string;
  alasan: string;
  status: string;
  tanggal_pengajuan?: string;
}

export interface ApiResponse {
  success: boolean;
  message: string;
  data?: any;
}

@Injectable({
  providedIn: 'root'
})
export class PengajuanService {
  private apiUrl = 'http://localhost/api/';

  constructor(private http: HttpClient) { }

  // Mendapatkan semua data pengajuan
  getAllPengajuan(): Observable<ApiResponse> {
    return this.http.get<ApiResponse>(this.apiUrl);
  }

  // Menambahkan pengajuan baru
  createPengajuan(data: Pengajuan): Observable<ApiResponse> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });

    return this.http.post<ApiResponse>(this.apiUrl, data, { headers });
  }

  // Update pengajuan (opsional)
  updatePengajuan(data: Pengajuan): Observable<ApiResponse> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });

    return this.http.put<ApiResponse>(this.apiUrl, data, { headers });
  }

  // Hapus pengajuan (opsional)
  deletePengajuan(id: number): Observable<ApiResponse> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });

    return this.http.delete<ApiResponse>(this.apiUrl, {
      headers,
      body: { id }
    });
  }
}
