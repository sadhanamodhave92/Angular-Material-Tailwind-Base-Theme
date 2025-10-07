import { Directive, Output, EventEmitter, Renderer2, ElementRef } from '@angular/core';
import { ScreenSizeSignal } from '../signals/screen-size.signal';
@Directive({
  selector: '[appScreenSize]'
})
export class ScreenSize {

  @Output() screenChange = new EventEmitter();
  screenSize!: string;

  constructor(private renderer: Renderer2, private el: ElementRef, private screenSizeSignal: ScreenSizeSignal) { }

  ngAfterViewInit() {
    this.setScreenSize();
    this.renderer.listen('window', 'resize', (event) => {
      this.setScreenSize();
    });
  }

  private setScreenSize() {
    const width = this.el.nativeElement.ownerDocument.defaultView.innerWidth;

    if (width < 600) {
      this.screenSize = 'small';
    } else if (width >= 600 && width < 1024) {
      this.screenSize = 'medium';
    } else {
      this.screenSize = 'large';
    }
    this.screenSizeSignal.currenScreenSize.set(this.screenSize)
  }


}
