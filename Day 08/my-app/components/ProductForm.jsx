'use client';

export default function ProductForm({ form, setForm, onSubmit }) {
  return (
    <form 
      onSubmit={onSubmit} 
      className="flex flex-col sm:flex-row gap-2 bg-slate-50 p-4 rounded-xl border border-slate-200 shadow-sm"
    >
      <input 
        type="text" 
        placeholder="Product Name" 
        value={form.name} 
        required
        onChange={e => setForm({ ...form, name: e.target.value })}
        className="flex-1 px-3 py-2 border rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
      />
      <input 
        type="number" 
        placeholder="Price" 
        value={form.price} 
        required 
        step="0.01"
        onChange={e => setForm({ ...form, price: e.target.value })}
        className="w-full sm:w-28 px-3 py-2 border rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
      />
      <div className="flex gap-1">
        <button 
          type="submit" 
          className="flex-1 sm:flex-none bg-indigo-600 hover:bg-indigo-700 text-white text-sm px-5 py-2 rounded-lg font-medium shadow-sm transition"
        >
          {form.id ? 'Save' : 'Add'}
        </button>
        {form.id && (
          <button 
            type="button" 
            onClick={() => setForm({ id: '', name: '', price: '' })} 
            className="bg-slate-200 hover:bg-slate-300 text-slate-700 text-sm px-3 py-2 rounded-lg transition"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}