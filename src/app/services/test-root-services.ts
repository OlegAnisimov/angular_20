import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TestRootServices {
  constructor() {
    console.log('TestRootServices');
  }

  someValue: string = 'default value'

  testMethod() {
    console.log('testMethod from TestRootServices');
  }
}
