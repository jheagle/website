const fs = require('fs')
const os = require('os')
const path = require('path')
const sharp = require('sharp')
const media = require('../../scripts/media/media.cjs')

describe('media', () => {
  let dir
  beforeEach(() => { dir = fs.mkdtempSync(path.join(os.tmpdir(), 'media-test-')) })
  afterEach(() => fs.rmSync(dir, { recursive: true, force: true }))

  test('registers each cover once, sized from the file, and forgets one that is gone', async () => {
    const assetsDir = path.join(dir, 'assets')
    const databasePath = path.join(dir, 'media/')
    const cover = path.join(assetsDir, media.coversFolder, 'the-last-wish.webp')
    fs.mkdirSync(path.dirname(cover), { recursive: true })
    await sharp({ create: { width: 40, height: 60, channels: 3, background: '#c33' } }).webp().toFile(cover)
    expect(await media.registerCovers({ databasePath, assetsDir })).toBe(1)
    expect(await media.registerCovers({ databasePath, assetsDir })).toBe(1)
    const rows = await media.readMedia(databasePath)
    expect([...rows.keys()]).toEqual([media.coverId('the-last-wish')])
    expect(rows.get('cover-the-last-wish')).toMatchObject({ key: 'img/books/the-last-wish.webp', width: 40, height: 60 })

    fs.rmSync(cover)
    expect(await media.registerCovers({ databasePath, assetsDir })).toBe(0)
    expect((await media.readMedia(databasePath)).size).toBe(0)
  })
})
