import { Logo } from "@/components/Logo";
import {
  CONTACT_EMAIL,
  NAV_LINKS,
  SITE_NAME,
  SOCIAL_LINKS,
  TAGLINE,
} from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-navy-deep text-white">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo monogramClassName="h-10 w-10 text-copper-light" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/55">
              {TAGLINE} We help realtors and real estate teams grow online with
              consistent, professional YouTube and short-form content — fully
              done for you.
            </p>
          </div>

          <nav aria-label="Footer">
            <p className="font-display text-xs font-bold uppercase tracking-[0.3em] text-copper-light">
              Explore
            </p>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/65 transition hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#book-a-call"
                  className="text-sm font-semibold text-copper-light transition hover:text-copper"
                >
                  Book a Discovery Call
                </a>
              </li>
            </ul>
          </nav>

          <div>
            <p className="font-display text-xs font-bold uppercase tracking-[0.3em] text-copper-light">
              Connect
            </p>
            <ul className="mt-5 space-y-3">
              {SOCIAL_LINKS.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-white/65 transition hover:text-white"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-sm text-white/65 transition hover:text-white"
                >
                  {CONTACT_EMAIL}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
          </p>
          <p className="text-xs text-white/40">{TAGLINE}</p>
        </div>
      </div>
    </footer>
  );
}
