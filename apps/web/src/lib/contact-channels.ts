/**
 * The team's mailboxes, each with what it is for. The contact page lists
 * them; other pages point to one (For clinics writes to `partners`).
 * Titles and descriptions live under `contact.channels.<key>`.
 */
export const CONTACT_CHANNELS = [
  { key: "support", email: "support@eleva.care" },
  { key: "privacy", email: "privacy@eleva.care" },
  { key: "partners", email: "legal@eleva.care" },
  { key: "security", email: "security@eleva.care" },
] as const

export type ContactChannelKey = (typeof CONTACT_CHANNELS)[number]["key"]

export function contactEmail(key: ContactChannelKey): string {
  const channel = CONTACT_CHANNELS.find((item) => item.key === key)
  if (!channel) throw new Error(`Unknown contact channel: ${key}`)
  return channel.email
}
