
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Info,
} from 'lucide-react';

import { GithubIcon as Github } from '@/components/ui/brand-icons';
import { projects, getProject } from '@/data/projects';
import { ProjectGallery } from '@/components/projects/project-gallery';
import { ExternalLink } from '@/components/ui/external-link';
import { JsonLd } from '@/components/ui/json-ld';
import { TechnologyIcon } from '@/components/ui/technology-icon';
import { absoluteUrl } from '@/lib/site';

type Props = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

// ============================================================
// SEO
// ============================================================

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const project = getProject((await params).slug);

  if (!project) {
    return {
      title: 'Proyecto no encontrado',
      robots: { index: false, follow: false },
    };
  }

  const url = absoluteUrl(`/proyectos/${project.slug}`);

  const image = project.preview
    ? {
        url: project.preview.src,
        width: project.preview.width,
        height: project.preview.height,
        alt: project.preview.alt,
      }
    : {
        url: '/images/og-portfolio.png',
        width: 1200,
        height: 630,
        alt: 'Benjamin Rumay, Software Developer',
      };

  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: url },

    openGraph: {
      title: `${project.title} | Benjamin Rumay`,
      description: project.summary,
      url,
      type: 'article',
      locale: 'es_PE',
      images: [image],
    },

    twitter: {
      card: 'summary_large_image',
      title: `${project.title} | Benjamin Rumay`,
      description: project.summary,
      images: [image.url],
    },
  };
}

