import { Directive, ElementRef, Host, OnInit, Optional, Self, SkipSelf } from '@angular/core';
import { TestRootServices } from '../services/test-root-services';

@Directive({
  selector: '[appTestDirective]',
  // providers: [TestRootServices]
  providers: [
    { provide: TestRootServices, useValue: { someValue: 'Directive value'}}
  ]
})
export class TestDirective implements OnInit {

  constructor(
    private el: ElementRef,
   @Optional() @Host() 
   private testRootService: TestRootServices,
  ) { }

  ngOnInit(): void {
      console.log(this.testRootService.someValue);
  }

}
