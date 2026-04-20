import { useState } from 'react';

const projects = [
  {
    title: 'Quiz App',
    description:
      'A React Native quiz app that displays questions one at a time, lets users select answers, tracks progress, and shows a summary screen at the end.',
    image:
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80',
    liveLink: 'https://github.com/3lana786/react-native-quiz-app',
    repoLink: 'https://github.com/3lana786/react-native-quiz-app'
  },
  {
    title: 'To-Do List App',
    description:
      'A simple to-do list app that allows users to manage and organize tasks efficiently.',
    image:
      'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=1200&q=80',
    liveLink: 'https://github.com/3lana786/to-do-app',
    repoLink: 'https://github.com/3lana786/to-do-app'
  },
  {
    title: 'Exercise Productivity App',
    description:
      'A web-based productivity app built with PHP and MySQL to help track daily tasks.',
    image:
      'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80',
    liveLink:
      'https://students.gaim.ucf.edu/~el221569/dig3134c/assignments/assignment03/todo.php',
    repoLink:
      'https://students.gaim.ucf.edu/~el221569/dig3134c/assignments/assignment03/todo.php'
  }
];

function Navbar() {
  return (
    <nav className="navbar">
      <h2>Elana Turner</h2>
      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <h1>Hi, I’m Elana Turner</h1>
      <p> I am a Digital Media student with a passion for creating clean,
        user-friendly web and mobile applications. I enjoy turning ideas into
        functional designs and continuously improving my skills in development
        and UI design.I build clean and simple web and mobile apps.</p>
    </section>
  );
}

function About() {
  return (
    <section className="section" id="about">
      <h2>About Me</h2>
      <p>
         I enjoy building applications that are both visually appealing and easy
        to use. My goal is to create user-friendly experiences while continuing
        to grow as a developer and expand my knowledge in modern technologies. Through my coursework and personal projects, I have gained experience in
        problem-solving, UI design, and developing interactive features that
        improve user experience.I am a Digital Media student focused on React, JavaScript, and UI design.
      </p>
    </section>
  );
}

function Projects() {
  return (
    <section className="section" id="projects">
      <h2>Projects</h2>

      <div className="project-grid">
        {projects.map((project) => (
          <div key={project.title} className="card">
            <img src={project.image} alt={project.title} />

            <h3>{project.title}</h3>
            <p>{project.description}</p>

            <div>
              <a href={project.liveLink} target="_blank" rel="noreferrer">
                View Project
              </a>
              <a href={project.repoLink} target="_blank" rel="noreferrer">
                Code
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="section" id="contact">
      <h2>Contact</h2>

      <form onSubmit={handleSubmit}>
        <input placeholder="Name" />
        <input placeholder="Email" />
        <textarea placeholder="Message" />
        <button type="submit">Send</button>
      </form>

      {submitted && <p>Message sent!</p>}
    </section>
  );
}

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Contact />
    </>
  );
}