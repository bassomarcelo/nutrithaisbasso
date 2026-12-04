import { graphql, useStaticQuery } from "gatsby";
import { GatsbyImage, getImage } from "gatsby-plugin-image";
import React from "react";
import Reveal from "../common/Reveal";
import { whatsappLink } from "../../content/site";
import "./Hero.css";

const MARQUEE_PHRASES = ["Emagrecimento com saúde", "Melhora da composição hormonal", "Mais energia e disposição", "Relação leve com a comida", "Prevenção de doenças", "Qualidade de vida"];

export default function Hero() {
    const data = useStaticQuery(graphql`
        query HomeHeroImage {
            image_one: file(relativePath: { eq: "04-2026/IMG_1650.jpg" }) {
                childImageSharp {
                    gatsbyImageData(layout: FULL_WIDTH, placeholder: BLURRED, formats: [AUTO, WEBP], quality: 88)
                }
            }

            image_two: file(relativePath: { eq: "15-12-2025/IMG_7572.jpg" }) {
                childImageSharp {
                    gatsbyImageData(layout: FULL_WIDTH, placeholder: BLURRED, formats: [AUTO, WEBP], quality: 88)
                }
            }
        }
    `);

    const image = getImage(data.image_two.childImageSharp.gatsbyImageData);

    return (
        <section className="tb-hero">
            <span className="tb-hero-blob tb-hero-blob--one" aria-hidden="true" />
            <span className="tb-hero-blob tb-hero-blob--two" aria-hidden="true" />
            <span className="tb-hero-watermark" aria-hidden="true">
                real
            </span>

            <div className="container-custom">
                <div className="tb-hero-grid">
                    <Reveal className="tb-hero-head">
                        <h1 className="tb-hero-title">
                            <span className="tb-hero-title-top">Thaís Basso · Nutricionista Clínica e Comportamental</span>
                            Nutrição para <em>hábitos reais</em>
                        </h1>
                        <p className="tb-hero-subtitle">Sua saúde não precisa de perfeição, precisa de um plano.</p>
                    </Reveal>

                                        <Reveal className="tb-hero-visual" delay={120}>
                        <div className="tb-hero-ring" aria-hidden="true" />
                        <div className="tb-hero-photo">
                            <GatsbyImage image={image} alt="Thaís Basso em uma cozinha, sorrindo, com vegetais frescos sobre a bancada" />
                        </div>

                        <div className="tb-hero-card tb-hero-card--method">
                            <span className="tb-hero-card-icon">
                                <i className="fas fa-seedling" aria-hidden="true" />
                            </span>
                            <span>
                                <strong>Método próprio</strong>
                                Seja Real, Não Perfeito
                            </span>
                        </div>

                        <div className="tb-hero-card tb-hero-card--numbers">
                            <strong>+5.000</strong>
                            <span>
                                atendimentos
                                <br />
                                transformadores
                            </span>
                        </div>

                        <div className="tb-hero-card tb-hero-card--online">
                            <i className="fas fa-video" aria-hidden="true" />
                            Atendimento presencial e online
                        </div>
                    </Reveal>

<Reveal className="tb-hero-body" delay={100}>
                        <p className="tb-hero-text">
                            Nutrição clínica, comportamento alimentar e estilo de vida integrados em um tratamento individualizado, que respeita sua história,
                            suas necessidades e seu momento de vida. Mais do que entregar uma dieta, meu trabalho é ajudar você a compreender seu corpo, transformar
                            hábitos, conquistar resultados e desenvolver autonomia para mantê-los.
                        </p>

                        <div className="tb-actions tb-hero-actions">
                            <a
                                className="tb-btn tb-btn--primary"
                                href={whatsappLink("Olá, Thaís! Quero começar meu tratamento nutricional.")}
                                target="_blank"
                                rel="noreferrer"
                            >
                                Quero começar meu tratamento
                                <i className="fas fa-arrow-right" aria-hidden="true" />
                            </a>
                            <a className="tb-btn tb-btn--ghost" href="#metodo">
                                Conhecer o método
                            </a>
                        </div>

                        <ul className="tb-hero-trust" aria-label="Credenciais e diferenciais">
                            <li>
                                <i className="fas fa-heart" aria-hidden="true" />
                                Mais de 5.000 atendimentos realizados
                            </li>
                            <li>
                                <i className="fas fa-laptop-medical" aria-hidden="true" />
                                Experiência clínica de mais de 6 anos
                            </li>
                            <li>
                                <i className="fas fa-seedling" aria-hidden="true" />
                                Método próprio: Seja Real, Não Perfeito
                            </li>
                        </ul>
                    </Reveal>

                </div>
            </div>

            <div className="tb-hero-marquee" aria-hidden="true">
                <div className="tb-hero-marquee-track">
                    {[0, 1].map((half) => (
                        <div className="tb-hero-marquee-group" key={half}>
                            {Array.from({ length: 4 }, (_, i) =>
                                MARQUEE_PHRASES.map((phrase) => (
                                    <React.Fragment key={`${i}-${phrase}`}>
                                        <span>{phrase}</span>
                                        <i className="fas fa-circle" />
                                    </React.Fragment>
                                ))
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
