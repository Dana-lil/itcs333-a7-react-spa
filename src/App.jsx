// ITCS333 A7 — root component.
// The API base is /api/items (mocked in tests and in dev via src/mocks).
import { useCallback, useEffect, useState } from 'react';
import { fetchItems, createItem } from './api.js';
import Loading from './components/Loading.jsx';
import ErrorMessage from './components/ErrorMessage.jsx';
import ItemList from './components/ItemList.jsx';
import ItemDetail from './components/ItemDetail.jsx';
import AddItemForm from './components/AddItemForm.jsx';

export default function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selected, setSelected] = useState(null);

  const loadItems = useCallback((signal) => {
    setLoading(true);
    setError(null);
    fetchItems(signal)
      .then((data) => setItems(data))
      .catch((err) => {
        if (err.name !== 'AbortError') setError(err.message);
      })
      .finally(() => {
        if (!signal || !signal.aborted) setLoading(false);
      });
  }, []);

  // Fetch the list once when the app first loads
  useEffect(() => {
    const controller = new AbortController();
    loadItems(controller.signal);
    return () => controller.abort();
  }, [loadItems]);

  // POST the new item, then update the list with the saved item
  async function handleAdd(newItem) {
    const saved = await createItem(newItem);
    setItems((current) => [...current, saved]);
  }

  let content;
  if (loading) {
    content = <Loading />;
  } else if (error) {
    content = <ErrorMessage message={error} onRetry={() => loadItems()} />;
  } else if (selected) {
    content = <ItemDetail item={selected} onBack={() => setSelected(null)} />;
  } else {
    content = (
      <>
        <ItemList items={items} onSelect={setSelected} />
        <AddItemForm onAdd={handleAdd} />
      </>
    );
  }

  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', maxWidth: 600, margin: '2rem auto' }}>
      <h1>Items</h1>
      {content}
    </div>
  );
}
