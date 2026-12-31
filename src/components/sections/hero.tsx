
import Image from 'next/image';
import { FolderKanban, Terminal, UserRound } from 'lucide-react';
import { profile } from '@/data/profile';

export function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="
        mx-auto grid w-full max-w-[1440px]
        min-[1600px]:max-w-[1600px]
        min-[2000px]:max-w-[1720px]
        px-5 sm:px-8 lg:px-12
        min-[1600px]:px-16
        min-[2000px]:px-20
        hero
      "
    >
      <div className="hero-copy">
        <p className="availability">
          <span aria-hidden="true" />
          Disponible para oportunidades
        </p>

        <h1 id="hero-title" className="hero-title">
          Benjamin Rumay
        </h1>

        <div className="typing-container hero-role">
          <span className="sr-only">{profile.role}</span>
          <span aria-hidden="true">
            <span className="typing-text">{profile.role}</span>
            <span className="cursor-blink">|</span>
          </span>
        </div>

        <p className="hero-description">
          Desarrollo soluciones web y software orientadas a{' '}
          <strong>resolver necesidades reales.</strong> Transformo ideas y procesos en
          productos digitales funcionales, mantenibles y preparados para crecer.
        </p>

        <ul className="hero-stack" aria-label="Tecnologías principales">
          {['C#', '.NET', 'React', 'Next.js', 'SQL'].map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>

        <div className="hero-buttons">
          <a href="#projects" className="button button-primary btn-ripple">
            <FolderKanban size={20} aria-hidden="true" />
            Ver mis proyectos
          </a>

          <a href="#about" className="button button-outline btn-ripple">
            <UserRound size={20} aria-hidden="true" />
            Conocer mi perfil
          </a>
        </div>
      </div>

      <div className="hero-visual">
        <figure className="hero-photo">
          <div className="photo-image image-container">
            <Image
  src="/images/benjamin-rumay.webp"
  alt="Benjamin Rumay, Software Developer"
  width={1264}
  height={848}
  priority
  unoptimized
  className="profile-image profile-photo"
/>
            <span className="image-shine" aria-hidden="true" />
          </div>

          <figcaption className="floating-card">
            <span className="photo-icon">
              <Terminal size={21} aria-hidden="true" />
            </span>

            <span>
              <strong>Disponible</strong>
              <span>Software Developer</span>
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
