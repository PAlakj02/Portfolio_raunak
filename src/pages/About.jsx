import { EMAIL, CV_URL, INSTAGRAM_URL } from "../pages.js";
import { openContact } from "../contact.js";

export default function About() {
  return (
    <section className="section about-hello">
      <div className="container hello-grid">
        <div>
          <blockquote className="about-quote">
            Design is more than solving problems. It is about opening doors, creating possibilities, and building a
            world where everyone has the opportunity to participate, create, and thrive!!!
          </blockquote>
          <p className="lead">
            I'm Raunak Garhyan, founder of <b>The Design Collective</b>, an initiative focused on making design
            accessible to everyone, regardless of their abilities, backgrounds, or circumstances. I believe every
            student deserves the opportunity to explore, experience, and express themselves through art.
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
            <button type="button" className="btn" onClick={openContact}>Get in touch!! →</button>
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
        <aside className="contact-card">
          <span className="cc-tag">Palo Alto, CA</span>
          <div className="img-slot" style={{ aspectRatio: "1 / 1" }}>
            <img src="/img/portrait.jpg" alt="Portrait of Raunak Garhyan" />
          </div>
          <div className="cc-body">
            <h3>CONTACT :</h3>
            <p>Gunn High School</p>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </div>
        </aside>
      </div>
    </section>
  );
}
