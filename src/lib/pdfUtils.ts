import * as pdfjs from "pdfjs-dist";

// Fix for PDF.js worker in Vite - using the standard Vite way to resolve worker from node_modules
pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

export async function loadPdf(url: string) {
  const loadingTask = pdfjs.getDocument(url);
  return await loadingTask.promise;
}

export async function renderPage(pdf: any, pageNum: number, scale = 1.5) {
  const page = await pdf.getPage(pageNum);
  const viewport = page.getViewport({ scale });
  
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');
  canvas.height = viewport.height;
  canvas.width = viewport.width;

  const renderContext = {
    canvasContext: context,
    viewport: viewport,
  };
  
  await page.render(renderContext).promise;
  return canvas.toDataURL('image/png');
}

export async function getPageText(pdf: any, pageNum: number) {
  const page = await pdf.getPage(pageNum);
  const textContent = await page.getTextContent();
  return textContent.items.map((item: any) => item.str).join(' ');
}
