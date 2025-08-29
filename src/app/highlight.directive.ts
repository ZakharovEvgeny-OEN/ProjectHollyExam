import { Directive, ElementRef, Input, OnChanges } from '@angular/core';

@Directive({
  selector: '[highlightId]',
  standalone: true
})
export class HighlightIdDirective implements OnChanges {
  @Input() highlightId!: number;
  @Input() productId!: number;

  constructor(private el: ElementRef) {}

  ngOnChanges() {
    if (this.highlightId === this.productId) {
      this.el.nativeElement.style.border = '3px solid orange';
      this.el.nativeElement.style.backgroundColor = '#fff7e6';
    } else {
      this.el.nativeElement.style.border = '';
      this.el.nativeElement.style.backgroundColor = '';
    }
  }
}