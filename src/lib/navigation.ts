/**
 * Book navigation utilities
 */

export const getNextPageIndex = (currentIndex: number, totalPages: number): number => {
  if (currentIndex < totalPages - 1) {
    return currentIndex + 1;
  }
  return currentIndex;
};

export const getPrevPageIndex = (currentIndex: number): number => {
  if (currentIndex > 0) {
    return currentIndex - 1;
  }
  return currentIndex;
};

export const calculateProgress = (currentIndex: number, totalPages: number): number => {
  if (totalPages <= 1) return 100;
  return Math.round((currentIndex / (totalPages - 1)) * 100);
};

export const saveProgress = (bookId: string, page: number): void => {
  localStorage.setItem(`book_progress_${bookId}`, page.toString());
};

export const loadProgress = (bookId: string): number => {
  const saved = localStorage.getItem(`book_progress_${bookId}`);
  return saved ? parseInt(saved, 10) : 0;
};
