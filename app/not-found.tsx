import type { Metadata } from "next";
import { Nav, Button } from "@/components/Layout";
import { HeroReveal } from "@/components/HeroReveal";

export const metadata: Metadata = {
  title: "Page not found | Aditi Vashishtha",
};

export default function NotFound() {
  return (
    <>
      <Nav base="/" />
      <section className="hero">
        <div className="hero-bg" aria-hidden="true" />
        <div className="wrap hero-inner">
          <HeroReveal>
            <p className="availability" data-reveal="eyebrow">
              404 · page not found
            </p>

            <h1 className="hero-title">
              <span className="line">
                <span data-reveal="line">This page wandered</span>
              </span>
              <span className="line">
                <span data-reveal="line">
                  <em>off.</em>
                </span>
              </span>
            </h1>

            <div className="hero-foot" data-reveal="sub">
              <p className="hero-sub">
                The link may be mistyped, or the page may have moved. Everything
                else is on the home page.
              </p>
              <div className="hero-ctas">
                <Button href="/" variant="solid">
                  Back home
                </Button>
                <Button href="/#work">See the work</Button>
              </div>
            </div>
          </HeroReveal>
        </div>
      </section>
    </>
  );
}
