import {
  Directive,
  ElementRef,
  Input,
  AfterViewInit,
  OnDestroy
} from '@angular/core';
declare var StickySidebar: any;
 @Directive({
  selector: '[appStickySidebar]',
  standalone: true
})


export class StickySidebarDirective implements AfterViewInit, OnDestroy {

  @Input() topSpacing: number = 20;
  @Input() bottomSpacing: number = 20;
  @Input() containerSelector: string = '.content-wrapper';
  @Input() innerWrapperSelector: string = '.sidebar';
  
   sidebarInstance: any;



  constructor(private el: ElementRef) {

  }

  ngAfterViewInit(): void {
    if (typeof window !== 'undefined' && typeof StickySidebar !== 'undefined') {
      this.sidebarInstance = new StickySidebar(this.el.nativeElement, {
        topSpacing: this.topSpacing,
        bottomSpacing: this.bottomSpacing,
        containerSelector: this.containerSelector,
        innerWrapperSelector: this.innerWrapperSelector,
      });
    }
  }
  
  
  
ngOnDestroy(): void {
  
  
}

 

}
