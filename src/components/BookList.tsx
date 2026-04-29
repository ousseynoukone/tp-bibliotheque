import { Book } from '../types';
import BookItem from './BookItem';

interface BookListProps {
  books: Record<string, Book>;
  searchQuery: string;
  selectedId: string | null;
  onSelect: (id: string) => void;
}

const BookList = ({ books, searchQuery, selectedId, onSelect }: BookListProps) => {
  const filtered = Object.values(books).filter((b) =>
    b.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (filtered.length === 0) {
    return <p style={{ color: '#888' }}>Aucun livre trouvé</p>;
  }

  return (
    <div>
      {filtered.map((book) => (
        <BookItem
          key={book.id}
          book={book}
          selected={book.id === selectedId}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
};

export default BookList;
