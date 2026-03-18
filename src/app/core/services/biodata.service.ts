import { Injectable } from '@angular/core';
import { Observable, delay, of } from 'rxjs';

export interface Biodata {
  personalDetails: {
    fullName: string;
    email: string;
    phone: string;
    address: string;
  };
  education: Array<{
    degree: string;
    institution: string;
    year: string;
  }>;
  experience: Array<{
    company: string;
    role: string;
    duration: string;
  }>;
  skills: string;
  summary: string;
  templateId?: string;
}

@Injectable({
  providedIn: 'root'
})
export class BiodataService {

  constructor() { }

  saveBiodata(data: Biodata): Observable<{ success: boolean; message: string }> {
    // Simulate API call with 1-second delay
    console.log('Sending biodata to server...', data);
    return of({ success: true, message: 'Biodata saved successfully!' }).pipe(
      delay(1000)
    );
  }
}
