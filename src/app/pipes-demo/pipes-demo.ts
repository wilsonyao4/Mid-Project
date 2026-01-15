import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable, interval, fromEvent } from 'rxjs';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-pipes-demo',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pipes-demo.html',
  styleUrls: ['./pipes-demo.css'],
})
export class PipesDemo {
  presentDate = new Date();
  time$: Observable<Date> = interval(1000).pipe(map(() => new Date()));
  price = 20000;

  fruits = ['Apple', 'Orange', 'Grapes', 'Mango', 'Kiwi', 'Pomegranate'];

  decimalNum1 = 8.7589623;
  decimalNum2 = 5.43;

  person = { name: 'Tsun Kit Wilson Yaochingco', age: 33, city: 'Houston' };

  titleText = 'welcome to angular pipes demo';

  messages = 3;

  reactiveLogs: string[] = [];

  keyValueDescription = {  // short, simple project description
    Project: 'Angular Pipes Demo',
    Purpose: 'Show how Angular built-in pipes work',
    Features: 'Date, Currency, Slice, Decimal, JSON, TitleCase, I18nPlural, KeyValue, Reactive logs',
    Notes: 'I built this project to learn and show how Angular pipes work. I show dates, money, slices, decimals, JSON, title case, plural messages, and reactive logs. I made the page simple and blue.'
  };

  ngOnInit() {
    const numbers$ = interval(1000).pipe(map(n => n + 1));

    numbers$.subscribe(num => {
      this.reactiveLogs.push(`Number emitted: ${num}`);
    });

    const click$ = fromEvent(document, 'click');

    click$.subscribe(evt => {
      this.reactiveLogs.push(
        `Mouse clicked at x=${(evt as MouseEvent).clientX}, y=${(evt as MouseEvent).clientY}`
      );
    });

    const observable = new Observable<number>(subscriber => {
      subscriber.next(1);
      subscriber.next(2);
      subscriber.next(3);
      setTimeout(() => {
        subscriber.next(4);
        subscriber.complete();
      }, 1000);
    });

    this.reactiveLogs.push('just before subscribe');

    observable.subscribe({
      next: x => this.reactiveLogs.push('got value ' + x),
      error: err => this.reactiveLogs.push('something wrong occurred: ' + err),
      complete: () => this.reactiveLogs.push('done'),
    });

    this.reactiveLogs.push('just after subscribe');
  }
}
