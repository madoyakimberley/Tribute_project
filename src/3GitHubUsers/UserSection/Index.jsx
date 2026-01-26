import SingleUserV2 from "./SingleUserV2";
import users from "../user.json";

function GithubUsers() {
  function toMap(item) {
    return (
      <SingleUserV2
        key={item.id}
        avatar_url={item.avatar_url}
        url={item.html_url}
        login={item.login}
      />
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {users.map(toMap)}
      </div>
    </div>
  );
}

export default GithubUsers;
