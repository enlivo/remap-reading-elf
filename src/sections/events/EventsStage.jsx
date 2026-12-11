import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useRef } from "react";

import EventsNavigation from "../../components/events/EventsNavigation.jsx";
import EventsFooter from "./EventsFooter.jsx";

import stripLogo from "../../../assets/images/events-page/strip-logo.png";

import greenBurst from "../../../design-assets/Website/Events/Elements of Events/2.png";
import peachBurst from "../../../design-assets/Website/Events/Elements of Events/1.png";
import redBurst from "../../../design-assets/Website/Events/Elements of Events/3.png";

import detectivesClubImage from "../../../assets/images/events-page/friday-detectives-club.webp";

/*
 * The main screen is taller than the viewport so the heading and all event
 * cards fit. Scrolling first reveals the extra height, then the footer
 * rises. Must match .events-main-screen height and .events-stage-runway
 * height (100 + EVENTS_MAIN_HEIGHT) in events.css. Each card adds its own
 * min-height (62svh) plus the gap between cards (4svh) to this total.
 */
const EVENTS_MAIN_HEIGHT = 130;
const EXTRA_RATIO = (EVENTS_MAIN_HEIGHT - 100) / EVENTS_MAIN_HEIGHT;

const EVENTS = [
  {
    slug: "friday-evening-detectives-club",
    title: "The Friday Evening Detectives Club",
    host: "A Mystery-Solving Experience at The Reading Elf",
    description:
      "Think sharp. Look closer. Crack the case. Get ready for an evening of clues, riddles and exciting challenges! Put your observation and problem-solving skills to the test as you uncover mysteries and work your way towards cracking the case.",
    details: [
      ["Date", "11 December 2026"],
      ["Time", "6:30 PM onwards"],
      ["Age group", "9–12 years"],
      ["Entry fee", "Exclusively for Book Passport holders"],
    ],
    highlight: "December Launch – FREE!",
    note: "Let's make Friday evenings a little more mysterious!",
    venue: "The Reading Elf Rooftop, Thoraipakkam, Chennai",
    phone: "95000 56482",
    image: detectivesClubImage,
    imageAlt: "Four children solve a mystery in a library, with a magnifying glass, an open book, paw prints and a treasure map.",
    registrationUrl: `https://wa.me/919500056482?text=${encodeURIComponent(
      "Hi, I'd like to register for The Friday Evening Detectives Club on 11 December 2026.",
    )}`,
  },
];

export default function EventsStage() {
  const sceneRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sceneRef,
    offset: ["start start", "end end"],
  });

  /*
   * Prototype contract:
   *
   * forward:
   * the Events composition travels upward while the footer
   * rises into the viewport from below.
   *
   * reverse:
   * the footer moves back down and Events returns from above.
   *
   * Both screens share the same scroll-derived transition
   * range so there is no gap between them and the movement
   * remains fully reversible.
   */
  const eventsY = useTransform(
    scrollYProgress,
    [0, EXTRA_RATIO, 1],
    ["0svh", `-${EVENTS_MAIN_HEIGHT - 100}svh`, `-${EVENTS_MAIN_HEIGHT}svh`],
  );

  const footerY = useTransform(
    scrollYProgress,
    [0, EXTRA_RATIO, 1],
    ["100svh", "100svh", "0svh"],
  );

  return (
    <section
      ref={sceneRef}
      className="events-stage-runway"
      aria-label="Reading Elf events"
    >
      <div className="events-stage">
        <EventsNavigation />

        <motion.section
          className="events-screen events-main-screen"
          style={
            prefersReducedMotion
              ? undefined
              : { y: eventsY }
          }
        >
          <div
            className="events-main__strip"
            aria-hidden="true"
          >
            <img src={stripLogo} alt="" />
          </div>

          <div
            className="events-main__decorations"
            aria-hidden="true"
          >
            <img
              className="events-main__burst events-main__burst--green"
              src={greenBurst}
              alt=""
            />

            <img
              className="events-main__burst events-main__burst--peach"
              src={peachBurst}
              alt=""
            />

            <img
              className="events-main__burst events-main__burst--red"
              src={redBurst}
              alt=""
            />
          </div>

          <header className="events-main__intro">
            <h1>
              Stories don&rsquo;t just
              <br />
              live on shelves here.
            </h1>

            <p>
              Workshops, author sessions, and one-day experiences.
              Something to look forward to, always.
            </p>
          </header>

          <div className="events-main__cards">
            {EVENTS.map((event) => (
              <article className="events-main__card" key={event.slug}>
                <div className="events-main__card-body">
                  <h2>{event.title}</h2>
                  <p className="events-main__host">{event.host}</p>
                  <p className="events-main__desc">{event.description}</p>

                  {event.featuring && (
                    <p className="events-main__desc">
                      <strong>Featuring:</strong>
                      <br />
                      {event.featuring.map((item, index) => (
                        <span key={item}>
                          {item}
                          {index < event.featuring.length - 1 && <br />}
                        </span>
                      ))}
                    </p>
                  )}

                  <dl className="events-main__chips">
                    {event.details.map(([label, value]) => (
                      <div className="events-main__chip" key={label}>
                        <dt>{label}</dt>
                        <dd>{value}</dd>
                      </div>
                    ))}

                    {event.highlight && (
                      <div className="events-main__chip events-main__chip--highlight">
                        <dt>Highlight</dt>
                        <dd>{event.highlight}</dd>
                      </div>
                    )}
                  </dl>

                  {event.note && <p className="events-main__note">{event.note}</p>}
                  <p className="events-main__venue">
                    <strong>Venue:</strong> {event.venue}
                  </p>

                  <a
                    className="events-main__register"
                    href={event.registrationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Register on WhatsApp &middot; {event.phone}
                  </a>
                </div>

                <img
                  className="events-main__card-image"
                  src={event.image}
                  alt={event.imageAlt}
                  width="960"
                  height="960"
                />
              </article>
            ))}
          </div>
        </motion.section>

        <motion.section
          className="events-screen events-footer-screen"
          style={
            prefersReducedMotion
              ? undefined
              : { y: footerY }
          }
        >
          <EventsFooter />
        </motion.section>
      </div>
    </section>
  );
}
