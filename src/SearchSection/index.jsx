function SearchSection({ value, onChange, onSubmit, onClear }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit?.();
  };

  return (
    <section className="mb-8">
      <div className="bg-white/80 backdrop-blur rounded-2xl p-5 shadow-sm border border-slate-100">
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-3 sm:flex-row sm:items-center"
        >
          <div className="flex-1">
            <label className="text-sm font-medium text-slate-700">
              Search GitHub users
            </label>

            <div className="mt-2 relative">
              <input
                value={value}
                onChange={(e) => onChange?.(e.target.value)}
                placeholder="e.g. torvalds"
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3
                           text-slate-800 placeholder:text-slate-400
                           outline-none transition
                           focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hidden sm:inline">
                Enter ↵
              </span>
            </div>
          </div>

          <div className="flex gap-2 sm:self-end">
            <button
              type="submit"
              disabled={!value.trim()}
              className="inline-flex items-center justify-center gap-2
                         px-5 py-3 rounded-xl text-sm font-medium
                         text-white bg-blue-600 transition
                         hover:bg-blue-700
                         disabled:opacity-50 disabled:cursor-not-allowed
                         focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              Search
            </button>

            <button
              type="button"
              onClick={onClear}
              disabled={!value}
              className="inline-flex items-center justify-center
                         px-5 py-3 rounded-xl text-sm font-medium
                         text-slate-700 bg-slate-100 transition
                         hover:bg-slate-200
                         disabled:opacity-50 disabled:cursor-not-allowed
                         focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2"
            >
              Clear
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

export default SearchSection;
