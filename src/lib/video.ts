// The YouTube id of a Short's link, such as https://www.youtube.com/shorts/<id>.
// Other videos, such as an Instagram reel, have none.
export const getYoutubeId = (href: string) => {
  const url = new URL(href)
  return url.hostname.endsWith("youtube.com")
    ? url.pathname.split("/").pop()
    : undefined
}
