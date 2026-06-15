'use client';

export default function ProductList({ products, loading, onEdit, onDelete }) {
  return (
    <div className="border border-slate-200 rounded-xl overflow-hidden bg-white shadow-sm">
      <div className="bg-slate-50 px-4 py-2 border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-500">
        Stored Products ({products.length})
      </div>

      {loading ? (
        <div className="p-6 text-center text-sm text-slate-400">Loading directory data...</div>
      ) : products.length === 0 ? (
        <div className="p-8 text-center text-sm text-slate-400">No items available. Add one above!</div>
      ) : (
        <div className="divide-y divide-slate-100">
          {products.map(p => (
            <div key={p.id} className="flex justify-between items-center px-4 py-3.5 hover:bg-slate-50/60 transition">
              <div>
                <p className="font-semibold text-slate-900 text-sm">{p.name}</p>
                <p className="text-xs font-mono text-slate-500">${Number(p.price).toFixed(2)}</p>
              </div>
              <div className="flex gap-4 text-xs font-medium">
                <button 
                  onClick={() => onEdit(p)} 
                  className="text-indigo-600 hover:text-indigo-900 transition"
                >
                  Edit
                </button>
                <button 
                  onClick={() => onDelete(p.id)} 
                  className="text-red-500 hover:text-red-700 transition"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}