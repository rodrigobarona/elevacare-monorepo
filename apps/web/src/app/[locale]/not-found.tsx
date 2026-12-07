import { Suspense } from "react"
import { getTranslations } from "next-intl/server"
import { Container } from "@eleva/ui/blocks/section"
import { buttonVariants } from "@eleva/ui/components/button-variants"
import { cn } from "@eleva/ui/lib/utils"
import { Questions } from "@/components/marketing-home"
import { H1, LEAD, PublicPage } from "@/components/marketing/parts"
import { Link } from "@/i18n/navigation"
import { getPublicDirectory } from "@/lib/public-api-server"

/**
 * A dead link still leads somewhere: the page says what happened, offers
 * two ways on, and lists what women ask, as the homepage does.
 */
export default async function NotFound() {
  const t = await getTranslations("notFound")
  const directory = getPublicDirectory()

  return (
    <PublicPage>
      <section className="px-4 pt-16 sm:px-6 sm:pt-24">
        <Container>
          <h1 className={H1}>{t("title")}</h1>
          <p className={cn(LEAD, "mt-5")}>{t("description")}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/experts"
              className={buttonVariants({ size: "xl" })}
              data-testid="not-found-find-expert"
            >
              {t("findExpert")}
            </Link>
            <Link
              href="/"
              className={buttonVariants({ variant: "outline", size: "xl" })}
            >
              {t("home")}
            </Link>
          </div>
        </Container>
      </section>
      <div className="pb-20 sm:pb-28">
        <Suspense fallback={<Questions directory={null} />}>
          <Questions directory={directory} />
        </Suspense>
      </div>
    </PublicPage>
  )
}
