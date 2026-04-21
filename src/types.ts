export interface Book {
  id: string;
  title: string;
  author: string;
  category: string;
  coverUrl: string;
  backCoverUrl?: string; // New field for the back cover
  pdfUrl: string;
  description: string;
  createdAt: string;
  pagesText?: string[]; // Text content for each page for TTS
}

export interface UserProgress {
  bookId: string;
  lastPage: number;
  updatedAt: string;
}
