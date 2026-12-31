import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { entries } from "../lib/nav";
test("case, graph, decision, local search", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => {
    console.log(e);
    errors.push(e.message);
  });
  await page.goto("./");
  await page.screenshot({ path: "reports/desktop.png" });
  await page.locator(".openbook").click();
  await page.getByText("只买了 800 章").click();
  await expect(page.locator("#part1")).toContainText("少买了两百章");
  await page.getByRole("button", { name: "新书来自另一模型" }).click();
  await expect(page.locator("#part3")).toContainText("从未用这部小说训练");
  await page.getByText("还要查授权").click();
  await page.getByText("展开论证地图", { exact: false }).click();
  await expect(page.locator("aside")).toContainText("数据集中");
  await page.getByText("仅争议", { exact: true }).click();
  await page.getByText("列表视图").click();
  await page.goto("typology/");
  await page.waitForLoadState("networkidle");
  for (const t of ["否", "否", "是", "是", "是"]) {
    await page.getByRole("button", { name: t, exact: true }).click();
  }
  await expect(page.locator(".work")).toContainText("候选情形");
  await page.getByLabel("搜索与目录").click();
  await page.getByLabel("关键词").fill("稀释");
  await expect(page.getByText("搜索结果")).toBeVisible({ timeout: 6000 });
  await page.locator(".dialog a.row").first().click();
  await expect(page).toHaveURL(
    /market-dilution|three-step|argument|thesis|questions|glossary|bibliography|cases|evidence|typology/,
  );
  expect(errors).toEqual([]);
});
test("responsive and accessibility", async ({ page }) => {
  let fail: string[] = [];
  for (const slug of ["", ...entries.map(([s]) => s)]) {
    await page.goto(slug ? slug + "/" : "./");
    for (const width of [390, 1360]) {
      await page.setViewportSize({ width, height: 850 });
      if (!slug || slug === "argument")
        await page.screenshot({
          path: "reports/" + (slug || "home") + width + ".png",
        });
      if (
        await page.evaluate(
          () => document.documentElement.scrollWidth > innerWidth,
        )
      )
        fail.push(slug + " overflow " + width);
    }
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    for (const v of results.violations)
      fail.push(slug + " " + v.id + " " + v.nodes[0].html.slice(0, 100));
  }
  expect(fail).toEqual([]);
});
test("展厅内对读与返回故事", async ({ page }) => {
  await page.goto("cases/");
  await expect(page.locator(".museum article")).toHaveCount(7);
  await page.locator('.shelves a[href="#openai"]').click();
  await page.locator("#openai summary").click();
  await expect(page.locator("#openai details p")).toBeVisible();
  await page.locator("#openai .pair").click();
  await expect(page).toHaveURL(/#K3$/);
  await page.locator(".museum > .pair").click();
  await expect(page).toHaveURL(/#part3$/);
});
