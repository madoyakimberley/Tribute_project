import { useMemo, useState } from "react";
import SearchSection from "../SearchSection";
import SingleUserV2 from "../3GitHubUsers/UserSection/SingleUserV2";
import users from "../3GitHubUsers/user.json";
import StateNumber from "../LearningSection/StateNumber";
import Colors from "../LearningSection/Colors/Index";

function GithubUsers() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredUsers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return users;
    return users.filter((u) => (u.login || "").toLowerCase().includes(q));
  }, [searchQuery]);

  const handleClear = () => setSearchQuery("");

  return (
    <div className="relative min-h-screen bg-slate-50 overflow-hidden">
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0
                   bg-[radial-gradient(circle_at_top_left,rgba(37,99,235,0.18),transparent_45%),
                       radial-gradient(circle_at_bottom_right,rgba(37,99,235,0.18),transparent_45%)]"
      />

      <div className="relative max-w-6xl mx-auto px-6 py-8">
        <h1 className="text-3xl font-semibold text-slate-800 mb-6">Users</h1>
        <StateNumber />
        <Colors />
        <SearchSection
          value={searchQuery}
          onChange={setSearchQuery} // LIVE filter while typing
          onClear={handleClear}
          onSubmit={() => {}} // optional, can remove Search button if you want
        />

        <p className="text-sm text-slate-500 mb-4">
          Showing <span className="font-medium">{filteredUsers.length}</span> of{" "}
          <span className="font-medium">{users.length}</span>
        </p>

        {filteredUsers.length === 0 ? (
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <p className="text-slate-600">No users match “{searchQuery}”.</p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredUsers.map((item) => (
              <SingleUserV2
                key={item.id}
                avatar_url={item.avatar_url}
                url={item.html_url}
                login={item.login}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default GithubUsers;
