export function driveUrls(value: string) {
  const url = new URL(value)
  const id =
    url.pathname.match(/^\/file\/(?:u\/\d+\/)?d\/([\w-]+)(?:\/|$)/)?.[1] ??
    (['/open', '/uc'].includes(url.pathname) ? url.searchParams.get('id') : null)
  if (url.origin !== 'https://drive.google.com' || !id || !/^[\w-]+$/.test(id)) {
    throw new Error('Expected a Google Drive file sharing URL')
  }
  const resource = url.searchParams.get('resourcekey')
  const query = resource ? '?resourcekey=' + encodeURIComponent(resource) : ''
  const base = 'https://drive.google.com/file/d/' + id
  return { preview: base + '/preview' + query, view: base + '/view' + query }
}
