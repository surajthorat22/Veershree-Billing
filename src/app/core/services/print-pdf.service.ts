import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class PrintPdf {
  print(): void {
    window.print();
  }

  async downloadPdf(element: HTMLElement, filename: string): Promise<void> {
    const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
      import('html2canvas'),
      import('jspdf'),
    ]);

    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      backgroundColor: '#ffffff',
      logging: false,
    });

    const pageWidth = 210;
    const pageHeight = 297;
    const imageWidth = pageWidth;
    const imageHeight = (canvas.height * imageWidth) / canvas.width;
    const imageData = canvas.toDataURL('image/jpeg', 0.95);
    const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

    // A few extra pixels from capture rounding used to create a blank second page.
    // Keep the statement on one A4 sheet unless it is clearly longer.
    if (imageHeight <= pageHeight * 1.08) {
      const scale = imageHeight > pageHeight ? pageHeight / imageHeight : 1;
      pdf.addImage(imageData, 'JPEG', 0, 0, imageWidth * scale, imageHeight * scale);
      pdf.save(filename);
      return;
    }

    let remaining = imageHeight;
    let position = 0;

    pdf.addImage(imageData, 'JPEG', 0, position, imageWidth, imageHeight);
    remaining -= pageHeight;

    while (remaining > 2) {
      position -= pageHeight;
      pdf.addPage();
      pdf.addImage(imageData, 'JPEG', 0, position, imageWidth, imageHeight);
      remaining -= pageHeight;
    }

    pdf.save(filename);
  }
}
