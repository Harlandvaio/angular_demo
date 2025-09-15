import { Component, Input, inject, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { CounterService, CounterState } from '../service/counter-service';
import {
  MatCard,
  MatCardActions,
  MatCardContent,
  MatCardHeader,
  MatCardSubtitle,
  MatCardTitle,
} from '@angular/material/card';
@Component({
  selector: 'app-counter',
  imports: [
    MatButtonModule,
    MatCard,
    MatCardTitle,
    MatCardSubtitle,
    MatCardHeader,
    MatCardContent,
    MatCardActions,
  ],
  templateUrl: './counter.html',
  styleUrl: './counter.scss',
})
export class Counter implements OnInit {
  @Input({ required: true }) id!: string;

  private svc: CounterService = inject(CounterService);
  state!: CounterState;

  ngOnInit(): void {
    this.state = this.svc.registCounter(this.id);
  }

  count: number = 0;

  increment() {
    this.svc.incrementCounter(this.id);
  }

  reset() {
    this.svc.resetCounter(this.id);
  }
}
