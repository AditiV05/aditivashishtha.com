import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/Layout";
import { Reveal } from "@/components/Reveal";
import { SiteFooter } from "@/components/SiteFooter";

const TITLE = "My accessibility agent isn't allowed to grade its own homework.";

export const metadata: Metadata = {
  title: TITLE,
  description:
    "How a11y Agent verifies its accessibility fixes in three tiers, what a green axe re-scan does and doesn't prove, and why I threw away a higher score.",
  openGraph: {
    images: ["/og-share.png"],
    title: TITLE,
    description:
      "Three verification tiers, an honest denominator, and the higher score I threw away.",
    url: "https://aditivashishtha.com/writing/a11y-agent-verification",
    siteName: "Aditi Vashishtha",
    type: "article",
    publishedTime: "2026-12-30",
  },
  twitter: {
    images: ["/og-share.png"],
    card: "summary_large_image",
    title: TITLE,
    description:
      "Three verification tiers, an honest denominator, and the higher score I threw away.",
  },
};

// ---------- small presentational helpers ----------

function P({ children }: { children: React.ReactNode }) {
  return <p className="mb-6">{children}</p>;
}

function H2({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-5 mt-16 font-display text-[1.9rem] leading-tight tracking-tight text-fg">
      {children}
    </h2>
  );
}

function A({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="link"
    >
      {children}
    </a>
  );
}

function Code({ children }: { children: React.ReactNode }) {
  return (
    <code className="rounded-md border border-line bg-surface-2 px-1.5 py-0.5 font-mono text-[0.82em] text-accent">
      {children}
    </code>
  );
}

function B({ children }: { children: React.ReactNode }) {
  return <strong className="font-medium text-fg">{children}</strong>;
}

