import * as React from "react"
import Seo from "../components/seo"

const NotFound = () => (
  <main className="page">
    <h1>404 — Page not found</h1>
    <p style={{ textAlign: `center` }}>
      Unfortunately, this page does not exist. <a href="/">Return to the home page</a>.
    </p>
  </main>
)

export default NotFound

export const Head = () => <Seo title="Page not found" />
