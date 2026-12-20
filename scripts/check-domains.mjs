// Checks that every address we own ends up at https://iguanadenstudios.com by
// permanent redirect, with the path and query kept. Run after launch or any DNS
// change: npm run check:domains
const HOME = 'https://iguanadenstudios.com'
const PATH = '/some/page?from=check'
const MAX_HOPS = 4

const hosts = ['com', 'net', 'ai'].flatMap((tld) => [
  `iguanadenstudios.${tld}`,
  `www.iguanadenstudios.${tld}`,
])
const starts = hosts.flatMap((host) => [`http://${host}`, `https://${host}`])

async function check(start) {
  let url = start + PATH
  for (let hop = 0; hop <= MAX_HOPS; hop++) {
    let response
    try {
      response = await fetch(url, { redirect: 'manual', signal: AbortSignal.timeout(10_000) })
    } catch (error) {
      return `can't connect to ${url} (${error.cause?.code ?? error.name})`
    }
    await response.body?.cancel()

    const location = response.headers.get('location')
    if (response.status < 300 || response.status > 399 || !location) {
      if (url === HOME + PATH) return null
      if (new URL(url).origin === HOME) return `reaches the site but loses the path: ${url}`
      return `stops at ${url} with status ${response.status}`
    }
    if (response.status !== 301 && response.status !== 308) {
      return `${url} uses a temporary redirect (${response.status})`
    }
    url = new URL(location, url).href
  }
  return `more than ${MAX_HOPS} redirects`
}

const problems = await Promise.all(starts.map(check))
starts.forEach((start, i) => console.log(`${problems[i] ? 'FAIL' : 'ok  '}  ${start}${problems[i] ? `: ${problems[i]}` : ''}`))

try {
  const html = await (await fetch(HOME, { signal: AbortSignal.timeout(10_000) })).text()
  const live = html.includes(`<link rel="canonical" href="${HOME}/"`)
  console.log(`${live ? 'ok  ' : 'FAIL'}  the portfolio is live at ${HOME}`)
  if (!live) problems.push('not live')
} catch {
  console.log(`FAIL  the portfolio is live at ${HOME}`)
  problems.push('not live')
}

process.exitCode = problems.some(Boolean) ? 1 : 0