function Table({
  head,
  rows,
}: {
  head: string[];
  rows: React.ReactNode[][];
}) {
  return (
    <div className="my-10 overflow-x-auto rounded-2xl border border-line bg-surface p-2">
      <table className="w-full border-collapse text-left font-mono text-[0.85rem]">
        <thead>
          <tr className="border-b border-line-strong">
            {head.map((h) => (
              <th
                key={h}
                className="px-4 py-3 font-normal uppercase tracking-widest text-[0.7rem] text-accent"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="text-fg-soft">
          {rows.map((r, i) => (
            <tr
              key={i}
              className={i < rows.length - 1 ? "border-b border-line" : ""}
            >
              {r.map((c, j) => (
                <td
                  key={j}
                  className={`px-4 py-3 align-top ${j === 1 ? "text-fg" : ""}`}
                >
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ---------- page ----------

export default function A11yAgentVerification() {
  return (
    <>
      <Nav base="/" />
      <Reveal />
      <main className="article">
        <div>
          <Link href="/#writing" className="article-back">
            ← Back to aditivashishtha.com
          </Link>

          <article>
            <header className="mb-14 border-b border-line pb-10">
              <h1 className="article-title">{TITLE}</h1>
              <p className="kicker mt-6">
                <time dateTime="2026-12-30">December 2026</time>
              </p>
            </header>

            <P>
              I built an agent that fixes accessibility problems on web pages.
              It scans a live page, proposes a fix for one of four issue types,
              applies it, and checks whether the fix worked. The code is at{" "}
              <A href="https://github.com/AditiV05/a11y-agent">
                github.com/AditiV05/a11y-agent
              </A>
              .
            </P>

            <P>
              The fixing is the easy part. The hard part is the last step.
              A tool that writes a fix and then decides for itself that the
              fix worked is grading its own homework, and a language model is
              very good at sounding sure.
            </P>

            <P>
              So the whole project rests on one rule:{" "}
              <B>
                the model does judgment only. It never decides what is broken,
                and it never decides whether its own fix worked.
              </B>
            </P>

            <H2>Who decides what</H2>

            <P>
              <B>Detection</B> belongs to axe-core. It scans the rendered page
              in headless Chromium and names the exact element at fault.
            </P>

            <P>
              <B>Verification</B> also belongs to axe-core. After a fix is
              applied, axe re-scans the patched page. If the violation is still
              there, the fix failed, whatever the model thinks. The agent gets
              one retry with the axe error as feedback, then it fails honestly
              and reports the skip.
            </P>

            <P>
              <B>The model</B> only writes the content of a fix: which heading
              level fits here, what alt text describes this image, what label
              suits this input.
            </P>

            <P>
              The test I hold it to: remove the model entirely, and axe still
              detects, Playwright still renders, and verification still runs.
              What is left is a working scanner. The model is a component, not
              the system.
            </P>

            <H2>&ldquo;Fixed&rdquo; means three different things</H2>

            <P>
              A green re-scan sounds like one claim. It is really two, and
              sometimes neither. So the agent reports three tiers separately
              instead of one flattering number.
            </P>

            <Table
              head={["Tier", "What it proves", "Applies to"]}
              rows={[
                [
                  "1 · deterministic",
                  "The violation is provably gone. The axe re-scan confirms it.",
                  "heading order, contrast",
                ],
                [
                  "2 · presence",
                  "A required attribute now exists. axe can't judge whether it's any good.",
                  "alt text, form labels",
                ],
                [
                  "3 · quality",
                  "A separate vision model judged whether the alt text describes the image. Probabilistic.",
                  "alt text only",
                ],
              ]}
            />

            <P>
              Tiers 1 and 2 are automated proof, but of different things. An
              image with <Code>alt=&quot;image&quot;</Code> passes axe. It has
              alt text; it just doesn&apos;t help anyone. Tier 3 is the only
              place that question gets asked, and it gets asked by another model,
              which is an opinion rather than a check.
            </P>

            <P>
              The trap this avoids is letting &ldquo;axe went green&rdquo;
              inflate into &ldquo;accessibility solved.&rdquo; Those are
              different claims, and the report keeps them apart.
            </P>

            <H2>The results</H2>

            <P>
              Four real, unaudited websites. In the run from 23 July 2026, the
              agent found 45 violations of the four types it handles and
              resolved 34 of them, each confirmed by a re-scan.
            </P>

            <Table
              head={["Issue", "Resolved", "Verified as"]}
              rows={[
                ["heading-order", "8 / 8", "Tier 1"],
                ["color-contrast", "9 / 20", "Tier 1"],
                ["image-alt", "15 / 15", "Tier 2, then Tier 3"],
                ["label", "2 / 2", "Tier 2"],
                [<B key="o">Overall</B>, <B key="v">34 / 45 (76%)</B>, ""],
                ["Alt-text quality", "11 / 15 (73%)", "Tier 3"],
              ]}
            />

            <P>
              Across several runs the overall figure sits between 73% and 76%,
              and alt-text quality between 73% and 87%. Live pages render
              differently on each load (carousels, lazy content, conditional
              forms), so even the denominator moves. A single number without a
              date would be hiding that.
            </P>

            <P>
              The denominator is narrow on purpose. A real page throws more than
              fourteen distinct axe rules. This agent claims four of them and
              counts nothing else. Nine hand-built test pages with planted
              problems all pass, 11 out of 11, but that is a check on the
              pipeline, not a result.
            </P>

            <H2>Contrast is the control case</H2>

            <P>
              Three of the four fixers involve a model. Contrast does not. Its
              fix is pure WCAG maths: compute a text colour that reaches the
              4.5:1 ratio axe measures, and apply it.
            </P>

            <P>
              That makes it a control. If a contrast fix ever fails
              verification, the model can&apos;t be blamed, so the bug is in the
              harness. It caught two real harness bugs during development that I
              would otherwise have shipped.
            </P>

            <H2>The higher score I threw away</H2>

            <P>
              An earlier version scored 89%. It got there partly by darkening
              text colours until axe was satisfied, whatever that did to the
              design.
            </P>

            <P>
              Light text on a mid-tone background can&apos;t be fixed by changing
              the text colour alone. Lighten it and it never reaches 4.5:1.
              Darken it and a white caption on a red banner turns near-black,
              which passes axe and is a fix no developer would merge. The real
              fix is to change the background, and that is a design decision.
            </P>

            <P>
              So those cases are now skipped and reported as skipped, not
              counted as passes. The score went down. The number got more
              honest, and that is the only version worth putting on a portfolio.
            </P>

            <H2>What the judge can&apos;t see</H2>

            <P>
              Tier 3 reliably fails lazy or off-topic alt text. It fails
              &ldquo;image&rdquo;. It fails &ldquo;a dog running in a
              park&rdquo; for a photo of a fox.
            </P>

            <P>
              It does not catch confident errors. The X logo was described once
              as a cat and once as a spider, and the judge passed both. The
              same alt text can also pass one run and fail the next. Tier 3
              catches sloppiness, not hallucination. It is a floor, not a
              certificate, and a person still has to read the alt text before it
              ships.
            </P>

            <H2>The other honest edges</H2>

            <ul className="mb-6 space-y-3 pl-5 marker:text-accent [&>li]:list-disc">
              <li>
                <B>A sampling cap.</B> Five elements per issue type per page.
                One page had 142 images missing alt text, and fixing every one
                would mean hundreds of API calls. The cap is stated in every
                report.
              </li>
              <li>
                <B>Unreadable images are skipped.</B>{" "}
                SVGs, data URIs and images
                that fail to load can&apos;t be sent to the vision model.
              </li>
              <li>
                <B>Static or server-rendered pages only.</B>{" "}
                Fixes are applied to
                the rendered page. On a static site that maps cleanly to a
                source change. On a React app where an image comes from three
                components up, &ldquo;patched the page and axe passes&rdquo;
                is not a pull request.
              </li>
              <li>
                <B>Copilot, not autopilot.</B> It suggests diffs and never writes
                to a live site. All patching happens on an in-memory copy.
              </li>
            </ul>

            <P>
              The report the agent generates also passes the audit the agent
              performs: running the detector on it returns zero violations. An
              earlier draft had two landmark problems, which it found.
            </P>

            <H2>What I&apos;d build next</H2>

            <P>
              Framework-aware diffs that map a fix back to the component that
              rendered the element, so the output can be a real pull request.
              Background-colour adjustment for the contrast cases v1 skips. And a
              larger, versioned set of test pages, so the headline is an average
              across runs instead of one run with a date on it.
            </P>

            <P>
              The thing I&apos;d keep is the rule. The 89% came from fixes nobody
              would merge. The 76% is a number I can defend line by line.
            </P>

            <div className="mt-14 rounded-2xl border border-accent/25 bg-accent-soft px-6 pt-6 pb-1 text-[#2c3150]">
              <P>
                If you&apos;ve built accessibility tooling: how would you
                measure alt-text quality without a model judging a model? I&apos;d
                like Tier 3 to be something better than an opinion.
              </P>
            </div>
          </article>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
