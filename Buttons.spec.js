import { test, expect } from '@playwright/test'
test('Buttons', async ({ page }) => {

    await page.goto('https://letcode.in/button')

    const location = await page.locator('#position')
    const locate = await location.boundingBox()
    await console.log('x:', locate.x);
    await console.log('y:', locate.y);

    await page.waitForTimeout(2000)

    const colorButton = await page.locator('#color')
    const Button = await colorButton.evaluate(el => getComputedStyle(el).backgroundColor)
    await console.log('colorbackgroundButton:', Button)

    await page.waitForTimeout(2000)

    const HWbutton = await page.locator('#property')
    const button = await HWbutton.boundingBox()
    await console.log('height and weight:', button)

    await page.waitForTimeout(2000)

    const confirmButton = await page.locator("button[title='Disabled button']")
    const disable = await confirmButton.isDisabled()
    await console.log('Is disable button:', disable)

    await page.waitForTimeout(2000)
    const btn = await page.getByText(' Button Hold!')
    await btn.hover()
    await page.mouse.down()
    await page.waitForTimeout(2000)
    await page.mouse.up()

    await page.waitForTimeout(2000)

    const homebutton = await page.locator('#home')
    await homebutton.click()

})