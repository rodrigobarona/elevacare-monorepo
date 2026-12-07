import type * as React from "react"
import { getTranslations } from "next-intl/server"
import { CtaBand, ctaBandLinkClass } from "@eleva/ui/blocks/cta-band"
import { buttonVariants } from "@eleva/ui/components/button-variants"
import { cn } from "@eleva/ui/lib/utils"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { Link } from "@/i18n/navigation"

/**
 * The pieces every public page is built from (design direction E). The
 * homepage set them; the inner pages compose them in their own order so
 * neighbouring sections differ.
 */

/** A section heading. */
export const H2 =
  "font-display text-3xl tracking-tight text-balance sm:text-4xl"

/** A page heading: the largest type on any page. */
export const H1 = "font-display text-display text-balance"

/** The one-line lead under a page heading. */
export const LEAD = "max-w-[34em] text-xl text-pretty text-muted-foreground"

/** A quiet text link: underlined, no arrow. */
export const LINK =
  "inline-flex min-h-11 items-center gap-1.5 font-medium text-primary underline decoration-[1.5px] underline-offset-[5px]"

/** Body copy on inner pages: 17px, the darker grey. */
export const BODY =
  "text-[1.0625rem] leading-relaxed text-pretty text-muted-foreground"

/** Header, main and footer: the frame of every public page. */
export function PublicPage({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  )
}

/** A piece of the product drawn as a picture: nothing in it can be pressed. */
export function Sample({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <div
      aria-hidden
      className={cn(
        "flex min-h-52 flex-col justify-center gap-1.5 rounded-3xl bg-teal-100/70 p-6 text-base text-neutral-800 select-none",
        className
      )}
    >
      {children}
    </div>
  )
}

/** A dark pill inside a `Sample`, drawn like the product's main button. */
export const SAMPLE_BUTTON =
  "mt-3 self-start rounded-full bg-neutral-950 px-5 py-3 leading-none font-medium text-white"

/** Questions and answers as a ruled list: the site's one accordion. */
export function RuledQuestions({
  items,
  openFirst = false,
  size = "large",
  className,
}: {
  items: readonly { id: string; q: React.ReactNode; a: React.ReactNode }[]
  openFirst?: boolean
  /**
   * `compact` sits in a narrow column, such as the expert profile's;
   * `inline` sits inside a card, in body type.
   */
  size?: "large" | "compact" | "inline"
  className?: string
}) {
  return (
    <div className={cn("border-b", className)}>
      {items.map((item, index) => (
        <details
          key={item.id}
          open={openFirst && index === 0}
          className="group border-t"
        >
          <summary
            className={cn(
              "flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden",
              size === "large" &&
                "min-h-16 py-4 font-display text-xl tracking-tight sm:text-2xl",
              size === "compact" &&
                "min-h-14 py-4 font-display text-xl tracking-tight",
              size === "inline" && "min-h-11 py-2 text-base font-medium"
            )}
          >
            {item.q}
            <span
              aria-hidden
              className="text-2xl leading-none font-light transition-transform group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <div
            className={cn(
              "max-w-[36em] text-pretty text-muted-foreground",
              size === "large" && "pb-6 text-lg",
              size === "compact" && "pb-6 text-[1.0625rem]",
              size === "inline" && "pb-4 text-base"
            )}
          >
            {item.a}
          </div>
        </details>
      ))}
    </div>
  )
}

/**
 * The coral close for pages a member reads: the way to the experts, and
 * beside it the professional's way in.
 */
export async function MemberClose() {
  const t = await getTranslations("home")
  return (
    <CtaBand
      title={t("close.heading")}
      lead={t("close.lead")}
      actions={
        <Link
          href="/experts"
          className={cn(
            buttonVariants({ variant: "inverse", size: "xl" }),
            "w-full sm:w-auto"
          )}
        >
          {t("close.cta")}
        </Link>
      }
      aside={
        <>
          <h3 className="font-display text-2xl tracking-tight">
            {t("close.pro.heading")}
          </h3>
          <p className="mt-2 text-lg text-pretty">{t("close.pro.lead")}</p>
          <p className="mt-2 flex flex-wrap gap-x-6">
            <Link href="/become-expert" className={ctaBandLinkClass}>
              {t("close.pro.cta")}
            </Link>
            <Link href="/for-clinics" className={ctaBandLinkClass}>
              {t("close.pro.clinics")}
            </Link>
          </p>
        </>
      }
    />
  )
}
