import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SlaCalculatorService } from '../../services/sla-calculator.service';
import { ComplaintRequest, SlaResponse } from '../../models/complaint.model';

@Component({
  selector: 'app-calculator',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './calculator.component.html',
  styleUrls: ['./calculator.component.css']
})
export class CalculatorComponent {
  private slaService = inject(SlaCalculatorService);
  
  // البيانات
  priorityOptions = this.slaService.getPriorityOptions();
  testCases = this.slaService.getTestCases();
  
  // النموذج
  selectedPriority: number = 0;
  captureDateTime: string = '';
  description: string = '';
  
  // النتائج
  showResult = signal(false);
  isLoading = signal(false);
  result = signal<any>(null);
  
  // رسائل
  errorMessage = signal('');
  
  constructor() {
    this.setDefaultDateTime();
  }
  
  private setDefaultDateTime() {
    const now = new Date();
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
    this.captureDateTime = now.toISOString().slice(0, 16);
  }
  
  // حساب الـ SLA
  calculateSLA() {
    if (!this.selectedPriority || !this.captureDateTime) {
      this.errorMessage.set('Please fill all required fields');
      return;
    }
    
    this.isLoading.set(true);
    this.errorMessage.set('');
    
    const request: ComplaintRequest = {
      priority: this.selectedPriority,
      captureDateTime: new Date(this.captureDateTime).toISOString()
    };
    
    this.slaService.calculateSLA(request).subscribe({
      next: (response: SlaResponse) => {
        this.result.set({
          request,
          response,
          calculatedAt: new Date()
        });
        this.showResult.set(true);
        this.isLoading.set(false);
      },
      error: (error) => {
        this.errorMessage.set('Error calculating SLA. Please try again.');
        this.isLoading.set(false);
        console.error('SLA Calculation Error:', error);
      }
    });
  }
  
  // إعادة تعيين
  resetForm() {
    this.selectedPriority = 0;
    this.setDefaultDateTime();
    this.description = '';
    this.showResult.set(false);
    this.errorMessage.set('');
  }
  
  // تحميل حالة اختبار
  loadTestCase(priority: number) {
    this.selectedPriority = priority;
    this.setDefaultDateTime();
  }
  
  // الحصول على تسمية الأولوية
  getPriorityLabel(priority: number): string {
    const option = this.priorityOptions.find(p => p.value === priority);
    return option ? option.label : 'Unknown';
  }
  
  // الحصول على لون الأولوية
  getPriorityColor(priority: number): string {
    const option = this.priorityOptions.find(p => p.value === priority);
    return option ? option.color : 'secondary';
  }
  
  // حساب الفرق الزمني
  getTimeDifference(): string {
    if (!this.result()) return '';
    
    const captureTime = new Date(this.result().request.captureDateTime);
    const deadline = new Date(this.result().response.deadline);
    
    const diffMs = deadline.getTime() - captureTime.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const diffHours = Math.floor((diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    
    if (diffDays > 0) {
      return `${diffDays} days and ${diffHours} hours`;
    }
    return `${diffHours} hours`;
  }
}