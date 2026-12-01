const question = document.getElementById('question-view')
const formView = document.getElementById('form-view')
const confirmation = document.getElementById('confirmation-view')
const form = document.getElementById('feedback-form')
const summary = document.getElementById('feedback-summary')
function show(view) {
  for (const element of [question, formView, confirmation]) element.hidden = element !== view
  view.querySelector('h1').focus({ preventScroll: true })
  window.scrollTo({ top: 0 })
}
function openFeedback() { show(formView) }
document.getElementById('like-button').addEventListener('click', () => { window.location.assign('https://g.page/r/CWCXHDwQblEwEAE/review') })
document.getElementById('dislike-button').addEventListener('click', openFeedback)
document.getElementById('private-button').addEventListener('click', openFeedback)
for (const button of document.querySelectorAll('[data-back]')) button.addEventListener('click', () => show(question))
for (const button of document.querySelectorAll('[data-reset]')) button.addEventListener('click', () => { form.reset(); summary.replaceChildren(); show(question) })
form.addEventListener('submit', async event => {
  event.preventDefault()
  // Validate trimmed values before sending to Netlify Forms.
  const entries = [...new FormData(form).entries()]
  const trimmed = Object.fromEntries(entries.map(([key, value]) => [key, value.trim()]))
  for (const key of ['name', 'order', 'comments']) {
    const field = form.elements.namedItem(key)
    field.setCustomValidity(trimmed[key] ? '' : 'Please enter a few words, not only spaces.')
    if (!field.reportValidity()) return
  }
  const submit = form.querySelector('[type="submit"]')
  const error = document.getElementById('submit-error')
  error.hidden = true
  submit.disabled = true
  submit.textContent = 'Sending…'
  try {
    const response = await fetch('/thank-you.html', {
      method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(trimmed).toString()
    })
    if (!response.ok) throw new Error('Submission failed')
  } catch {
    error.textContent = 'Your message could not be sent. Please try again, or speak with the TMC team in the restaurant.'
    error.hidden = false
    return
  } finally {
    submit.disabled = false
    submit.textContent = 'Send feedback'
  }
  summary.replaceChildren()
  for (const [key, label] of [['name', 'Name'], ['contact', 'Contact'], ['order', 'Order'], ['comments', 'Feedback']]) {
    if (!trimmed[key]) continue
    const term = document.createElement('dt'); term.textContent = label
    const detail = document.createElement('dd'); detail.textContent = trimmed[key]
    summary.append(term, detail)
  }
  show(confirmation)
})
form.addEventListener('input', event => event.target.setCustomValidity(''))
if (new URLSearchParams(window.location.search).get('feedback') === 'private') openFeedback()
