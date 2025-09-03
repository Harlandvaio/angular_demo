import { Component, inject, OnInit } from '@angular/core';
import { Counter} from '../counter/counter';
import { MatButtonModule } from '@angular/material/button';
import { RouterModule } from '@angular/router';
import { CounterService } from '../service/counter-service';

export interface CounterState {
  id: string;
  value: number;
}

@Component({
  selector: 'app-page',
  imports: [Counter, MatButtonModule, RouterModule],
  templateUrl: './page.html',
  styleUrl: './page.scss'
})
export class Page implements OnInit {
  
  public states: CounterState[] = [];
  public service: CounterService = inject(CounterService);
  
  ngOnInit(): void {
    this.states = this.service.getAllCounters();
  }
}
