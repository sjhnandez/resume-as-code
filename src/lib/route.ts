export type PageId = 'home' | 'lupa'

// The site has two pages, so it has no router: nginx answers every unknown path
// with index.html, and this decides which page that is. Anything but the case
// study is the profile, as before.
export function pageFor(pathname: string): PageId {
  return /^\/lupa\/?$/.test(pathname) ? 'lupa' : 'home'
}
