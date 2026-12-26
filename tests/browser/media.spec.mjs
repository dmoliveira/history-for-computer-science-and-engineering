import { test, expect, goto, button } from './fixtures.mjs'
import { films, eras, transcripts } from '../../src/content/index.ts'

test('All three films play, display timed captions, and include a full text alternative', async ({
  page,
}) => {
  await goto(page, 'media')
  for (const film of films) {
    await page.locator('.film-grid button').filter({ hasText: film.title }).click()
    const video = page.locator('dialog video')
    await expect(video).toBeVisible()
    await video.evaluate(async (el) => {
      el.muted = true
      await el.play()
    })
    await expect.poll(() => video.evaluate((el) => el.currentTime)).toBeGreaterThan(0)
    const captions = button(page, 'English captions')
    await expect(captions).toBeVisible()
    if ((await captions.getAttribute('aria-pressed')) !== 'true') await captions.click()
    await expect.poll(() => video.evaluate((el) => el.textTracks[0]?.mode)).toBe('showing')
    await expect
      .poll(() => video.evaluate((el) => el.textTracks[0]?.cues?.length || 0))
      .toBeGreaterThan(2)
    const media = await video.evaluate((el) => {
      el.pause()
      const track = el.textTracks[0]
      const cues = Array.from(track.cues)
      return {
        duration: el.duration,
        height: el.videoHeight,
        width: el.videoWidth,
        language: track.language,
        valid: cues.every(
          (c, i) =>
            c.endTime > c.startTime &&
            (!i || c.startTime >= cues[i - 1].endTime) &&
            c.endTime <= el.duration + 0.1,
        ),
      }
    })
    expect(media).toMatchObject({ width: 1280, height: 720, language: 'en', valid: true })
    const [mm, ss] = film.duration.split(':').map(Number)
    expect(Math.abs(media.duration - (mm * 60 + ss))).toBeLessThan(1)
    await captions.click()
    await expect(captions).toHaveAttribute('aria-pressed', 'false')
    await expect.poll(() => video.evaluate((el) => el.textTracks[0].mode)).toBe('disabled')
    await captions.click()
    await expect(captions).toHaveAttribute('aria-pressed', 'true')
    await page.locator('dialog summary').click()
    await expect(page.locator('dialog details')).toContainText(transcripts[film.id])
    await page.keyboard.press('Escape')
    await expect(page.getByRole('dialog')).toHaveCount(0)
  }
})

test('Each era has playable narration and an accessible transcript', async ({ page }) => {
  await goto(page, 'media')
  await expect(page.locator('audio')).toHaveCount(8)
  for (const [index, era] of eras.entries()) {
    const box = page.locator('.audio-box').nth(index)
    const duration = await box.locator('audio').evaluate(async (audio) => {
      audio.muted = true
      await audio.play()
      audio.pause()
      return audio.duration
    })
    expect(duration).toBeGreaterThan(10)
    await box.locator('summary').click()
    await expect(box.locator('details p')).toHaveText(transcripts[era.id])
  }
})

test('The cover player closes and gives focus back to the play button', async ({ page }) => {
  await goto(page)
  const launcher = button(page, /Watch intro/)
  await launcher.focus()
  await launcher.press('Enter')
  await expect(page.locator('dialog video')).toBeVisible()
  await button(page, 'Close dialog').click()
  await expect(launcher).toBeFocused()
})
