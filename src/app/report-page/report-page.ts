import { ChangeDetectorRef, Component, inject, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { MatButtonModule } from '@angular/material/button';
import { JobStatus, ReportService } from '../service/report-service';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import {
  MatCard,
  MatCardContent,
  MatCardHeader,
  MatCardSubtitle,
  MatCardTitle,
} from '@angular/material/card';
import { MatIcon } from '@angular/material/icon';
import { MatDivider } from '@angular/material/divider';

@Component({
  selector: 'app-report-page',
  imports: [
    MatProgressBarModule,
    MatButtonModule,
    MatCard,
    MatCardHeader,
    MatCardTitle,
    MatCardContent,
    MatCardSubtitle,
    MatIcon,
    MatDivider,
  ],
  templateUrl: './report-page.html',
  styleUrl: './report-page.scss',
})
export class ReportPage implements OnDestroy {
  count = 0;
  progress = 0;
  isGenerating = false;
  jobId: string | null = null;
  downloadUrl: string | null = null;
  private progressSub: Subscription | null = null;

  constructor(private reportService: ReportService, private cdr: ChangeDetectorRef) {
    console.log('ReportPageComponent 被建立了 (constructor)');
  }

  startReportTask(): void {
    if (this.isGenerating) return;

    if (this.progressSub) {
      this.progressSub.unsubscribe();
    }

    // 重設狀態
    this.isGenerating = true;
    this.progress = 0;
    this.downloadUrl = null;

    // 1. 啟動工作
    this.reportService.startReportGeneration().subscribe({
      next: (response) => {
        this.jobId = response.jobId;
        console.log('工作已啟動，Job ID:', this.jobId);

        // 2. 開始監聽進度
        this.progressSub = this.reportService.getReportProgress(this.jobId).subscribe({
          next: (status: JobStatus) => {
            this.progress = status.progress;
            this.count = this.count + 1;
            console.log('進度更新:', this.progress, ' count:', this.count);

            if (status.status === 'completed') {
              this.isGenerating = false;
              this.downloadUrl = status.resultUrl || null;
              console.log('報表產生完成！');
            }
            this.cdr.detectChanges();
          },
          error: (err) => {
            console.error('監聽進度時發生錯誤', err);
            this.isGenerating = false;
          },
        });
      },
      error: (err) => {
        console.error('啟動工作時發生錯誤', err);
        this.isGenerating = false;
      },
    });
  }

  ngOnDestroy(): void {
    // 離開頁面時，確保取消訂閱，這會自動關閉 EventSource 連線
    if (this.progressSub) {
      console.log('ReportPageComponent 被銷毀了 (ngOnDestroy)');
      this.progressSub.unsubscribe();
    }
  }
}
