// Shown when the API request fails.
export default function ErrorMessage({ message, onRetry }) {
  return (
    <div role="alert" style={{ color: 'crimson' }}>
      <p>Error: failed to load items. {message}</p>
      {onRetry && (
        <button type="button" onClick={onRetry}>
          Try again
        </button>
      )}
    </div>
  );
}
