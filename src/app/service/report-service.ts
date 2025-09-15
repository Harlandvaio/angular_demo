import { inject, Injectable, NgZone } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface JobStatus {
  jobId: string;
  status: 'processing' | 'completed' | 'failed';
  progress: number;
  resultUrl?: string;
}

@Injectable({
  providedIn: 'root',
})
export class ReportService {
  private http = inject(HttpClient);

  constructor(private zone: NgZone) {}

  // 步驟一：呼叫 API 啟動工作，取得 jobId
  startReportGeneration(): Observable<{ jobId: string }> {
    return this.http.post<{ jobId: string }>('/report/start-report', {});
  }

  // 步驟二：使用 jobId 連接 SSE 端點，獲取進度流
  getReportProgress(jobId: string): Observable<JobStatus> {
    return new Observable((observer) => {
      const eventSource = new EventSource(`http://localhost:3000/report/report-progress/${jobId}`);

      // 當收到訊息時
      eventSource.onmessage = (event) => {
        const jobStatus: JobStatus = JSON.parse(event.data);
        // 使用 NgZone.run() 確保變更檢測能正確觸發
        this.zone.run(() => observer.next(jobStatus));

        if (jobStatus.status === 'completed') {
          eventSource.close();
          this.zone.run(() => observer.complete());
        }
      };

      // 當發生錯誤時
      eventSource.onerror = (error) => {
        this.zone.run(() => observer.error(error));
        eventSource.close();
      };

      // 【關鍵】當 Observable 被取消訂閱時，關閉 EventSource 連線
      return () => {
        eventSource.close();
      };
    });
  }
}
