import './style.css'

const navbar = document.getElementById('navbar')
const menuToggle = document.getElementById('menu-toggle')
const navLinks = document.getElementById('nav-links')

function setMenu(open) {
  navLinks.classList.toggle('is-open', open)
  menuToggle.setAttribute('aria-expanded', String(open))
  menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu')
}

menuToggle.addEventListener('click', () => {
  setMenu(!navLinks.classList.contains('is-open'))
})

navLinks.addEventListener('click', (event) => {
  if (event.target instanceof Element && event.target.closest('a')) {
    setMenu(false)
  }
})

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navLinks.classList.contains('is-open')) {
    setMenu(false)
    menuToggle.focus()
  }
})

document.addEventListener('click', (event) => {
  if (
    navLinks.classList.contains('is-open') &&
    !navLinks.contains(event.target) &&
    !menuToggle.contains(event.target)
  ) {
    setMenu(false)
  }
})

function onScroll() {
  navbar.classList.toggle('is-scrolled', window.scrollY > 8)
}

window.addEventListener('scroll', onScroll, { passive: true })
onScroll()

// FAQ accordion
const triggers = document.querySelectorAll('.faq-trigger')

triggers.forEach((trigger) => {
  trigger.addEventListener('click', () => {
    const expanded = trigger.getAttribute('aria-expanded') === 'true'
    triggers.forEach((other) => {
      const panel = document.getElementById(other.getAttribute('aria-controls'))
      other.setAttribute('aria-expanded', 'false')
      panel.hidden = true
    })
    if (!expanded) {
      trigger.setAttribute('aria-expanded', 'true')
      document.getElementById(trigger.getAttribute('aria-controls')).hidden = false
    }
  })
})

// Waitlist form (demo only — nothing is sent or stored)
const form = document.getElementById('waitlist-form')
const success = document.getElementById('form-success')
const successReset = document.getElementById('success-reset')
const nameInput = document.getElementById('name')
const emailInput = document.getElementById('email')

function setError(input, message) {
  const error = document.getElementById(`${input.id}-error`)
  error.textContent = message
  if (message) {
    input.setAttribute('aria-invalid', 'true')
  } else {
    input.removeAttribute('aria-invalid')
  }
}

function validateName() {
  const value = nameInput.value.trim()
  if (!value) {
    setError(nameInput, 'Please enter your name.')
    return false
  }
  setError(nameInput, '')
  return true
}

function validateEmail() {
  const value = emailInput.value.trim()
  if (!value) {
    setError(emailInput, 'Please enter your email.')
    return false
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    setError(emailInput, 'Please enter a valid email address.')
    return false
  }
  setError(emailInput, '')
  return true
}

nameInput.addEventListener('input', () => {
  if (nameInput.getAttribute('aria-invalid') === 'true') validateName()
})
emailInput.addEventListener('input', () => {
  if (emailInput.getAttribute('aria-invalid') === 'true') validateEmail()
})

form.addEventListener('submit', (event) => {
  event.preventDefault()
  const nameOk = validateName()
  const emailOk = validateEmail()
  if (!nameOk || !emailOk) {
    const firstInvalid = !nameOk ? nameInput : emailInput
    firstInvalid.focus()
    return
  }
  const firstName = nameInput.value.trim().split(/\s+/)[0]
  document.getElementById('success-name').textContent = firstName
  form.hidden = true
  document.querySelector('.waitlist-copy').hidden = true
  success.hidden = false
  success.setAttribute('tabindex', '-1')
  success.focus()
})

successReset.addEventListener('click', () => {
  form.reset()
  form.hidden = false
  document.querySelector('.waitlist-copy').hidden = false
  success.hidden = true
  nameInput.focus()
})

// Scroll reveal
const revealElements = document.querySelectorAll('.reveal')

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  )
  revealElements.forEach((el) => observer.observe(el))
} else {
  revealElements.forEach((el) => el.classList.add('is-visible'))
}
