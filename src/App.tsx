import { useState } from 'react';
import { Book } from './types';
import BookList from './components/BookList';
import BookDetail from './components/BookDetail';
import AddBookForm from './components/AddBookForm';
import './App.css';

const initialBooks: Record<string, Book> = {
  '1': { id: '1', title: 'Clean Code', author: 'Robert C. Martin', isAvailable: true, status: 'disponible' },
  '2': { id: '2', title: 'The Pragmatic Programmer', author: 'David Thomas', isAvailable: false, status: 'emprunté' },
  '3': { id: '3', title: 'Design Patterns', author: 'Gang of Four', isAvailable: true, status: 'disponible' },
};

const App = () => {
  const [books, setBooks] = useState<Record<string, Book>>(initialBooks);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const addBook = (title: string, author: string) => {
    const id = Date.now().toString();
    const newBook: Book = {
      id,
      title,
      author,
      isAvailable: true,
      status: 'disponible',
    };
    setBooks((prev) => ({ ...prev, [id]: newBook }));
  };

  const toggleStatus = (id: string) => {
    setBooks((prev) => {
      const book = prev[id];
      const updated: Book = {
        ...book,
        isAvailable: !book.isAvailable,
        status: book.isAvailable ? 'emprunté' : 'disponible',
      };
      return { ...prev, [id]: updated };
    });
  };

  const selectedBook = selectedId ? books[selectedId] : null;

  return (
    <div className="container">
      <h1>Gestion de Bibliothèque</h1>

      <AddBookForm onAdd={addBook} />

      <input
        type="text"
        placeholder="Rechercher par titre..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="search-bar"
      />

      <BookList
        books={books}
        searchQuery={searchQuery}
        selectedId={selectedId}
        onSelect={setSelectedId}
      />

      {selectedBook && (
        <BookDetail book={selectedBook} onToggleStatus={toggleStatus} />
      )}
    </div>
  );
};

export default App;
