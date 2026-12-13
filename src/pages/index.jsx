import * as React from "react"
import Seo from "../components/seo"

/* ------------------------------------------------------------------ */
/* Editable content                                                    */
/* ------------------------------------------------------------------ */

const ME = `L.P. Nguyen`

const news = [
  {
    date: `Mar 2025`,
    color: `#1772d0`,
    text: (
      <>
        Joined <a href="https://rizlum.ai">Rizlum AI</a> (Paris) as an AI Research Scientist.
      </>
    ),
  },
  {
    date: `2025`,
    color: `#f09228`,
    text: (
      <>
        <i>EmoMamba</i>, on dynamic facial expression recognition with visual–textual fusion, published at IEEE ICIP 2025.
      </>
    ),
  },
  {
    date: `Jul 2024`,
    color: `#1772d0`,
    text: <>Started a postdoctoral position on multimodal LLMs at Toyota Motor Europe and LISSI.</>,
  },
  {
    date: `2022`,
    color: `#f09228`,
    text: (
      <>
        Paper on dynamic texture classification with probabilistic motifs published at ICPR 2022 (Montréal).
      </>
    ),
  },
  {
    date: `Dec 2021`,
    color: `#1772d0`,
    text: (
      <>
        Completed my PhD at <a href="https://lifat.univ-tours.fr/">LIFAT</a>, University of Tours, and joined{" "}
        <a href="https://traxretail.com">Trax Retail</a> as an AI Research Scientist.
      </>
    ),
  },
]

const publications = [
  {
    title: `EmoMamba: Advancing Dynamic Facial Expression Recognition with Visual and Textual Fusion`,
    authors: `L.P. Nguyen, H. Abdelkawy, A. Othmani`,
    venue: `IEEE International Conference on Image Processing (ICIP)`,
    year: `2025`,
    links: [],
  },
  {
    title: `Efficient Dynamic Texture Classification with Probabilistic Motifs`,
    authors: `L.P. Nguyen, J. Mille, D. Li, D. Conte, N. Ragot`,
    venue: `International Conference on Pattern Recognition (ICPR)`,
    year: `2022`,
    extra: `Montréal, Québec`,
    links: [
      { label: `Paper`, icon: `pdf`, url: `https://hal.archives-ouvertes.fr/hal-03700841/document` },
      { label: `Code`, icon: `github`, url: `https://github.com/lphatnguyen/proba_seq_mining` },
    ],
  },
  {
    title: `Trajectory Extraction and Deep Features for Classification of Liquid-Gas Flow under the Context of Forced Oscillation`,
    authors: `L.P. Nguyen, J. Mille, D. Li, D. Conte, N. Ragot`,
    venue: `International Conference on Computer Vision Theory and Applications (VISAPP)`,
    year: `2020`,
    extra: `pp. 17–26`,
    links: [{ label: `Paper`, icon: `pdf`, url: `https://hal.archives-ouvertes.fr/hal-02794053/document` }],
  },
  {
    title: `An Efficient Design of a Machine Learning-Based Elderly Fall Detector`,
    authors: `L.P. Nguyen, M. Saleh, R.L.B. Jeannès`,
    venue: `International Conference on IoT Technologies for HealthCare (HealthyIoT)`,
    year: `2017`,
    extra: `pp. 34–41`,
    links: [],
  },
]

/* ------------------------------------------------------------------ */
/* Small presentational helpers                                        */
/* ------------------------------------------------------------------ */

const icons = {
  pdf: (
    <svg viewBox="0 0 384 512" aria-hidden="true">
      <path
        fill="currentColor"
        d="M224 136V0H24C10.7 0 0 10.7 0 24v464c0 13.3 10.7 24 24 24h336c13.3 0 24-10.7 24-24V160H248c-13.2 0-24-10.8-24-24zm160-14.1v6.1H256V0h6.1c6.4 0 12.5 2.5 17 7l97.9 98c4.5 4.5 7 10.6 7 16.9z"
      />
    </svg>
  ),
  github: (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path
        fill="currentColor"
        d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"
      />
    </svg>
  ),
}

const Authors = ({ list }) => {
  const parts = list.split(ME)
  return (
    <>
      {parts.map((p, i) => (
        <React.Fragment key={i}>
          {p}
          {i < parts.length - 1 && <strong>{ME}</strong>}
        </React.Fragment>
      ))}
    </>
  )
}

