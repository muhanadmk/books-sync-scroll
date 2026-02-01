import { Component, Input, Output, EventEmitter, ElementRef, ViewChild, effect, input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PdfViewerModule } from 'ng2-pdf-viewer';

@Component({
  selector: 'app-pdf-viewer',
  standalone: true,
  imports: [CommonModule, PdfViewerModule],
  templateUrl: './pdf-viewer.component.html',
  styleUrls: ['./pdf-viewer.component.css']
})
export class PdfViewerComponent {
  src = input.required<string>();
  syncScrollTop = input<number>(0);

  @Output() scrollChange = new EventEmitter<number>();
  @ViewChild('scrollContainer', { static: false }) scrollContainer?: ElementRef;

  private isInternalScroll = false;

  constructor() {
    effect(() => {
      const top = this.syncScrollTop();
      if (this.scrollContainer && !this.isInternalScroll) {
        const element = this.scrollContainer.nativeElement;
        const maxScroll = element.scrollHeight - element.clientHeight;
        element.scrollTop = (top / 100) * maxScroll;
      }
      this.isInternalScroll = false;
    });
  }

  onScroll(event: any) {
    const element = event.target;
    const scrollPercentage = (element.scrollTop / (element.scrollHeight - element.clientHeight)) * 100;

    this.isInternalScroll = true;
    this.scrollChange.emit(scrollPercentage);
  }
}
