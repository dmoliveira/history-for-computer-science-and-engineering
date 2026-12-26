// Only the downloadable edition supplies a public root and inline captions.
export const courseHome = document.documentElement.dataset.courseHome
export function shareURL() {
  return courseHome ? courseHome + location.hash : location.href
}
export function captionURL(id: string) {
  const inline = document.getElementById('captions-' + id)?.textContent
  return inline ? 'data:text/vtt;base64,' + inline : './media/' + id + '.vtt'
}

export function download(content: string, name: string, type: string) {
  const url = URL.createObjectURL(new Blob([content], { type }))
  const link = document.createElement('a')
  link.href = url
  link.download = name
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 3000)
}
