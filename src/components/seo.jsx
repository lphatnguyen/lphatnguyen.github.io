import * as React from "react"
import { useStaticQuery, graphql } from "gatsby"

const Seo = ({ title, children }) => {
  const { site } = useStaticQuery(graphql`
    query {
      site {
        siteMetadata {
          title
          description
          siteUrl
          image
        }
      }
    }
  `)
  const m = site.siteMetadata
  const fullTitle = title ? `${title} | ${m.title}` : m.title
  const image = `${m.siteUrl}${m.image}`

  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={m.description} />
      <meta name="author" content={m.title} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={m.description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={m.siteUrl} />
      <meta property="og:image" content={image} />
      <meta name="twitter:card" content="summary" />
      <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
      <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
      <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Lato:ital,wght@0,400;0,700;1,400;1,700&display=swap"
      />
      {children}
    </>
  )
}

export default Seo
