const menuButton = document.querySelector('.toolbar button')
const menu = document.getElementById('menu')
const pages = document.querySelectorAll('nav a')
const defaultItem = document.querySelector('[aria-current="page"]')

function setExpanded(open) {
  menuButton.setAttribute('aria-expanded', String(open))
  menu.classList.toggle('expanded',open)
}
function syncPage() {
  const selected = Array.from(pages).find(a => a.hash && a.hash === location.hash) || defaultItem
  for (const item of pages) item.removeAttribute('aria-current')
  selected.setAttribute('aria-current',selected.hash ? 'location' : 'page')
}
menuButton.addEventListener('click', () => setExpanded(!menu.classList.contains('expanded')))
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.classList.contains('expanded')) {
    setExpanded(false)
    menuButton.focus()
  }
})
document.addEventListener('click', e => {
  if (!menuButton.contains(e.target)) setExpanded(false)
})
window.addEventListener('hashchange',syncPage)
syncPage()
