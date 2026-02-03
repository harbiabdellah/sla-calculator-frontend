import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ComplaintRequest, SlaResponse, PriorityOption } from '../models/complaint.model';

@Injectable({
  providedIn: 'root'
})
export class SlaCalculatorService {
  private http = inject(HttpClient);
  private apiUrl = 'https://localhost:44352/api';

  // حساب الـ SLA
  calculateSLA(request: ComplaintRequest): Observable<SlaResponse> {
    return this.http.post<SlaResponse>(`${this.apiUrl}/Complaint/calculate`, request);
  }

  // جلب الأولويات
  getPriorityOptions(): PriorityOption[] {
    return [
      { value: 4, label: 'High', hours: 4, color: 'danger', icon: 'bi-exclamation-triangle' },
      { value: 10, label: 'Medium', hours: 10, color: 'warning', icon: 'bi-exclamation-circle' },
      { value: 24, label: 'Low', hours: 24, color: 'success', icon: 'bi-info-circle' }
    ];
  }

  // حالات اختبار
  getTestCases() {
    const now = new Date();
    return [
      { priority: 4, time: `${this.formatDate(now)} 14:30`, desc: 'High priority at 2:30 PM' },
      { priority: 10, time: `${this.formatDate(this.getNextFriday())} 11:00`, desc: 'Medium priority on Friday' },
      { priority: 24, time: `${this.formatDate(now)} 18:00`, desc: 'Low priority after hours' }
    ];
  }

  private formatDate(date: Date): string {
    return date.toISOString().split('T')[0];
  }

  private getNextFriday(): Date {
    const date = new Date();
    const day = date.getDay();
    const diff = day <= 5 ? 5 - day : 6;
    date.setDate(date.getDate() + diff);
    return date;
  }
}