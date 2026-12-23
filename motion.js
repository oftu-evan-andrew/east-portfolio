// Small touches of movement. The site works fully without this file.
const calm = matchMedia('(prefers-reduced-motion: reduce)')

// Play an element's animation each time it scrolls into view. Each one stops by itself within 5 seconds.
const watcher = new IntersectionObserver(entries => {
  for (const { target, isIntersecting } of entries) target.classList.toggle('playing', isIntersecting)
}, { threshold: 0.4 })
document.querySelectorAll('[data-play]').forEach(el => watcher.observe(el))

// Mascots hop when pointed at or tapped.
document.querySelectorAll('.hops').forEach(el => {
  const hop = () => { if (!calm.matches) el.classList.add('hopping') }
  el.addEventListener('pointerenter', hop)
  el.addEventListener('pointerdown', hop)
  el.addEventListener('animationend', e => { if (e.animationName === 'hop') el.classList.remove('hopping') })
})

// The big mascot looks at the pointer.
const face = document.querySelector('.watching')
if (face) {
  const eyes = [...face.querySelectorAll('.eye')].map(eye => {
    const [white, pupil] = eye.children
    const at = (el, name) => Number(el.getAttribute(name))
    return { white, pupil, restX: at(pupil, 'cx') - at(white, 'cx'), restY: at(pupil, 'cy') - at(white, 'cy') }
  })
  let next = null
  addEventListener('pointermove', e => {
    if (calm.matches) return
    if (!next) requestAnimationFrame(() => {
      for (const { white, pupil, restX, restY } of eyes) {
        const box = white.getBoundingClientRect()
        const dx = next.x - (box.left + box.width / 2), dy = next.y - (box.top + box.height / 2)
        const far = Math.hypot(dx, dy) || 1, reach = Math.min(12, far / 8)
        pupil.style.transform = `translate(${dx / far * reach - restX}px, ${dy / far * reach - restY}px)`
      }
      next = null
    })
    next = { x: e.clientX, y: e.clientY }
  }, { passive: true })
}

// A made-up order that visitors can move along, like in the real app.
const order = document.querySelector('.order')
if (order) {
  const steps = [['Pending', 'Mark as confirmed'], ['Confirmed', 'Mark as delivered'], ['Delivered', 'Start again']]
  const status = order.querySelector('.status'), button = order.querySelector('button')
  let step = 0
  button.addEventListener('click', () => {
    step = (step + 1) % steps.length
    status.textContent = steps[step][0]
    status.dataset.step = step
    button.textContent = steps[step][1]
    status.classList.remove('changed'); void status.offsetWidth; status.classList.add('changed')
  })
  order.hidden = false
}
