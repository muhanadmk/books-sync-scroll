import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PdfViewerComponent } from './components/pdf-viewer/pdf-viewer.component';

interface QuranVersion {
  id: number;
  name: string;
  path: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, PdfViewerComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  // قائمة نسخ القرآن (يمكن إضافة المزيد هنا أو جلبها من API)
  availableVersions = signal<QuranVersion[]>([
    { id: 1, name: 'مصحف المدينة المنورة', path: 'pdf/quran1.pdf' },
    { id: 2, name: 'مصحف التجويد الملون', path: 'pdf/quran2.pdf' },
    { id: 3, name: 'ترجمة القرآن بالإنجليزية', path: 'pdf/quran3.pdf' },
    { id: 4, name: 'تفسير الجلالين', path: 'pdf/quran4.pdf' },
    { id: 5, name: 'مصحف برواية ورش', path: 'pdf/quran5.pdf' }
  ]);

  selectedVersionIds = signal<number[]>([]);

  // قيمة التمرير المشتركة (بالنسبة المئوية)
  sharedScrollPercentage = signal<number>(0);

  // النسخ المختارة حالياً
  selectedVersions = computed(() => {
    return this.availableVersions().filter(v => this.selectedVersionIds().includes(v.id));
  });

  // التحكم في تقسيم الشاشة
  gridClass = computed(() => {
    const count = this.selectedVersions().length;
    if (count <= 1) return 'grid-cols-1';
    if (count === 2) return 'grid-cols-2';
    if (count <= 4) return 'grid-cols-2 grid-rows-2';
    return 'grid-cols-3 grid-rows-2';
  });

  toggleVersion(id: number) {
    const current = this.selectedVersionIds();
    if (current.includes(id)) {
      this.selectedVersionIds.set(current.filter(vId => vId !== id));
    } else {
      if (current.length < 6) {
        this.selectedVersionIds.set([...current, id]);
      } else {
        alert('يمكنك اختيار 6 نسخ كحد أقصى');
      }
    }
  }

  onScrollChange(percentage: number) {
    this.sharedScrollPercentage.set(percentage);
  }

  isWelcomeVisible = computed(() => this.selectedVersionIds().length === 0);
}
