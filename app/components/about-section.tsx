import { Reveal } from "./reveal";

export function AboutSection() {
  return (
    <section className="about-section section-frame" id="about">
      <div className="stars" aria-hidden="true" />
      <Reveal>
        <h2 className="center-title">01 // ABOUT</h2>
      </Reveal>
      <Reveal className="about-copy" delay={0.1}>
        <p>
          Age is just a number, but experience is earned. I&apos;m a
          13-year-old developer and IT enthusiast who started this journey at
          the age of 10. Over the past 3 years, I have dedicated myself to
          learning modern technologies, improving my skills, and building
          real-world digital projects.
        </p>
        <p>
          What started as curiosity about websites and applications quickly
          turned into a strong passion for programming and technology. Since
          then, I have successfully developed 30+ projects, ranging from
          responsive websites to modern frontend applications and interactive
          user interfaces.
        </p>
        <p>
          I work with technologies such as HTML, CSS, JavaScript, React,
          Next.js, Tailwind CSS,Python and more. I enjoy transforming ideas into
          clean, functional, and visually engaging digital experiences while
          continuously exploring new tools, libraries, and development trends.
        </p>
        <p>
          I&apos;m always looking for new challenges, creative opportunities, and
          ways to grow as a developer. My goal is to keep building impactful
          projects, expand my knowledge, and become a highly skilled full-stack
          engineer in the future.
        </p>
        <p className="contact-lines">
          Email: <a href="mailto:a376666680@gmail.com">a376666680@gmail.com</a>
          <br />
          Phone: <a href="tel:+998999559737">+998 99 955 97 37</a>
        </p>
      </Reveal>
    </section>
  );
}
