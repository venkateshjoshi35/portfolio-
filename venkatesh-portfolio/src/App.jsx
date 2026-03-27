import { Button } from './components/Button'
import { FigmaHero } from './components/FigmaHero'
import { SectionWrapper } from './components/SectionWrapper'
import {
  designTokens,
  ideationCards,
  insights,
  journeySteps,
  learnings,
  outcomes,
  overviewItems,
  painPoints,
  persona,
  quotes,
  testingFeedback,
  uiScreens,
} from './data/caseStudy'

function App() {
  return (
    <div className="min-h-screen bg-[var(--color-surface)] text-[var(--color-ink)]">
      <main>
        <FigmaHero />

        <SectionWrapper
          id="overview"
          eyebrow="Project Overview"
          title="The product needed to guide anxious users through a high-stakes decision."
          description="We redesigned the planning experience around clarity, trust, and sequencing so students could move from discovery to counselor handoff without losing momentum."
        >
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {overviewItems.map((item) => (
              <div
                key={item.label}
                className="rounded-[1.75rem] border border-[var(--color-border)] bg-[var(--color-panel)] p-6"
              >
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--color-muted)]">
                  {item.label}
                </p>
                <p className="mt-4 text-lg leading-8 text-[var(--color-ink)]">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </SectionWrapper>

        <SectionWrapper
          id="problem"
          eyebrow="Problem Statement"
          title="Students were overwhelmed before they could even make their first real choice."
          description="The previous flow buried critical context behind disconnected pages, causing users to lose trust early and depend on manual support for basic comparisons."
        >
          <div className="grid gap-6 lg:grid-cols-2">
            <article className="rounded-[2rem] border border-[var(--color-border)] bg-[var(--color-panel)] p-7">
              <h3 className="text-2xl font-semibold tracking-[-0.04em]">
                What problem are we solving?
              </h3>
              <p className="mt-4 text-base leading-8 text-[var(--color-muted)]">
                We needed to reduce cognitive overload and present a complex
                planning workflow in a way that felt guided, trustworthy, and
                actionable across desktop and mobile.
              </p>
            </article>
            <article className="rounded-[2rem] border border-[var(--color-border)] bg-[var(--color-ink)] p-7 text-[var(--color-surface)]">
              <h3 className="text-2xl font-semibold tracking-[-0.04em]">
                Why does it matter?
              </h3>
              <p className="mt-4 text-base leading-8 text-[color:rgba(248,246,242,0.74)]">
                This product sits inside a high-anxiety life moment. Better UX
                directly improves confidence, completion rate, and the quality of
                counselor conversations.
              </p>
            </article>
          </div>
        </SectionWrapper>

        <SectionWrapper
          id="research"
          eyebrow="Research"
          title="Interviews and behavior data pointed to one root issue: fragmented clarity."
          description="We combined moderated interviews, task observations, and drop-off analytics to understand where trust broke down."
        >
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-4 rounded-[2rem] border border-[var(--color-border)] bg-[var(--color-panel)] p-7">
              <h3 className="text-2xl font-semibold tracking-[-0.04em] text-[var(--color-ink)]">
                User pain points
              </h3>
              {painPoints.map((point) => (
                <div
                  key={point}
                  className="rounded-[1.25rem] bg-[var(--color-surface)] px-5 py-4 text-base leading-7 text-[var(--color-muted)]"
                >
                  {point}
                </div>
              ))}
            </div>
            <div className="space-y-6">
              <div className="grid gap-4">
                {insights.map((insight) => (
                  <article
                    key={insight.title}
                    className="rounded-[1.75rem] border border-[var(--color-border)] bg-[var(--color-panel)] p-6"
                  >
                    <h3 className="text-xl font-semibold tracking-[-0.03em] text-[var(--color-ink)]">
                      {insight.title}
                    </h3>
                    <p className="mt-3 text-base leading-7 text-[var(--color-muted)]">
                      {insight.description}
                    </p>
                  </article>
                ))}
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                {quotes.map((quote) => (
                  <blockquote
                    key={quote}
                    className="rounded-[1.75rem] bg-[var(--color-mint)] p-6 text-base leading-7 text-[var(--color-ink)]"
                  >
                    {quote}
                  </blockquote>
                ))}
              </div>
            </div>
          </div>
        </SectionWrapper>

        <SectionWrapper
          id="persona"
          eyebrow="User Persona"
          title="A representative user anchored product decisions around practical clarity."
        >
          <div className="grid gap-6 lg:grid-cols-[0.38fr_0.62fr]">
            <div className="rounded-[2rem] border border-[var(--color-border)] bg-[var(--color-panel)] p-7">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[var(--color-mint)] text-2xl font-semibold text-[var(--color-ink)]">
                AM
              </div>
              <h3 className="mt-5 text-3xl font-semibold tracking-[-0.05em] text-[var(--color-ink)]">
                {persona.name}
              </h3>
              <p className="mt-2 text-base text-[var(--color-muted)]">
                {persona.title}
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-[2rem] border border-[var(--color-border)] bg-[var(--color-panel)] p-7">
                <h4 className="text-lg font-semibold uppercase tracking-[0.12em] text-[var(--color-accent)]">
                  Goals
                </h4>
                <div className="mt-5 space-y-4">
                  {persona.goals.map((goal) => (
                    <p
                      key={goal}
                      className="rounded-[1rem] bg-[var(--color-surface)] px-4 py-3 text-base leading-7 text-[var(--color-muted)]"
                    >
                      {goal}
                    </p>
                  ))}
                </div>
              </div>
              <div className="rounded-[2rem] border border-[var(--color-border)] bg-[var(--color-panel)] p-7">
                <h4 className="text-lg font-semibold uppercase tracking-[0.12em] text-[var(--color-accent)]">
                  Frustrations
                </h4>
                <div className="mt-5 space-y-4">
                  {persona.frustrations.map((item) => (
                    <p
                      key={item}
                      className="rounded-[1rem] bg-[var(--color-surface)] px-4 py-3 text-base leading-7 text-[var(--color-muted)]"
                    >
                      {item}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </SectionWrapper>

        <SectionWrapper
          id="journey"
          eyebrow="User Journey"
          title="The experience was restructured as a guided four-step flow."
        >
          <div className="grid gap-4 lg:grid-cols-4">
            {journeySteps.map((item, index) => (
              <article
                key={item.step}
                className="relative rounded-[1.75rem] border border-[var(--color-border)] bg-[var(--color-panel)] p-6"
              >
                <span className="mb-10 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-ink)] text-sm font-semibold text-[var(--color-surface)]">
                  0{index + 1}
                </span>
                <h3 className="text-2xl font-semibold tracking-[-0.04em] text-[var(--color-ink)]">
                  {item.step}
                </h3>
                <p className="mt-4 text-base leading-7 text-[var(--color-muted)]">
                  {item.summary}
                </p>
              </article>
            ))}
          </div>
        </SectionWrapper>

        <SectionWrapper
          id="ideation"
          eyebrow="Ideation"
          title="We explored early structure before moving into polished screens."
        >
          <div className="grid gap-6 lg:grid-cols-2">
            {ideationCards.map((card, index) => (
              <article
                key={card.title}
                className="overflow-hidden rounded-[2rem] border border-[var(--color-border)] bg-[var(--color-panel)]"
              >
                <div className="grid h-60 place-items-center bg-[linear-gradient(135deg,#f1e5d8,#ddebe5)]">
                  <div className="w-[82%] rounded-[1.5rem] border border-dashed border-[var(--color-muted)]/40 bg-[color:rgba(255,255,255,0.65)] p-6">
                    <div className="grid gap-3">
                      <div className="h-4 rounded-full bg-[var(--color-ink)]/10" />
                      <div className="grid grid-cols-3 gap-3">
                        <div className="h-24 rounded-2xl bg-[var(--color-ink)]/10" />
                        <div className="h-24 rounded-2xl bg-[var(--color-ink)]/10" />
                        <div className="h-24 rounded-2xl bg-[var(--color-ink)]/10" />
                      </div>
                      <div className="h-20 rounded-2xl bg-[var(--color-ink)]/10" />
                    </div>
                  </div>
                </div>
                <div className="p-7">
                  <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--color-accent)]">
                    Concept 0{index + 1}
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-[var(--color-ink)]">
                    {card.title}
                  </h3>
                  <p className="mt-4 text-base leading-7 text-[var(--color-muted)]">
                    {card.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </SectionWrapper>

        <SectionWrapper
          id="ui-design"
          eyebrow="UI Design"
          title="The final UI balanced editorial storytelling with practical comparison tools."
        >
          <div className="grid gap-6 lg:grid-cols-2">
            {uiScreens.map((screen, index) => (
              <article
                key={screen.title}
                className="rounded-[2rem] border border-[var(--color-border)] bg-[var(--color-panel)] p-5 sm:p-6"
              >
                <div className="rounded-[1.5rem] bg-[linear-gradient(160deg,#0d121f,#2c364d)] p-4 sm:p-5">
                  <div className="overflow-hidden rounded-[1.25rem] bg-[var(--color-panel)] p-4">
                    <div
                      className={`grid gap-3 ${index === 0 ? 'sm:grid-cols-[1.2fr_0.8fr]' : ''}`}
                    >
                      <div className="rounded-[1rem] bg-[var(--color-surface)] p-4">
                        <div className="h-4 w-28 rounded-full bg-[var(--color-accent)]/30" />
                        <div className="mt-4 grid gap-3">
                          <div className="h-18 rounded-[1rem] bg-[var(--color-mint)]" />
                          <div className="h-18 rounded-[1rem] bg-[var(--color-ink)]/8" />
                          <div className="h-18 rounded-[1rem] bg-[var(--color-ink)]/8" />
                        </div>
                      </div>
                      <div className="grid gap-3">
                        <div className="h-28 rounded-[1rem] bg-[var(--color-accent)]/15" />
                        <div className="h-28 rounded-[1rem] bg-[var(--color-ink)]/8" />
                      </div>
                    </div>
                  </div>
                </div>
                <h3 className="mt-6 text-2xl font-semibold tracking-[-0.04em] text-[var(--color-ink)]">
                  {screen.title}
                </h3>
                <p className="mt-4 text-base leading-7 text-[var(--color-muted)]">
                  {screen.description}
                </p>
              </article>
            ))}
          </div>
        </SectionWrapper>

        <SectionWrapper
          id="components"
          eyebrow="Components"
          title="A focused design system kept implementation fast and visually consistent."
        >
          <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
            <div className="space-y-6">
              <div className="rounded-[2rem] border border-[var(--color-border)] bg-[var(--color-panel)] p-7">
                <h3 className="text-xl font-semibold tracking-[-0.03em] text-[var(--color-ink)]">
                  Buttons
                </h3>
                <div className="mt-5 flex flex-wrap gap-4">
                  <Button href="#hero">Primary CTA</Button>
                  <Button href="#hero" variant="secondary">
                    Secondary Action
                  </Button>
                  <a
                    href="#hero"
                    className="inline-flex items-center text-sm font-semibold text-[var(--color-accent)]"
                  >
                    Text Link
                  </a>
                </div>
                <div className="mt-5 grid gap-3">
                  {designTokens.buttons.map((item) => (
                    <p key={item} className="text-base text-[var(--color-muted)]">
                      {item}
                    </p>
                  ))}
                </div>
              </div>
              <div className="rounded-[2rem] border border-[var(--color-border)] bg-[var(--color-panel)] p-7">
                <h3 className="text-xl font-semibold tracking-[-0.03em] text-[var(--color-ink)]">
                  Typography
                </h3>
                <div className="mt-5 space-y-4">
                  {designTokens.type.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-center justify-between gap-4 border-b border-[var(--color-border)] pb-4 last:border-b-0 last:pb-0"
                    >
                      <span className="text-base font-semibold text-[var(--color-ink)]">
                        {item.name}
                      </span>
                      <span className="text-sm text-[var(--color-muted)]">
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="rounded-[2rem] border border-[var(--color-border)] bg-[var(--color-panel)] p-7">
              <h3 className="text-xl font-semibold tracking-[-0.03em] text-[var(--color-ink)]">
                Color palette
              </h3>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {designTokens.colors.map((color) => (
                  <div
                    key={color.name}
                    className="rounded-[1.5rem] border border-[var(--color-border)] p-4"
                  >
                    <div
                      className="h-28 rounded-[1rem]"
                      style={{ backgroundColor: color.value }}
                    />
                    <div className="mt-4 flex items-center justify-between gap-4">
                      <span className="font-semibold text-[var(--color-ink)]">
                        {color.name}
                      </span>
                      <span className="text-sm text-[var(--color-muted)]">
                        {color.value}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 rounded-[1.5rem] bg-[var(--color-surface)] p-5 text-base leading-7 text-[var(--color-muted)]">
                Icons follow a rounded, minimal style with consistent 1.5px
                strokes so they sit comfortably beside both editorial and data
                heavy content.
              </div>
            </div>
          </div>
        </SectionWrapper>

        <SectionWrapper
          id="testing"
          eyebrow="Usability Testing"
          title="Testing helped us tighten copy, hierarchy, and the order of information."
        >
          <div className="grid gap-4 lg:grid-cols-3">
            {testingFeedback.map((item) => (
              <article
                key={item}
                className="rounded-[1.75rem] border border-[var(--color-border)] bg-[var(--color-panel)] p-6"
              >
                <p className="text-base leading-7 text-[var(--color-muted)]">
                  {item}
                </p>
              </article>
            ))}
          </div>
        </SectionWrapper>

        <SectionWrapper
          id="outcome"
          eyebrow="Final Outcome"
          title="The redesigned flow improved confidence and made progress feel visible."
        >
          <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
            <div className="rounded-[2rem] border border-[var(--color-border)] bg-[var(--color-panel)] p-7">
              <h3 className="text-2xl font-semibold tracking-[-0.04em] text-[var(--color-ink)]">
                Before vs After
              </h3>
              <div className="mt-6 grid gap-3">
                {outcomes.map((item) => (
                  <div
                    key={item.label}
                    className="grid grid-cols-[1.1fr_0.45fr_0.45fr] items-center gap-3 rounded-[1rem] bg-[var(--color-surface)] px-4 py-4 text-sm sm:text-base"
                  >
                    <span className="font-semibold text-[var(--color-ink)]">
                      {item.label}
                    </span>
                    <span className="text-[var(--color-muted)]">{item.before}</span>
                    <span className="font-semibold text-[var(--color-accent)]">
                      {item.after}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-[2rem] bg-[var(--color-ink)] p-7 text-[var(--color-surface)]">
              <h3 className="text-2xl font-semibold tracking-[-0.04em]">
                Key improvements
              </h3>
              <p className="mt-5 text-base leading-8 text-[color:rgba(248,246,242,0.74)]">
                The final experience reduced friction by front-loading trust
                signals, simplifying comparison, and turning complex planning
                details into progressive steps. The responsive implementation
                preserves that narrative flow from 1440px desktop down to mobile.
              </p>
            </div>
          </div>
        </SectionWrapper>

        <SectionWrapper
          id="conclusion"
          eyebrow="Learnings"
          title="A strong case study closes with reflection, not just polished screens."
          className="pb-20 sm:pb-24"
        >
          <div className="grid gap-4 lg:grid-cols-3">
            {learnings.map((item) => (
              <article
                key={item}
                className="rounded-[1.75rem] border border-[var(--color-border)] bg-[var(--color-panel)] p-6"
              >
                <p className="text-base leading-7 text-[var(--color-muted)]">
                  {item}
                </p>
              </article>
            ))}
          </div>
        </SectionWrapper>
      </main>
    </div>
  )
}

export default App
