function SingleUserV2({ avatar_url, login, url }) {
  const navigate = () => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div
      className="bg-white rounded-2xl p-5 flex gap-4 items-start
                 shadow-sm transition-all duration-300
                 hover:-translate-y-1
                 hover:shadow-[0_10px_25px_-5px_rgba(37,99,235,0.35)]"
    >
      <img
        src={avatar_url}
        alt={login}
        className="w-16 h-16 rounded-full object-cover"
      />

      <div className="flex-1">
        <h3 className="text-lg font-semibold text-slate-800">{login}</h3>

        <p className="text-sm text-slate-500 mt-1">GitHub profile</p>

        <button
          onClick={navigate}
          className="mt-3 inline-flex items-center gap-2
                     px-4 py-2 rounded-lg
                     text-sm font-medium
                     text-white bg-blue-600
                     transition-colors
                     hover:bg-blue-700
                     focus:outline-none focus:ring-2
                     focus:ring-blue-500 focus:ring-offset-2"
        >
          GitHub
        </button>
      </div>
    </div>
  );
}

export default SingleUserV2;
