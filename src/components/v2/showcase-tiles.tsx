import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/v2/reveal";
import { getAllShowcases } from "@/content/showcases";

export function ShowcaseTiles() {
  const showcases = getAllShowcases();

  return (
    <section
      id="showcases"
      className="hv-cats"
      aria-label="Sample showcases of initial focus areas"
    >
      <div className="hv-cats-inner">
        <header className="mb-9 grid max-w-2xl gap-3">
          <Reveal as="span" className="hv-eyebrow hv-reveal">
            Initial project showcases
          </Reveal>
          <Reveal as="h2" className="hv-display hv-reveal text-[clamp(32px,4vw,52px)]" delay={60}>
            Where your generosity <em>creates dignity.</em>
          </Reveal>
          <Reveal
            as="p"
            className="hv-reveal text-[16px] leading-relaxed text-[#6b736e]"
            delay={120}
          >
            Sample showcases of our initial humanitarian focus areas—delivered
            in partnership with approved nonprofits in Ethiopia.
          </Reveal>
        </header>

        <ul className="hv-cats-grid">
          {showcases.map((item, i) => (
            <Reveal
              key={item.id}
              as="li"
              className="hv-reveal"
              delay={i * 90}
            >
              <Link
                href={`/donate?focus=${item.slug}`}
                className="hv-cat-tile"
              >
                <Image
                  src={item.cover}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 1120px) 310px, (min-width: 680px) 50vw, 100vw"
                  className="hv-cat-img"
                />
                <span className="hv-cat-shade" aria-hidden="true" />
                <span className="hv-cat-tag">{item.tag}</span>
                <div className="hv-cat-body">
                  <span className="hv-cat-label">{item.title}</span>
                  <span className="hv-cat-blurb">{item.blurb}</span>
                  <span className="hv-cat-foot">
                    <span>Support this focus</span>
                    <span aria-hidden="true" className="hv-arrow">
                      →
                    </span>
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
