import * as React from "react"
import Seo from "./seo"

// The site used to have separate pages; keep old links working by
// sending visitors to the matching section of the single-page site.
export const makeRedirect = (anchor) => {
  const target = anchor ? `/#${anchor}` : `/`
  const Page = () => {
    React.useEffect(() => {
      window.location.replace(target)
    }, [])
    return (
      <main className="page">
        <p>
          This page has moved to <a href={target}>the home page</a>.
        </p>
      </main>
    )
  }
  const Head = () => (
    <Seo>
      <meta httpEquiv="refresh" content={`0; url=${target}`} />
      <meta name="robots" content="noindex" />
    </Seo>
  )
  return { Page, Head }
}
