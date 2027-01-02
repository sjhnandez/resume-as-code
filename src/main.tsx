import { StrictMode } from 'react'
import { flushSync } from 'react-dom'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/besley'
import '@fontsource-variable/instrument-sans'
import './index.css'
import App from './App'

// Drawn at once, not a moment later: browsers look for the section in a link, or for
// the place a visitor comes back to, as soon as the page has loaded.
flushSync(() => {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
})

// Links on the page glide to their section. Arriving at one from elsewhere should not,
// so gliding starts with the first click.
window.addEventListener(
  'click',
  () => document.documentElement.classList.add('motion-safe:scroll-smooth'),
  { capture: true, once: true },
)
