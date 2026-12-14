// Match the YouTube links supported by the site's video player.
export const getYoutubeId = (href: string) => {
  const url = new URL(href)
  const host = url.hostname.replace(/^www\./, "")
  if (host === "youtu.be") return url.pathname.split("/")[1]
  if (host !== "youtube.com") return undefined
  if (url.pathname === "/watch") return url.searchParams.get("v") ?? undefined
  if (url.pathname.startsWith("/shorts/")) return url.pathname.split("/")[2]
  return undefined
}
