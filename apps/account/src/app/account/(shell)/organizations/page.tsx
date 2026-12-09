import { getTranslations } from "next-intl/server"
import { redirectToGatewayLogin } from "@eleva/auth/guards"
import { getUserOrganizations } from "@eleva/auth/server"
import { resolveOrgHomeUrl } from "@eleva/dashboard/resolve-org-home-url"
import { BuildingsIcon } from "@eleva/icons"
import { LinkButton } from "@eleva/ui/components/button"
import { EmptyState } from "@eleva/ui/components/empty-state"
import { PageHeader, Section } from "@eleva/ui/components/page-header"
import { WorkspaceList, type WorkspaceRow } from "./workspace-list"

export const dynamic = "force-dynamic"

export default async function OrganizationsPage() {
  const [t, organizations] = await Promise.all([
    getTranslations("organizations"),
    getUserOrganizations(),
  ])
  if (!organizations) redirectToGatewayLogin()

  const rows: WorkspaceRow[] = [...organizations]
    .map((org) => ({
      orgId: org.orgId,
      orgSlug: org.orgSlug,
      orgType: org.orgType,
      name: org.name,
      membershipRole: org.membershipRole,
      isOwner: org.isOwner,
      isCurrent: org.isCurrent,
      homeUrl: resolveOrgHomeUrl({
        orgSlug: org.orgSlug,
        productLabel: org.productLabel,
        orgType: org.orgType,
      }),
    }))
    .sort((a, b) => a.name.localeCompare(b.name))
  const spaces = rows.filter((row) => row.orgType === "personal")
  const workspaces = rows.filter((row) => row.orgType !== "personal")

  return (
    <div className="mx-auto max-w-3xl space-y-10">
      <PageHeader
        title={t("title")}
        description={t("description")}
        actions={
          // With no workspace yet, the empty state below carries the action.
          workspaces.length > 0 ? (
            <LinkButton href="/account/workspaces/new" size="sm">
              {t("createWorkspace")}
            </LinkButton>
          ) : undefined
        }
      />
      {spaces.length > 0 ? (
        <Section title={t("spaceTitle")} description={t("spaceHint")}>
          <WorkspaceList rows={spaces} />
        </Section>
      ) : null}
      <Section title={t("workTitle")} description={t("workHint")}>
        {workspaces.length > 0 ? (
          <WorkspaceList rows={workspaces} />
        ) : (
          <EmptyState
            icon={<BuildingsIcon />}
            title={t("emptyTitle")}
            description={t("emptyBody")}
            action={
              <LinkButton
                href="/account/workspaces/new"
                variant="outline"
                size="sm"
              >
                {t("createWorkspace")}
              </LinkButton>
            }
          />
        )}
      </Section>
    </div>
  )
}