const Section = ({ id, title, children }) => (
  <section id={id}>
    <hr />
    <h2>{title}</h2>
    {children}
  </section>
)

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

const IndexPage = () => (
  <main className="page">
    <header className="intro">
      <div className="intro-photo">
        <img src="/profile.jpg" alt="Portrait of Luong Phat Nguyen" width="480" height="480" />
      </div>
      <div className="intro-text">
        <h1>Luong Phat Nguyen</h1>
        <p>
          I am an AI Research Scientist at <a href="https://rizlum.ai">Rizlum AI</a> in Paris, where I work on
          multimodal-model systems for document analysis, contribute to an AI training and agent platform, and
          research and build speech-to-speech conversational AI systems with sub-second latency.
        </p>
        <p>
          Previously, I was a Postdoctoral Researcher in LLMs at Toyota Motor Europe and LISSI, working on multimodal
          dataset analysis, multimodal LLM design and an emotionally intelligent agent, and an AI Research Scientist
          at <a href="https://traxretail.com">Trax Retail</a>, where I built deep learning models for image
          recognition and real-time on-device algorithms for iOS.
        </p>
        <p>
          I received my PhD in Computer Vision from the{" "}
          <a href="https://lifat.univ-tours.fr/">Laboratory of Fundamental and Applied Computer Science of Tours</a>{" "}
          (LIFAT), under the supervision of <a href="https://julien-mille.gitlab.io/www/">Julien Mille</a>, Nicolas
          Ragot, Dominique Li and Donatello Conte, and my engineering degree from INSA Centre Val de Loire. During my
          engineering studies (2015–2018), I completed internships at the Laboratory of Signal and Image Processing
          (Rennes) and at RF-Track, working on embedded software, signal processing and machine learning.
        </p>
      </div>
    </header>

    <Section id="news" title="News">
      <div className="timeline">
        {news.map((n) => (
          <div className="timeline-item" key={n.date + n.color}>
            <span className="timeline-dot" style={{ backgroundColor: n.color }} />
            <span className="timeline-date" style={{ backgroundColor: n.color }}>
              {n.date}
            </span>
            <span className="timeline-title">{n.text}</span>
          </div>
        ))}
      </div>
    </Section>

    <Section id="research" title="Research">
      <p>
        My research lies at the intersection of computer vision, multimodal representation learning and language
        modelling. I am broadly interested in how heterogeneous signals (images, video, text and speech) can be
        jointly represented and reasoned over, and in how the resulting models can be aligned through post-training
        and deployed under the latency constraints of interactive systems. My earlier work addressed spatio-temporal
        video analysis, including deep learning approaches to image segmentation and optical flow estimation, and the
        characterisation of dynamic textures.
      </p>

      <div className="research-item">
        <h3>Multimodal large language models and real-time conversational AI</h3>
        <p>
          At Rizlum AI, I investigate multimodal-model systems for document understanding, the post-training of
          language models with on-policy optimisation methods, and real-time speech-to-speech conversational agents.
          The latter combine in-house Speech-to-Text and Text-to-Speech models, each operating below 200&nbsp;ms, into
          a dialogue pipeline whose end-to-end response latency remains under one second.
        </p>
        <p>
          This work builds on my postdoctoral research at Toyota Motor Europe and LISSI, where I analysed large-scale
          multimodal corpora (VQA, Conceptual Captions), designed and trained multimodal LLMs based on both
          Transformer and state-space (Mamba) architectures, and developed an emotionally intelligent conversational
          agent. A component of this research, the fusion of visual and textual cues for dynamic facial expression
          recognition, led to <i>EmoMamba</i> (ICIP 2025).
        </p>
      </div>

      <div className="research-item">
        <h3>Spatio-temporal analysis of collective motion in video (PhD)</h3>
        <p>
          My doctoral research addressed the characterisation of motion in videos depicting heterogeneous
          &ldquo;masses&rdquo;, such as fluids, human crowds or animal swarms. Unlike classical trajectory analysis,
          which follows individually identifiable objects (a pedestrian, a vehicle), these scenes contain many
          interacting elements that cannot be reliably tracked in isolation, and must instead be described through
          their collective dynamics. The thesis was organised around three interdependent problems:
        </p>
        <ol>
          <li>
            <strong>Local pattern extraction:</strong> learning discriminative spatio-temporal descriptors that
            characterise local motion, using dictionary-based representations and deep neural networks.
          </li>
          <li>
            <strong>Joint temporal analysis:</strong> modelling the evolution of these patterns as multiple
            concurrent sequences, and identifying recurrent or anomalous sub-sequences through sequence mining and
            sequence matching techniques adapted to video data.
          </li>
          <li>
            <strong>Learning-based discovery:</strong> leveraging machine learning, and deep learning in particular,
            to facilitate the discovery and interpretation of such patterns and sequences.
          </li>
        </ol>
        <p>
          This work produced a trajectory-based representation combined with deep features for classifying
          liquid–gas flows under forced oscillation (VISAPP 2020), and an efficient dynamic texture classification
          method based on probabilistic sequential motifs (ICPR 2022).
        </p>
      </div>
    </Section>

    <Section id="publications" title="Publications">
      {publications.map((p) => (
        <div className="pub" key={p.title}>
          <h3>{p.title}</h3>
          <div>
            <Authors list={p.authors} />
          </div>
          <div>
            <em>{p.venue}</em>, {p.year}
            {p.extra && <>, {p.extra}</>}
          </div>
          {p.links.length > 0 && (
            <div className="pub-buttons">
              {p.links.map((l) => (
                <a key={l.label} className="pub-button" href={l.url}>
                  {icons[l.icon]}
                  <span>{l.label}</span>
                </a>
              ))}
            </div>
          )}
        </div>
      ))}
    </Section>

    <Section id="experience" title="Experience">
      <ul className="cv-list">
        <li>
          <span className="cv-when">2025 – present</span>
          <span>
            <strong>AI Research Scientist</strong>, <a href="https://rizlum.ai">Rizlum AI</a>, Paris
          </span>
        </li>
        <li>
          <span className="cv-when">2024 – 2025</span>
          <span>
            <strong>Postdoctoral Researcher in LLMs</strong>, Toyota Motor Europe &amp; LISSI, Paris
          </span>
        </li>
        <li>
          <span className="cv-when">2021 – 2024</span>
          <span>
            <strong>AI Research Scientist</strong>, <a href="https://traxretail.com">Trax Retail</a>, Paris
          </span>
        </li>
        <li>
          <span className="cv-when">2018 – 2021</span>
          <span>
            <strong>PhD Candidate in Computer Vision</strong>, <a href="https://lifat.univ-tours.fr/">LIFAT</a>,
            University of Tours
          </span>
        </li>
      </ul>
    </Section>

    <Section id="education" title="Education">
      <ul className="cv-list">
        <li>
          <span className="cv-when">2018 – 2021</span>
          <span>
            <strong>PhD in Computer Vision</strong>, University of Tours (LIFAT)
          </span>
        </li>
        <li>
          <span className="cv-when">2015 – 2018</span>
          <span>
            <strong>Engineering Degree (MSc equivalent)</strong>, INSA Centre Val de Loire — Automated Systems and
            Industrial Computing
          </span>
        </li>
      </ul>
    </Section>

    <Section id="teaching" title="Teaching">
      <ul className="cv-list">
        <li>
          <span className="cv-when">2020</span>
          <span>Neural Networks — Deep Learning (lectures and labs), 5th year, Polytech Tours</span>
        </li>
        <li>
          <span className="cv-when">2019 – 2020</span>
          <span>Object-Oriented Programming in C++ (labs), 3rd year, INSA Centre Val de Loire</span>
        </li>
        <li>
          <span className="cv-when">2018 – 2019</span>
          <span>Introduction to Deep Learning (labs), MSc 2 Big Data Management and Analytics</span>
        </li>
      </ul>
    </Section>

    <Section id="awards" title="Awards">
      <ul className="cv-list">
        <li>
          <span className="cv-when">2016 – 2018</span>
          <span>Rencontres du Vietnam Excellence Scholarship (Odon Vallet)</span>
        </li>
        <li>
          <span className="cv-when">2014</span>
          <span>Silver Medal, Vietnam National Physics Olympiad</span>
        </li>
      </ul>
    </Section>

    <Section id="languages" title="Languages">
      <p>English (fluent), French (fluent, professional), Vietnamese (native).</p>
    </Section>

    <footer>
      Design inspired by <a href="https://jonbarron.info">Jon Barron&rsquo;s website</a>.
    </footer>
  </main>
)

export default IndexPage

export const Head = () => <Seo />
