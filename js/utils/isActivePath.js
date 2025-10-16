export function isActivePath(currentPath, href) {
  if (!currentPath || !href) {
    return false;
  }

  if (currentPath === "/" && href === "/") {
    return true;
  }

  if (currentPath === "/index.html" && href === "/") {
    return true;
  }

  if (currentPath === "/" && href === "/index.html") {
    return true;
  }

  if (currentPath === href) {
    return true;
  }

  if (currentPath.includes(href)) {
    return true;
  }

  return false;
}
