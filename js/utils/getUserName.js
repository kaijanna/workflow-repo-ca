export function getUserName() {
  const userData = window.localStorage.getItem("user");

  if (!userData) {
    return null;
  }

  const user = JSON.parse(userData);

  if (user && user.name) {
    return user.name;
  }

  return null;
}
