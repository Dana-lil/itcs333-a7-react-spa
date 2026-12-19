import { useState } from 'react';

// Add form: validates that the name is not empty, then calls onAdd.
export default function AddItemForm({ onAdd }) {
  const [name, setName] = useState('');
  const [validation, setValidation] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const trimmed = name.trim();

    if (trimmed === '') {
      setValidation('Name is required.');
      return; // block the POST
    }

    setValidation('');
    setSubmitting(true);
    try {
      await onAdd({ name: trimmed });
      setName('');
    } catch (err) {
      setValidation(`Could not add the item: ${err.message}`);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h2>New item</h2>
      <label htmlFor="item-name">Name</label>{' '}
      <input
        id="item-name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        aria-invalid={validation !== ''}
      />{' '}
      <button type="submit" disabled={submitting}>
        Add item
      </button>
      {validation && <p style={{ color: 'crimson' }}>{validation}</p>}
    </form>
  );
}
