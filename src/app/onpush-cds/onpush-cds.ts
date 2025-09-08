import { AfterViewChecked, 
  ChangeDetectionStrategy, 
  ChangeDetectorRef, 
  Component, 
  DoCheck, 
  effect, Host, inject, Injector, Input, input, OnChanges, OnDestroy, OnInit, Self, Signal, SimpleChanges, 
  SkipSelf} from '@angular/core';
import { User } from '../app';
import { AsyncPipe, CommonModule } from '@angular/common';
import { AbstractUserList } from '../abstract-user-list/abstract-user-list';
import { BehaviorSubject, Observable } from 'rxjs';
import { TestRootServices } from '../services/test-root-services';
import { TestDirective } from '../directives/test-directive';

@Component({
  selector: 'app-onpush-cds',
  imports: [CommonModule, AsyncPipe, TestDirective],
  templateUrl: './onpush-cds.html',
  styleUrl: './onpush-cds.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // If you specify the service class as the provider token, the default behavior is for the injector to instantiate that class using the new operator.
  providers: [
    // это создает собстваенный экземпляр TestRootServices на уровне компонента
    // { provide: TestRootServices, useClass: TestRootServices}
    // аналог записи выше (shorthand expression)
    // важно уточнить что экземпляр службы доступен для всех компонентов и директив из шаблона данного компонента
    // TestRootServices

    // test Host from directive
    { provide: TestRootServices, useValue: { someValue: 'Component value'}}
  ]
})
export class OnpushCds implements OnInit, OnChanges, DoCheck
// , AfterViewChecked
, OnDestroy {
  // PROPS
  inputList = input<User[] | undefined>();
  private ngAfterViewCheckedCounter: number = 0;
  private intervalMarcForCheck: any;

  readonly needUpdate = input<boolean>();
  @Input() needUpdate$: BehaviorSubject<boolean> = new BehaviorSubject(false);
  
  @Input() testPimitiveInput: number = 0;


  /*
  Resolution modifiers fall into three categories:
  
  What to do if Angular doesn't find what you're looking for, that is optional
  Where to start looking, that is skipSelf
  Where to stop looking, host and self
  */
  constructor(
    @Self() private injector: Injector,

    //  decorator tells DI to look for `TestRootServices` only in the same injector where `OnpushCds` is defined
    // те ищет на уровне компонента, попытка иньекции заканчивается ошибкой
    // Error: NG0201: No provider for _TestRootServices found in NodeInjector
    // @Self() private testRootService: TestRootServices,

// The `@SkipSelf` decorator tells DI to look for `TestRootServices` in the whole tree starting from the parent injector
    // @SkipSelf() private testRootService: TestRootServices,

// The `@Host` decorator tells DI to look for `TestRootServices` in this injector, its parent, until it reaches a host (see the section on hosts.) не понятно - почему то ошибка, 
    // @Host() private testRootService: TestRootServices,

  // classic
  private testRootService: TestRootServices, 
  ) {
    // console.log(this.injector.get(TestRootServices));
      
  }

  // SERVICES
  private cdr = inject(ChangeDetectorRef);
  // @Input() inputList: User[] | undefined;
  // constructor() {
  //   effect(() => {
  //     console.log('Current list value:', this.inputList());
  //   });
  // }

  // inject()

  ngDoCheck(): void {
      
  }

   ngOnInit(): void {
    //  method with interval and markForCheck
    /* код ниже приводит к зависанию проекта */
    // this.intervalMarcForCheck = setInterval(() => {
    //   this.cdr.markForCheck();
    // }, 1000);

    // Отключение компонента от дерева обнаружения изменений и периодическая ручная проверка:
    /* код ниже приводит к зависанию проекта */
    //  this.cdr.detach();
    //  this.intervalMarcForCheck = setInterval(() => {
    //   this.cdr.detectChanges();
    // }, 1000);
// this.needUpdate$.subscribe((value) => {
//   console.log('obs input',  value);
//   });


  
 
}

   ngOnChanges(changes: SimpleChanges): void {
      // console.log('changes', changes);
  }

   ngAfterViewChecked(): void {
      // this.ngAfterViewCheckedCounter++;
      // console.log('onPush AfterViewChecked', this.ngAfterViewCheckedCounter);      
  }

  logInputList() {    
    // console.log(2);
    // console.log(2, this.inputList());
  }


  ngOnDestroy(): void {
    // clearInterval(this.intervalMarcForCheck);
  }

}
