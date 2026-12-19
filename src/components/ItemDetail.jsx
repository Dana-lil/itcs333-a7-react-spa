// Detail view for one selected item.
export default function ItemDetail({ item, onBack }) {
  const hasPrice = typeof item.price === 'number';

  return (
    <section>
      <h2>{item.name}</h2>
      <p>ID: {item.id}</p>
      <p>Price: {hasPrice ? `$${item.price.toFixed(2)}` : 'not set'}</p>
      <button type="button" onClick={onBack}>
        Back to list
      </button>
    </section>
  );
}
