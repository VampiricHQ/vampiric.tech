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

// Omarchy pairs the visible wallpaper, its preview loop and the CLI command.
// Without JavaScript the thumbnails still link to the individual images.
const scenes = [...document.querySelectorAll('[data-scene]')]
if (scenes.length) {
  const controls = document.querySelector('.strip-heading div')
  const title = document.querySelector('.scene-command strong')
  const command = document.querySelector('.scene-command code')
  const files = scenes.map(link => document.getElementById(`files-${link.dataset.scene}`))
  let index = 0

  function showCommand() {
    const mode = video.paused || video.error ? 'still' : 'loop'
    command.textContent = `vampiric-theme ${scenes[index].dataset.scene} ${mode}`
  }

  function select(next) {
    scenes[index].removeAttribute('aria-current')
    files[index].hidden = true
    index = (next + scenes.length) % scenes.length
    files[index].hidden = false
    const link = scenes[index]
    link.setAttribute('aria-current', 'true')
    link.scrollIntoView({ block: 'nearest', inline: 'nearest' })
    const playing = !video.paused
    video.removeAttribute('src')
    video.poster = link.href
    video.dataset.src = link.dataset.video
    video.setAttribute('aria-label', link.dataset.description)
    video.load()
    title.textContent = link.textContent.trim()
    button.hidden = false
    showCommand()
    if (playing) play()
  }

  const copy = document.querySelector('.review button')
  if (navigator.clipboard) {
    copy.hidden = false
    copy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(document.querySelector('#install pre').textContent)
        copy.textContent = 'Copied'
      } catch {
        copy.textContent = 'Select text to copy'
      }
      setTimeout(() => { copy.textContent = 'Copy commands' }, 2000)
    })
  }
  scenes[0].setAttribute('aria-current', 'true')
  files[0].hidden = false
  for (const [i, link] of scenes.entries()) {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return
      event.preventDefault()
      if (index !== i) select(i)
    })
  }
  controls.hidden = false
  controls.firstElementChild.addEventListener('click', () => select(index - 1))
  controls.lastElementChild.addEventListener('click', () => select(index + 1))
  for (const event of ['playing', 'pause', 'emptied', 'error']) video.addEventListener(event, showCommand)
}
