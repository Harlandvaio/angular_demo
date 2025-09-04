// 步驟一：建立自訂的民國年 DateAdapter

import { Injectable } from '@angular/core';
import { NativeDateAdapter } from '@angular/material/core';

// 繼承 Material 內建的 NativeDateAdapter
@Injectable()
export class MinguoDateAdapter extends NativeDateAdapter {
  // 【新增】覆寫 getYearName 方法，用於 multi-year view
  override getYearName(date: Date): string {
    const minguoYear = date.getFullYear() - 1911;
    // 直接回傳民國年份的數值字串
    return String(minguoYear) + '年';
  }

  // 覆寫 format 方法，這是所有日期格式化的核心
  override format(date: Date, displayFormat: any): string {
    // 情況一：處理 input 輸入框的顯示格式
    if (displayFormat === 'input') {
      const year = new Intl.DateTimeFormat('zh-TW-u-ca-roc', {
        year: 'numeric',
      }).format(date);

      const month = new Intl.DateTimeFormat('zh-TW', {
        month: '2-digit',
      }).format(date);

      const day = new Intl.DateTimeFormat('zh-TW', {
        day: '2-digit',
      }).format(date);

      return `${year}/${month}/${day}`;
    }

    // 【新增】情況二：處理日曆左上角「年月標題」的顯示格式
    // 透過判斷 displayFormat 物件的結構來識別
    if (displayFormat.year === 'numeric' && displayFormat.month === 'long') {
      const minguoYear = date.getFullYear() - 1911;
      const month = new Intl.DateTimeFormat('zh-TW', {
        month: 'long',
      }).format(date);

      // 組合成 "民國 114 年 9 月" 這樣的格式
      return `民國 ${minguoYear} 年 ${month}`;
    }

    // 情況三：對於其他所有格式，沿用預設行為
    return super.format(date, displayFormat);
  }

  // 覆寫 getFirstDayOfWeek 方法，讓日曆從星期日開始
  override getFirstDayOfWeek(): number {
    return 0; // 0 = Sunday, 1 = Monday
  }
}

// 步驟二：定義自訂的日期顯示格式
import { MatDateFormats } from '@angular/material/core';

// 定義我們要在 Provider 中使用的格式物件
export const MAT_MINGUO_DATE_FORMATS: MatDateFormats = {
  parse: {
    // 用於解析使用者輸入的日期，這裡可以保持預設或自訂
    dateInput: 'input',
  },
  display: {
    // 【關鍵】這裡的 'input' 必須和上面 format 方法中判斷的字串一致
    dateInput: 'input',
    // 月份與年份在日曆標題的顯示格式
    monthYearLabel: { year: 'numeric', month: 'long' },
    // 日期在日曆中的顯示格式
    dateA11yLabel: { year: 'numeric', month: 'long', day: 'numeric' },
    // 月份年份的 A11y Label
    monthYearA11yLabel: { year: 'numeric', month: 'long' },
  },
};
