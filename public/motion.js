const video = document.querySelector('video')
const button = document.querySelector('.motion')
const logos = document.querySelectorAll('[data-motion]')
const reduced = matchMedia('(prefers-reduced-motion: reduce), (prefers-reduced-data: reduce)')
const network = navigator.connection

for (const logo of logos) logo.dataset.still = logo.src

function update() {
  const playing = !video.paused && !video.error
  button.textContent = playing ? 'Pause animation' : 'Play animation'
  button.classList.toggle('playing', playing)
  for (const logo of logos) logo.src = playing ? logo.dataset.motion : logo.dataset.still
}

function play() {
  if (!video.src) video.src = video.dataset.src
  video.play().catch(update)
}

function followPreferences() {
  if (reduced.matches || network?.saveData) {
    video.pause()
    video.removeAttribute('src')
    video.load()
    update()
  } else {
    play()
  }
}

button.addEventListener('click', () => video.paused ? play() : video.pause())
video.addEventListener('playing', update)
video.addEventListener('pause', update)
video.addEventListener('error', () => {
  update()
  button.hidden = true
})
reduced.addEventListener('change', followPreferences)
network?.addEventListener('change', () => {
  if (network.saveData) followPreferences()
})
button.hidden = false
followPreferences()
