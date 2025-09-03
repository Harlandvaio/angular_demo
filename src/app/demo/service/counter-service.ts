import { Injectable } from '@angular/core';

export interface CounterState {
  id: string;
  value: number;
}

@Injectable({
  providedIn: 'root'
})
export class CounterService {
  private states: CounterState[] = [];
  
  public registCounter(id: string): CounterState {
    const existingState = this.states.find(state => state.id === id);
    if (existingState) {
      return existingState;
    }

    const newState: CounterState = { id, value: 0 };
    this.states.push(newState);
    return newState;
  }

  public getCounter(id: string): CounterState | undefined {
    return this.states.find(state => state.id === id);
  }

  public getAllCounters(): CounterState[] {
    return this.states;
  }

  public incrementCounter(id: string): CounterState {
    let state = this.getCounter(id);

    if (state) {
      state.value++;
      return state;
    }else{
      state = this.registCounter(id);
      state.value++;
      return state;
    }
  }

  public resetCounter(id: string): CounterState {
    const state = this.getCounter(id);
    if (state) {
      state.value = 0;
      return state;
    } else {
      return this.registCounter(id);
    }
  }

  public resetAllCounters(): void {
    this.states.forEach(state => state.value = 0);
  }

  public removeCounter(id: string): void {
    this.states = this.states.filter(state => state.id !== id);
  }

  public addCounter(name: string): void {
    this.states.push({ id: name, value: 0 });
  }
}
