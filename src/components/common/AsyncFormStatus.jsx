export default function AsyncFormStatus({ error, success, onRetry, retryLabel = "Try again" }) {
  if (!error && !success) return null;
  if (error) return <div role="alert" aria-live="assertive" className="p-3 mb-4 bg-red-50 border border-red-200 rounded-md"><p className="text-red-600 text-sm">{error}</p>{onRetry && <button type="button" onClick={onRetry} className="mt-2 rounded border border-red-300 px-3 py-1 text-sm text-red-700 focus-visible:ring-2 focus-visible:ring-red-500">{retryLabel}</button>}</div>;
  return <div role="status" aria-live="polite" className="p-3 mb-4 bg-green-50 border border-green-200 rounded-md"><p className="text-green-600 text-sm">{success}</p></div>;
}
