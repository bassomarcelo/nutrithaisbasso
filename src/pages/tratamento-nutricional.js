import { graphql, useStaticQuery } from "gatsby";
import { GatsbyImage, getImage } from "gatsby-plugin-image";
import React from "react";
import CtaBanner from "../components/common/CtaBanner";
import Faq from "../components/common/Faq";
import Layout from "../components/common/Layout";
import PageHero from "../components/common/PageHero";
import Precision from "../components/common/Precision";
import Reveal from "../components/common/Reveal";
import Seo from "../components/common/Seo";
import { HOME_FAQ, MODALITIES, PLANS, whatsappLink } from "../content/site";

const PLAN_ICONS = { violet: "fa-chart-line", green: "fa-gem" };

export default function Tratamento() {
    const data = useStaticQuery(graphql`
        query TratamentoHeroImage {
            image: file(relativePath: { eq: "guia/pilar-nutricao.jpg" }) {
                childImageSharp {
                    gatsbyImageData(layout: FULL_WIDTH, placeholder: BLURRED, formats: [AUTO, WEBP], quality: 88)
                }
            }
        }
    `);
    const image = getImage(data.image.childImageSharp.gatsbyImageData);

    return (
        <Layout page="tratamento">
            <PageHero
                eyebrow="Tratamento nutricional"
                title="Seu tratamento começa com uma avaliação individual"
                intro="Cada pessoa chega com uma história, necessidades e objetivos diferentes. Por isso, não trabalhamos com planos prontos ou protocolos iguais para todos."
                image={<GatsbyImage image={image} alt="Prato completo com vegetais, grãos, legumes e salmão" />}
            >
                <a
                    className="tb-btn tb-btn--primary"
                    href={whatsappLink("Olá, Thaís! Quero agendar uma consulta avaliativa.")}
                    target="_blank"
                    rel="noreferrer"
                >
                    Agendar consulta avaliativa
                    <i className="fas fa-arrow-right" aria-hidden="true" />
                </a>
            </PageHero>

            <section className="tb-section" id="consulta-avaliativa">
                <div className="container-custom">
                    <Reveal className="tb-section-heading tb-section-heading--center">
                        <span className="tb-eyebrow">O primeiro passo</span>
                        <h2>Consulta avaliativa</h2>
                        <p>
                            Um primeiro encontro para compreender sua saúde, identificar prioridades e estabelecer os próximos passos. A partir dessa avaliação,
                            definimos a estratégia nutricional e a necessidade de acompanhamento.
                        </p>
                    </Reveal>

                    <div className="tb-split">
                        <Reveal className="tb-split-copy tb-text-list">
                            <p><strong>Inclui:</strong></p>
                            <ul className="tb-check-list">
                                {PLANS[0].includes.map((item) => (
                                    <li key={item}>{item}</li>
                                ))}
                            </ul>
                        </Reveal>

                        <Reveal className="tb-split-media" delay={120}>
                            <div className="tb-precision-card">
                                <p className="tb-note">
                                    A consulta pode ser um atendimento pontual ou o início de um acompanhamento nutricional. Os valores são apresentados pelo
                                    WhatsApp, conforme a modalidade e o acompanhamento indicado.
                                </p>
                                <a
                                    className="tb-btn tb-btn--whatsapp"
                                    href={whatsappLink(PLANS[0].message)}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    <i className="fab fa-whatsapp" aria-hidden="true" />
                                    {PLANS[0].cta}
                                </a>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </section>

            <section className="tb-section tb-section--lavender" id="acompanhamentos">
                <div className="container-custom">
                    <Reveal className="tb-section-heading tb-section-heading--center">
                        <span className="tb-eyebrow">Escolha do acompanhamento</span>
                        <h2>Evolução e Plenitude</h2>
                        <p>
                            Você precisa entender que existe um processo de avaliação e que a recomendação do acompanhamento adequado vem depois dela — não é
                            necessário decidir sozinho quantas consultas comprar.
                        </p>
                    </Reveal>

                    <div className="tb-grid tb-grid--2">
                        {PLANS.slice(1).map((plan) => (
                            <Reveal
                                className={`tb-plan-card tb-plan-card--${plan.tone} tb-plan-card--featured`}
                                key={plan.name}
                                threshold={0}
                            >
                                <div className="tb-plan-head">
                                    <span className={`tb-icon-bubble tb-plan-icon tb-plan-icon--${plan.tone}`}>
                                        <i className={`fas ${PLAN_ICONS[plan.tone]}`} aria-hidden="true" />
                                    </span>
                                    <span className={`tb-tag tb-tag--${plan.tone}`}>{plan.label}</span>
                                </div>
                                <h3>{plan.name}</h3>
                                <span className="tb-plan-meta">{plan.meta}</span>
                                <p className="tb-plan-description">{plan.description}</p>
                                <ul className="tb-plan-includes">
                                    {plan.includes.map((item) => (
                                        <li key={item}>
                                            <i className="fas fa-check" aria-hidden="true" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                                <div className="tb-plan-foot">
                                    <a className="tb-plan-cta" href={whatsappLink(plan.message)} target="_blank" rel="noreferrer">
                                        {plan.cta}
                                        <i className="fas fa-arrow-right" aria-hidden="true" />
                                    </a>
                                </div>
                            </Reveal>
                        ))}
                    </div>

                    <Reveal className="tb-plans-note">
                        <p className="tb-note">
                            <strong>Qual acompanhamento é ideal para você?</strong> A indicação acontece após a consulta avaliativa, considerando suas
                            necessidades, objetivos, disponibilidade e complexidade do tratamento. O primeiro passo é agendar sua avaliação pelo WhatsApp.
                        </p>
                    </Reveal>
                </div>
            </section>

            <section className="tb-section" id="formatos">
                <div className="container-custom">
                    <Reveal className="tb-section-heading tb-section-heading--center">
                        <span className="tb-eyebrow">Presencial e online</span>
                        <h2>O cuidado acompanha você, onde estiver</h2>
                        <p>
                            Em ambos os formatos, a proposta é a mesma: um tratamento nutricional baseado em ciência, individualidade e mudanças sustentáveis.
                        </p>
                    </Reveal>

                    <div className="tb-atendimento-grid">
                        {MODALITIES.map((modality, index) => (
                            <Reveal className="tb-atendimento-card" key={modality.key} delay={index * 100} threshold={0}>
                                <div className="tb-atendimento-head">
                                    <span className="tb-atendimento-icon">
                                        <i className={`fas ${modality.icon}`} aria-hidden="true" />
                                    </span>
                                    {modality.tag && <span className="tb-tag tb-tag--violet">{modality.tag}</span>}
                                </div>

                                <h3>{modality.title}</h3>
                                <span className="tb-atendimento-meta">{modality.meta}</span>
                                <p className="tb-atendimento-text">{modality.text}</p>

                                <ul className="tb-check-list tb-atendimento-list">
                                    {modality.items.map((item) => (
                                        <li key={item}>{item}</li>
                                    ))}
                                </ul>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <Precision />
            <Faq items={HOME_FAQ} title="Perguntas frequentes" />

            <CtaBanner
                title="O primeiro passo é uma conversa"
                text="Agende sua consulta avaliativa pelo WhatsApp. A partir dela, construímos juntas a estratégia mais adequada para a sua saúde."
            >
                <a
                    className="tb-btn tb-btn--whatsapp"
                    href={whatsappLink("Olá, Thaís! Quero agendar uma consulta avaliativa.")}
                    target="_blank"
                    rel="noreferrer"
                >
                    <i className="fab fa-whatsapp" aria-hidden="true" />
                    Agendar consulta avaliativa
                </a>
            </CtaBanner>
        </Layout>
    );
}

export const Head = () => (
    <Seo
        path="/tratamento-nutricional"
        title="Tratamento Nutricional | Thaís Basso"
        description="Seu tratamento começa com uma avaliação individual: consulta avaliativa, acompanhamentos Evolução e Plenitude, atendimento presencial e online e recursos de Saúde de Precisão."
    />
);
