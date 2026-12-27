import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { chromium } from "playwright";

const port = process.env.LAYOUT_CHECK_PORT ?? "3001";
const baseUrl = process.env.PRODUCTION_BASE_URL ?? `http://localhost:${port}`;
const shouldStartServer = !process.env.PRODUCTION_BASE_URL;
let server: ReturnType<typeof spawn> | undefined;

async function waitForServer(timeoutMs = 60_000): Promise<void> {
  const started = Date.now();
  while (Date.now() - started < timeoutMs) {
    try {
      const response = await fetch(baseUrl);
      if (response.ok) return;
    } catch {}
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  throw new Error(`Production server did not become ready at ${baseUrl}`);
}

const chromePaths = [
  String.raw`C:\Program Files\Google\Chrome\Application\chrome.exe`,
  String.raw`C:\Program Files (x86)\Google\Chrome\Application\chrome.exe`,
  String.raw`C:\Users\lenovo\AppData\Local\Google\Chrome\Application\chrome.exe`,
];

async function main(): Promise<void> {
  if (shouldStartServer) {
    server = spawn("npm.cmd", ["run", "start", "--", "-p", port], {
      cwd: process.cwd(),
      stdio: "ignore",
      detached: false,
      shell: true,
    });
  }

  await waitForServer();

  const executablePath = chromePaths.find((path) => existsSync(path));

  const browser = await chromium.launch({ executablePath, headless: true });
  const page = await browser.newPage();
  const failures: string[] = [];

  async function checkRoute(route: string, viewportWidth: number, viewportHeight: number): Promise<void> {
    await page.setViewportSize({ width: viewportWidth, height: viewportHeight });
    await page.goto(`${baseUrl}${route}`, { waitUntil: "networkidle" });

    const result = await page.evaluate((routeName) => {
      const overflow = document.documentElement.scrollWidth > document.documentElement.clientWidth;
      const isContactPage = routeName === "/contact";
      const details = document.querySelector(
        isContactPage ? ".contact-details" : '#contact [class*="contactCopy"]',
      );
      const form = document.querySelector(
        isContactPage ? ".contact-enquiry" : '#contact [class*="contactForm"]',
      );
      const layout = document.querySelector(".contact-layout");

      const detailsRect = details?.getBoundingClientRect();
      const formRect = form?.getBoundingClientRect();
      const overlap = Boolean(detailsRect && formRect && detailsRect.bottom > formRect.top + 1);

      const pills = [...document.querySelectorAll(".phone-action")].filter((pill) =>
        pill.closest(isContactPage ? ".contact-details" : "#contact"),
      );
      const pillFailures = pills.map((pill) => {
        const rect = pill.getBoundingClientRect();
        const style = getComputedStyle(pill);
        return {
          height: rect.height,
          whiteSpace: style.whiteSpace,
          text: pill.textContent?.trim() ?? "",
        };
      });

      const email = document.querySelector(isContactPage ? ".contact-email" : '#contact a[href^="mailto:"]');
      const emailRect = email?.getBoundingClientRect();
      const emailStyle = email ? getComputedStyle(email) : null;
      const emailLineHeight = emailStyle ? Number.parseFloat(emailStyle.lineHeight) : 0;
      const emailLines = emailRect && emailLineHeight ? emailRect.height / emailLineHeight : 0;

      const layoutColumns = layout ? getComputedStyle(layout).gridTemplateColumns : "";
      return {
        overflow,
        overlap,
        pillFailures,
        emailLines,
        layoutColumns,
        detailsRect: detailsRect ? { left: detailsRect.left, top: detailsRect.top, bottom: detailsRect.bottom } : null,
        formRect: formRect ? { left: formRect.left, top: formRect.top } : null,
      };
    }, route);

    if (result.overflow) failures.push(`${route} @ ${viewportWidth}px: horizontal overflow`);
    if (viewportWidth < 900 && result.overlap) failures.push(`${route} @ ${viewportWidth}px: details overlap form`);
    for (const pill of result.pillFailures) {
      if (pill.height < 44 || pill.height >= 60) failures.push(`${route} @ ${viewportWidth}px: pill height ${pill.height}px`);
      if (pill.whiteSpace !== "nowrap") failures.push(`${route} @ ${viewportWidth}px: pill text is not nowrap`);
    }
    if (viewportWidth < 900 && result.emailLines > 2.1) {
      failures.push(`${route} @ ${viewportWidth}px: email wraps more than once (${result.emailLines.toFixed(1)} lines)`);
    }

    if (viewportWidth >= 1024) {
      if (!result.detailsRect || !result.formRect || result.detailsRect.left >= result.formRect.left) {
        failures.push(`${route} @ ${viewportWidth}px: expected two-column contact layout`);
      }
    }
  }

  for (const width of [360, 390, 412, 768]) {
    await checkRoute("/contact", width, 844);
    await checkRoute("/", width, 844);
  }
  for (const width of [1024, 1440]) {
    await checkRoute("/contact", width, 900);
    await checkRoute("/", width, 900);
  }

  await browser.close();
  if (failures.length) {
    throw new Error(`Layout regression checks failed:\n- ${failures.join("\n- ")}`);
  }
  console.log("Layout checks passed.");
}

main()
  .catch((error) => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  })
  .finally(() => {
    if (server?.pid) {
      spawn("taskkill", ["/pid", String(server.pid), "/t", "/f"], { stdio: "ignore" });
    }
  });
