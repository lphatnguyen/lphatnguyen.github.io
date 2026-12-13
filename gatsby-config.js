require(`dotenv`).config()

const shouldAnalyseBundle = process.env.ANALYSE_BUNDLE

/**
 * @type {import('gatsby').GatsbyConfig}
 */
module.exports = {
  pathPrefix: "",
  siteMetadata: {
    title: `Luong Phat Nguyen`,
    siteUrl: `https://lphatnguyen.github.io`,
    description: `Luong Phat Nguyen — PhD in Computer Vision and AI Research Scientist at Rizlum AI, working on multimodal LLMs and real-time voice AI.`,
    image: `/profile.jpg`,
  },
  trailingSlash: `never`,
  plugins: [
    {
      resolve: `gatsby-plugin-sitemap`,
      options: {
        output: `/`,
        excludes: [`/research`, `/publications`, `/about`],
      },
    },
    {
      resolve: `gatsby-plugin-manifest`,
      options: {
        name: `Luong Phat Nguyen`,
        short_name: `L. P. Nguyen`,
        description: `Personal website of Luong Phat Nguyen — multimodal LLMs, voice AI and computer vision.`,
        start_url: `/`,
        background_color: `#f9f9f9`,
        display: `standalone`,
        icons: [
          {
            src: `/android-chrome-192x192.png`,
            sizes: `192x192`,
            type: `image/png`,
          },
          {
            src: `/android-chrome-512x512.png`,
            sizes: `512x512`,
            type: `image/png`,
          },
        ],
      },
    },
    shouldAnalyseBundle && {
      resolve: `gatsby-plugin-webpack-bundle-analyser-v2`,
      options: {
        analyzerMode: `static`,
        reportFilename: `_bundle.html`,
        openAnalyzer: false,
      },
    },
  ].filter(Boolean),
}
