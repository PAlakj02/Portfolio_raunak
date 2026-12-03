import { EMAIL, CV_URL, INSTAGRAM_URL } from "../pages.js";
import Logos from "../components/Logos.jsx";

export default function About() {
  return (
    <>
    <section className="section about-hello">
      <div className="container hello-grid">
        <div>
          <h1 className="about-title">Hello, I'm Raunak</h1>
          <p className="about-from">I'm from Palo Alto, CA</p>
          <blockquote className="about-quote">
            Design is more than solving problems. It is about opening doors, creating possibilities, and building a
            world where everyone has the opportunity to participate, create, and thrive!!!
          </blockquote>
          <p className="lead">
            I'm Raunak Garhyan, a student at Gunn High School and founder of{" "}
            <b>The Design Collective</b>, an initiative focused on making design accessible to everyone, regardless
            of their abilities, backgrounds, or circumstances. I believe every student deserves the opportunity to
            explore, experience, and express themselves through art.
          </p>

          <h2 className="about-h3">Have a project?</h2>
          <p className="lead">
            I am a graphic designer and HCI enthusiast available for freelance and contract work across branding
            &amp; rebranding, graphic design, UI/UX development, and marketing visuals.
          </p>
          <p className="lead">
            Whether you're building a brand from scratch or taking an existing one to the next level, I bring
            creative vision and human-centered design to turn ideas into compelling visual experiences.
          </p>
          <div className="btn-row">
            <a className="btn" href={`mailto:${EMAIL}`} target="_blank" rel="noopener noreferrer">Get in touch!!</a>
          </div>

          <p className="lead about-news">
            <b>News!!!</b> A few high resolution cameras were bought for KIIT JEE schools in Gurugram to enable
            virtual learning!
          </p>

          <p className="lead about-more">
            Know more details about my projects via my{" "}
            <a href={CV_URL} target="_blank" rel="noopener noreferrer">CV</a> and{" "}
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">Instagram</a>.
          </p>
        </div>
        <aside className="about-photo">
          <img src="/img/raunak-portrait.png" alt="Portrait of Raunak Garhyan" width="506" height="423" />
          <a href={`mailto:${EMAIL}`} target="_blank" rel="noopener noreferrer">{EMAIL}</a>
        </aside>
      </div>
    </section>
    <Logos />
    </>
  );
}
