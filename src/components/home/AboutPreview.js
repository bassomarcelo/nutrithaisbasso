import { graphql, useStaticQuery } from "gatsby";
import { GatsbyImage, getImage } from "gatsby-plugin-image";
import { Link } from "gatsby";
import React from "react";
import Reveal from "../common/Reveal";
import "./AboutPreview.css";

export default function AboutPreview() {
    const data = useStaticQuery(graphql`
        query HomeAboutImage {
            image: file(relativePath: { eq: "04-2026/IMG_1650.jpg" }) {
                childImageSharp {
                    gatsbyImageData(layout: FULL_WIDTH, placeholder: BLURRED, formats: [AUTO, WEBP], quality: 88)
                }
            }
        }
    `);

    const image = getImage(data.image.childImageSharp.gatsbyImageData);

    return (
        <section className="tb-about-preview tb-section tb-section--lavender" id="sobre">
            <div className="container-custom">
                <div className="tb-about-preview-grid">
                    <Reveal className="tb-about-preview-head">
                        <span className="tb-eyebrow">Quem sou eu?</span>
                        <h2>Nutrição com escuta, ciência e realidade</h2>
                    </Reveal>

                    <Reveal className="tb-about-preview-media">
                        <span className="tb-about-preview-shape" aria-hidden="true" />
                        <div className="tb-about-preview-photo">
                            <GatsbyImage image={image} alt="Thaís Basso sorrindo, sentada no consultório" />
                        </div>
                        {/* <div className="tb-about-preview-badge">
                            <strong>CRN-2 16231D</strong>
                            <span>Nutricionista clínica</span>
                        </div> */}
                    </Reveal>

                    <Reveal className="tb-about-preview-body" delay={120}>
                        <p className="tb-lead">
                            Sou Thaís Basso, nutricionista, pós-graduada em Nutrição Funcional e Comportamento Alimentar, especialista em Emagrecimento e Saúde e
                            pós-graduanda em Nutrição Clínica. Criadora do método Seja Real, Não Perfeito, que integra ciência da nutrição, comportamento alimentar,
                            neurociência dos hábitos e estilo de vida para promover mudanças reais e sustentáveis.
                        </p>
                        <p>
                            Com mais de 5.000 atendimentos realizados no Brasil e no exterior, acredito em uma nutrição acolhedora, individualizada e possível de
                            ser aplicada à vida real, respeitando a história, as necessidades e a individualidade de cada pessoa.
                        </p>

                        <ul className="tb-about-preview-list">
                            <li>
                                <i className="fas fa-graduation-cap" aria-hidden="true" />
                                Pós-graduação em Nutrição Funcional e Comportamento Alimentar
                            </li>
                            <li>
                                <i className="fas fa-certificate" aria-hidden="true" />
                                Especialização em Emagrecimento e Saúde
                            </li>
                            <li>
                                <i className="fas fa-chart-line" aria-hidden="true" />
                                Pós-graduação em Nutrição Clínica (em andamento)
                            </li>
                            <li>
                                <i className="fas fa-heart" aria-hidden="true" />
                                Criadora do método Seja Real, Não Perfeito
                            </li>
                        </ul>

                        <Link className="tb-btn tb-btn--primary" to="/sobre">
                            Conheça meu trabalho
                            <i className="fas fa-arrow-right" aria-hidden="true" />
                        </Link>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}
