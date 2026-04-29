import { Book } from '../types';

interface BookItemProps {
  book: Book;
  onSelect: (id: string) => void;
  selected: boolean;
}

const BookItem = ({ book, onSelect, selected }: BookItemProps) => {
  return (
    <div
      onClick={() => onSelect(book.id)}
      style={{
        border: selected ? '2px solid #4a90d9' : '1px solid #ccc',
        borderRadius: '6px',
        padding: '12px',
        marginBottom: '8px',
        cursor: 'pointer',
        backgroundColor: selected ? '#eef5ff' : '#fff',
      }}
    >
      <strong>{book.title}</strong>
      <span style={{ marginLeft: '8px', color: '#666', fontSize: '0.9em' }}>
        — {book.author}
      </span>
      <span
        style={{
          float: 'right',
          color: book.isAvailable ? 'green' : 'crimson',
          fontWeight: 500,
          fontSize: '0.85em',
        }}
      >
        {book.status}
      </span>
    </div>
  );
};

export default BookItem;
