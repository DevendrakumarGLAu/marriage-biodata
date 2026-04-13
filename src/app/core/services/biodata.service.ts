// src/app/services/biodata.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

interface BiodataPayload {
  user_id: number;
  template_id: string;
  data: any; // dynamic form data
}

@Injectable({
  providedIn: 'root'
})
export class BiodataService {
        private baseUrl = `${environment.apiUrl}/marriage`;
      // api/v1/marriage/save

  constructor(private http: HttpClient) {}

  saveBiodata(payload: BiodataPayload): Observable<any> {
    return this.http.post(`${this.baseUrl}/save`, payload);
  }

  previewHtml(payload: BiodataPayload): Observable<any> {
    return this.http.post(`${this.baseUrl}/preview-html`, payload, {
      responseType: 'text' // get raw HTML
    });
  }

  previewPdf(payload: BiodataPayload): Observable<Blob> {
    return this.http.post(`${this.baseUrl}/preview-pdf`, payload, {
      responseType: 'blob' // get PDF blob
    });
  }
}