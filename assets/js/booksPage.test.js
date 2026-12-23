const fs = require('fs')
const path = require('path')

describe('/books/, which moved to evanget.fit', () => {
  const html = fs.readFileSync(path.join(__dirname, '../../books/index.html'), 'utf8')

  test('forwards an old link with its topics and book', () => {
    const script = html.match(/<script>([\s\S]*?)<\/script>/)[1]
    const location = { search: '?show=nsfw', hash: '#the-last-wish', replace: jest.fn() }
    // eslint-disable-next-line no-new-func
    new Function('location', script)(location)
    expect(location.replace).toHaveBeenCalledWith('https://evanget.fit/books/?show=nsfw#the-last-wish')
  })

  test('works without JavaScript, and stays out of search results', () => {
    expect(html).toContain("<meta http-equiv='refresh' content='1; url=https://evanget.fit/books/'>")
    expect(html).toContain("<a href='https://evanget.fit/books/'>")
    expect(html).toContain("<meta name='robots' content='noindex'>")
  })
})