// ============================================================
// PROJECT DETAIL
// ============================================================

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);

  if (!project) notFound();

  const related = projects
    .filter(({ slug }) => slug !== project.slug)
    .slice(0, 2);

  const isInDevelopment = /en desarrollo|próximamente/i.test(
    project.status ?? '',
  );

  const heroImage = project.preview || project.gallery[0];

  // Evita repetir la imagen principal dentro de la galería.
  const galleryImages = project.gallery.filter(
    (image) => image.src !== heroImage?.src,
  );

  const architecture = project.architecture ?? [];

  const visibleTitle = project.shortTitle || project.title;

  const projectHost = project.demo
    ? new URL(project.demo).hostname.replace(/^www\./, '')
    : 'Vista conceptual';

  // Solo mostrar notas que aportan contexto relevante.
  const showNote =
    project.slug === 'atrium' ||
    project.slug === 'ia-cognitiva';

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="
        case-study mx-auto w-full max-w-[1440px]
        px-5 sm:px-8 lg:px-12
        pt-6 sm:pt-8
        pb-16 md:pb-20 lg:pb-24
      "
    >

      {/* SEO */}

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'CreativeWork',
          name: project.title,
          description: project.description,
          url: absoluteUrl(`/proyectos/${project.slug}`),
          author: {
            '@type': 'Person',
            name: 'Benjamin Rumay',
            url: absoluteUrl(),
          },
          ...(project.preview
            ? { image: absoluteUrl(project.preview.src) }
            : {}),
        }}
      />

      {/* ======================================================
          01. NAVEGACIÓN
          ====================================================== */}

      <div className="case-topbar">

        <nav aria-label="Ruta de navegación" className="breadcrumbs">

          <Link href="/" className="breadcrumb-link">
            Inicio
          </Link>

          <span className="breadcrumb-sep" aria-hidden="true">
            /
          </span>

          <Link href="/#projects" className="breadcrumb-link">
            Proyectos
          </Link>

          <span className="breadcrumb-sep" aria-hidden="true">
            /
          </span>

          <span className="breadcrumb-current" aria-current="page">
            {visibleTitle}
          </span>

        </nav>

        <Link href="/#projects" className="case-back-link">
          <ArrowLeft size={15} aria-hidden="true" />
          Volver a proyectos
        </Link>

      </div>


      {/* ======================================================
          02. HERO
          ====================================================== */}

      <header className="case-hero">

        <div className="case-hero-copy">

          <div className="case-hero-badges">

            <span className="case-badge">
              {project.category}
            </span>

            {project.status && (
              <span
                className={`status-chip case-status-badge${
                  isInDevelopment
                    ? ' case-status-badge--development'
                    : ''
                }`}
              >
                {project.status}
              </span>
            )}

            {heroImage?.kind === 'concept' && (
              <span className="case-badge case-badge--concept">
                Concepto visual
              </span>
            )}

          </div>

          <div className="case-hero-title-row">

            {project.logo && (
              <div className="case-hero-logo">
                <Image
                  src={project.logo}
                  width={88}
                  height={88}
                  alt={`Logo de ${project.title}`}
                  className="object-contain w-full h-full"
                />
              </div>
            )}

            <h1 className="case-title">
              {visibleTitle}
            </h1>

          </div>

          <p className="case-lead">
            {project.description}
          </p>

          {project.role && (
            <div className="case-role-line">
              <Code2 size={16} aria-hidden="true" />
              <span>
                <strong>Participación:</strong> {project.role}
              </span>
            </div>
          )}

          {/* Tecnologías */}

          <div className="case-stack-block">

            <span className="case-stack-label">
              Tecnologías
            </span>

            <ul className="case-tech-list">

              {project.technologies.map((tech, index) => {
                const slug = tech
                  .toLowerCase()
                  .replace(/\./g, '')
                  .replace(/\s+/g, '-');

                return (
                  <li
                    key={tech}
                    className={`case-tech-chip${
                      index >= 6 ? ' case-tech-chip--extra' : ''
                    }`}
                    data-tech={slug}
                  >
                    <span className="case-tech-icon" aria-hidden="true">
                      <TechnologyIcon name={tech} />
                    </span>

                    <span className="case-tech-name">
                      {tech}
                    </span>
                  </li>
                );
              })}

              {project.technologies.length > 6 && (
                <li
                  className="case-tech-chip case-tech-chip--more"
                  aria-label={`${
                    project.technologies.length - 6
                  } tecnologías adicionales`}
                >
                  +{project.technologies.length - 6}
                </li>
              )}

            </ul>

          </div>

          {/* Enlaces */}

          <div className="case-hero-actions">

            {project.demo && (
              <ExternalLink
                href={project.demo}
                className="button button-primary case-cta"
              >
                Ver proyecto
                <ArrowUpRight size={16} aria-hidden="true" />
              </ExternalLink>
            )}

            {project.github && (
              <ExternalLink
                href={project.github}
                className="button button-outline case-cta"
              >
                <Github size={16} aria-hidden="true" />
                GitHub
              </ExternalLink>
            )}

          </div>

        </div>

        {/* Imagen principal */}

        {heroImage && (
          <div className="case-hero-visual">

            <div className="case-browser-frame">

              <div className="case-browser-bar">
                <span className="case-browser-dot case-browser-dot--red" />
                <span className="case-browser-dot case-browser-dot--yellow" />
                <span className="case-browser-dot case-browser-dot--green" />

                <span className="case-browser-url">
                  {projectHost}
                </span>
              </div>

              <div className="case-browser-screen group">

                <Image
                  src={heroImage.src}
                  alt={heroImage.alt}
                  fill
                  sizes="
                    (max-width: 1023px) 94vw,
                    (max-width: 1599px) 620px,
                    (max-width: 1999px) 720px,
                    780px
                  "
                  className="
                    object-cover object-top
                    transition-transform duration-700
                    group-hover:scale-[1.03]
                  "
                  priority
                />

                <div className="case-browser-overlay" />

              </div>
            </div>
          </div>
        )}

      </header>


      {/* ======================================================
          03. RESUMEN DEL PROYECTO
          Reto + solución + implementación en un solo bloque.
          ====================================================== */}

      {(project.problem || project.solution || architecture.length > 0) && (
        <section
          className="case-section case-compact-section"
          aria-labelledby="project-overview-title"
        >

          <div className="case-section-head">
            <div className="case-section-heading-group">

              <span className="small-label">
                El trabajo realizado
              </span>

              <h2
                id="project-overview-title"
                className="case-section-title"
              >
                Contexto y desarrollo
              </h2>

            </div>
          </div>

          <div className="case-summary-grid">

            {project.problem && (
              <article className="case-summary-item">

                <span className="case-summary-label">
                  01 / DESAFÍO
                </span>

                <h3>El problema</h3>

                <p>{project.problem}</p>

              </article>
            )}

            {project.solution && (
              <article className="case-summary-item case-summary-solution">

                <span className="case-summary-label">
                  02 / SOLUCIÓN
                </span>

                <h3>
                  {isInDevelopment
                    ? 'Enfoque propuesto'
                    : 'Qué construí'}
                </h3>

                <p>{project.solution}</p>

              </article>
            )}

          </div>

          {/* Implementación técnica sin tarjetas adicionales */}

          {architecture.length > 0 && (
            <div className="case-implementation">

              <h3>
                <Code2 size={17} aria-hidden="true" />
                Implementación técnica
              </h3>

              <ul className="case-implementation-list">

                {architecture.map((item) => (
                  <li key={item}>
                    <CheckCircle2
                      size={15}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}

              </ul>
            </div>
          )}

        </section>
      )}


      {/* ======================================================
          04. GALERÍA
          ====================================================== */}

      {galleryImages.length > 0 && (
        <section
          className="case-section case-gallery-section"
          aria-labelledby="screenshots-title"
        >

          <div className="case-section-head case-section-head--split">

            <div className="case-section-heading-group">

              <span className="small-label">
                Visual del producto
              </span>

              <h2
                id="screenshots-title"
                className="case-section-title"
              >
                {project.slug === 'ia-cognitiva'
                  ? 'El sistema en funcionamiento'
                  : 'Galería del proyecto'}
              </h2>

              <p className="case-section-desc">
                {isInDevelopment
                  ? 'Propuesta visual del proyecto.'
                  : 'Algunas vistas de la experiencia desarrollada.'}
              </p>

            </div>

            <span className="case-count-pill">
              {galleryImages.length}{' '}
              {galleryImages.length === 1 ? 'captura' : 'capturas'}
            </span>

          </div>

          <ProjectGallery
            images={galleryImages}
            title={project.title}
          />

        </section>
      )}


      {/* ======================================================
          05. RESULTADO
          Sin tarjetas grandes ni metadatos repetidos.
          ====================================================== */}

      {!isInDevelopment && project.result && (
        <section
          className="case-result"
          aria-labelledby="result-title"
        >

          <span className="case-result-label">
            RESULTADO
          </span>

          <div className="case-result-content">

            <h2 id="result-title">
              Entrega del proyecto
            </h2>

            <p>{project.result}</p>

          </div>

          <CheckCircle2
            size={23}
            aria-hidden="true"
            className="case-result-icon"
          />

        </section>
      )}


      {/* ======================================================
          NOTA IMPORTANTE
          Solo en proyectos donde aporta contexto.
          ====================================================== */}

      {showNote && project.note && (
        <aside className="case-context-note">

          <Info size={17} aria-hidden="true" />

          <p>{project.note}</p>

        </aside>
      )}


      {/* ======================================================
          06. OTROS PROYECTOS
          SE CONSERVA ESTA SECCIÓN.
          ====================================================== */}

      {related.length > 0 && (
        <section
          className="case-section case-related-section"
          aria-labelledby="related-title"
        >
          <div className="case-section-head case-related-heading">
            <div className="case-section-heading-group">
              <span className="small-label">
                CONTINÚA EXPLORANDO</span>
                <h2
                id="related-title"
                className="case-section-title">
                Otros proyectos
                </h2>
              </div>
            </div>
          <div className="case-related-grid">

            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/proyectos/${item.slug}`}
                className="case-related-card group"
              >

                <div className="case-related-info">

                  {item.logo && (
                    <div className="case-related-logo">
                      <Image
                        src={item.logo}
                        width={34}
                        height={34}
                        alt={`Logo de ${item.title}`}
                        className="object-contain"
                      />
                    </div>
                  )}

                  <span className="case-related-text">

                    <small>{item.category}</small>

                    <strong>
                      {item.shortTitle || item.title}
                    </strong>

                  </span>

                </div>

                <ArrowUpRight
                  size={19}
                  aria-hidden="true"
                  className="case-related-arrow"
                />

              </Link>
            ))}

          </div>

        </section>
      )}

    </main>
  );
}
