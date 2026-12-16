import { ArrowUp, ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { SocialIcon } from "@/components/icons/social-icon";
import { Container } from "@/components/layout/container";
import { contactData } from "@content/contact";
import { profileData } from "@content/profile";
import { siteConfig } from "@content/site.config";

const footerNavItems = [...siteConfig.sections]
  .filter((section) => section.enabled && section.navVisible)
  .sort((a, b) => a.order - b.order);

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <Container className="py-12 sm:py-16">
        <div
          className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between"
          data-reveal="fade-up"
        >
          <div className="max-w-sm space-y-2">
            <p className="text-sm font-semibold tracking-tight text-text-primary">
              {profileData.name}
            </p>
            <p className="text-sm leading-relaxed text-text-secondary">
              {profileData.headline}
            </p>
            <p className="font-mono text-xs text-text-muted">{profileData.location}</p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-12">
            <div>
              <p className="mb-3 font-mono text-xs tracking-wider text-text-muted uppercase">
                Sections
              </p>
              <ul className="space-y-1">
                {footerNavItems.map((item) => (
                  <li key={item.id}>
                    <Link
                      href={`/#${item.id}`}
                      className="inline-flex min-h-10 items-center text-sm text-text-secondary transition-colors hover:text-accent sm:min-h-8"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="mb-3 font-mono text-xs tracking-wider text-text-muted uppercase">
                Connect
              </p>
              <ul className="space-y-1">
                {contactData.socials.map((social) => {
                  const isExternal = social.url.startsWith("http");
                  return (
                    <li key={social.platform}>
                      <a
                        href={social.url}
                        {...(isExternal && {
                          target: "_blank",
                          rel: "noopener noreferrer",
                        })}
                        className="inline-flex min-h-10 items-center gap-2 text-sm text-text-secondary transition-colors hover:text-accent sm:min-h-8"
                      >
                        <SocialIcon name={social.icon} className="size-4" />
                        <span>{social.platform}</span>
                        {isExternal && (
                          <ArrowUpRight
                            className="size-3.5 text-text-muted"
                            aria-hidden="true"
                          />
                        )}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 sm:flex-row sm:items-center">
          <p className="font-mono text-xs text-text-muted">
            &copy; {new Date().getFullYear()} {profileData.name}. All rights reserved.
          </p>
          <a
            href="#main-content"
            className="inline-flex min-h-10 items-center gap-1.5 font-mono text-xs text-text-secondary transition-colors hover:text-accent sm:min-h-8"
          >
            <span>Back to top</span>
            <ArrowUp className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </Container>
    </footer>
  );
}
