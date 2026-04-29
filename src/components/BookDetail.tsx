import { Book } from '../types';

interface BookDetailProps {
  book: Book;
  onToggleStatus: (id: string) => void;
}

const BookDetail = ({ book, onToggleStatus }: BookDetailProps) => {
  return (
    <div
      style={{
        border: '1px solid #4a90d9',
        borderRadius: '6px',
        padding: '16px',
        backgroundColor: '#f7faff',
        marginTop: '16px',
      }}
    >
      <h3>Détails du livre</h3>
      <p><strong>Titre :</strong> {book.title}</p>
      <p><strong>Auteur :</strong> {book.author}</p>
      <p>
        <strong>Statut :</strong>{' '}
        <span style={{ color: book.isAvailable ? 'green' : 'crimson' }}>
          {book.status}
        </span>
      </p>
      <button onClick={() => onToggleStatus(book.id)} style={{ marginTop: '8px' }}>
        {book.isAvailable ? 'Marquer comme emprunté' : 'Marquer comme disponible'}
      </button>
    </div>
  );
};

export default BookDetail;
