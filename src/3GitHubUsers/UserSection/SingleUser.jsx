function SingleUser() {
  const user = {
    login: "mojombo",
    id: 1,
    node_id: "MDQ6VXNlcjE=",
    avatar_url: "https://avatars.githubusercontent.com/u/1?v=4",
    gravatar_id: "",
    url: "https://api.github.com/users/mojombo",
    html_url: "https://github.com/mojombo",
    followers_url: "https://api.github.com/users/mojombo/followers",
    following_url:
      "https://api.github.com/users/mojombo/following{/other_user}",
    gists_url: "https://api.github.com/users/mojombo/gists{/gist_id}",
    starred_url: "https://api.github.com/users/mojombo/starred{/owner}{/repo}",
    subscriptions_url: "https://api.github.com/users/mojombo/subscriptions",
    organizations_url: "https://api.github.com/users/mojombo/orgs",
    repos_url: "https://api.github.com/users/mojombo/repos",
    events_url: "https://api.github.com/users/mojombo/events{/privacy}",
    received_events_url: "https://api.github.com/users/mojombo/received_events",
    type: "User",
    user_view_type: "public",
    site_admin: false,
  };

  console.log(user);
  console.log(user.avatar_url);
  console.log(user.login);

  return (
    <div>
      <div>
        <img src={user.avatar_url} />
      </div>

      <ul>
        <li>
          Name: <b>{user.login}</b>
        </li>
        <li>
          GitHub Url <b>{user.url}</b>
        </li>
      </ul>
    </div>
  );
}
export default SingleUser;
