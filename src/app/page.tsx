
import Link from "next/link";
import { getBrands, getSiteSettings } from "@/sanity/queries";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BrandCarousel } from "@/components/BrandCarousel";

type Brand = {
  _id: string;
  name: string;
  kicker?: string;
  description?: string;
  imageUrl?: string;
  menuUrl?: string;
  carouselImages?: {
    imageUrl: string;
    alt?: string;
    caption?: string;
  }[];
};

export const revalidate = 60;

export default async function HomePage() {
  const [brands, settings] = await Promise.all([
    getBrands(),
    getSiteSettings()
  ]);

  return (
    <>
      <Header />

      <main>
        {/* HERO */}
        <section className="hero">
          <div className="hero__shade" />

          <div className="hero__content">
            <span className="eyebrow">
              {settings?.heroEyebrow || "UNA FAMILIA, TRES EXPERIENCIAS"}
            </span>

            <h1>
              {settings?.heroTitle || "El sabor de encontrarnos."}
            </h1>

            <p>
              {settings?.heroDescription ||
                "Pizza napoletana, pastas artesanales y street food. Elegí tu próxima experiencia FRANCESCO."}
            </p>

            <a className="button button--light" href="#experiencias">
              Descubrí nuestras marcas
            </a>
          </div>

          <div className="hero__scroll">
            DESLIZÁ PARA DESCUBRIR
          </div>
        </section>

        {/* INTRODUCCIÓN */}
        <section className="intro section-wrap">
          <span className="eyebrow">
            BIENVENIDOS A FRANCESCO
          </span>

          <h2>
            Una misma pasión.
            <br />
            <em>Tres maneras de vivirla.</em>
          </h2>

          <p>
            Creemos en los buenos momentos alrededor de una mesa.
            Por eso creamos propuestas distintas, unidas por la calidad,
            el sabor y las ganas de compartir.
          </p>
        </section>

        {/* MARCAS Y CARRUSELES */}
        <section id="experiencias" className="brands-section">
          <div className="section-heading">
            <span className="eyebrow">
              NUESTRAS EXPERIENCIAS
            </span>

            <h2>Encontrá tu Francesco</h2>
          </div>

          <div className="brand-grid">
           {(brands as Brand[]).map((brand) => (
              <article
                className="brand-card"
                key={brand._id}
              >
                <div className="brand-card__image">

                  <BrandCarousel
                    brandName={brand.name}
                    fallbackImage={brand.imageUrl}
                    slides={brand.carouselImages || []}
                  />

                  <div className="brand-card__overlay" />

                  <div className="brand-card__copy">
                    <span>
                      {brand.kicker || "FRANCESCO"}
                    </span>

                    <h3>{brand.name}</h3>

                    <p>{brand.description}</p>

                    {brand.menuUrl ? (
                      <a
                        href={brand.menuUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-link"
                      >
                        VER MENÚ ↗
                      </a>
                    ) : (
                      <span className="text-link text-link--muted">
                        MENÚ PRÓXIMAMENTE
                      </span>
                    )}
                  </div>

                </div>
              </article>
            ))}
          </div>
        </section>

        {/* HISTORIA */}
        <section id="historia" className="story section-wrap">
          <div>
            <span className="eyebrow">
              NUESTRA HISTORIA
            </span>

            <h2>
              Hecho para
              <br />
              <em>compartir.</em>
            </h2>
          </div>

          <p>
            {settings?.story ||
              "FRANCESCO reúne distintas formas de disfrutar la gastronomía: recetas, ingredientes y espacios pensados para encontrarnos. Esta sección se podrá editar desde el panel de administración."}
          </p>
        </section>

        {/* CIERRE */}
        <section className="closing">
          <span className="eyebrow">
            FRANCESCO
          </span>

          <h2>
            Nos vemos
            <br />
            <em>alrededor de la mesa.</em>
          </h2>

          <a className="button button--light" href="#experiencias">
            Elegí tu experiencia
          </a>
        </section>
      </main>

      <Footer />
    </>
  );
}
