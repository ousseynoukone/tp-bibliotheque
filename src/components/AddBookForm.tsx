import { useState } from 'react';

interface AddBookFormProps {
  onAdd: (title: string, author: string) => void;
}

const AddBookForm = ({ onAdd }: AddBookFormProps) => {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !author.trim()) return;
    onAdd(title.trim(), author.trim());
    setTitle('');
    setAuthor('');
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
      <h3>Ajouter un livre</h3>
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        <input
          type="text"
          placeholder="Titre"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ padding: '6px', flex: 1, minWidth: '150px' }}
        />
        <input
          type="text"
          placeholder="Auteur"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          style={{ padding: '6px', flex: 1, minWidth: '150px' }}
        />
        <button type="submit" style={{ padding: '6px 16px' }}>
          Ajouter
        </button>
      </div>
    </form>
  );
};

export default AddBookForm;
