export interface Book {
  id: string;
  title: string;
  author: string;
  isAvailable: boolean;
  status: 'disponible' | 'emprunté';
}
