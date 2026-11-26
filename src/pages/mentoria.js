import React from "react";
import CtaBanner from "../components/common/CtaBanner";
import Layout from "../components/common/Layout";
import PageHero from "../components/common/PageHero";
import Reveal from "../components/common/Reveal";
import Seo from "../components/common/Seo";
import { MENTORSHIP_TOPICS, whatsappLink } from "../content/site";

export default function Mentoria() {
    return (
        <Layout page="mentoria">
            <PageHero
                eyebrow="Mentoria para nutricionistas"
                title="Transforme seu conhecimento em uma prática clínica de valor"
                intro="Acredito que ser uma boa nutricionista vai muito além de dominar a prescrição nutricional. É preciso saber acolher, avaliar, comunicar, educar, acompanhar e construir uma experiência de atendimento que realmente faça diferença na vida do paciente."
            >
                <a
                    className="tb-btn tb-btn--primary"
                    href={whatsappLink("Olá, Thaís! Quero conhecer a mentoria para nutricionistas.")}
                    target="_blank"
                    rel="noreferrer"
                >
                    Quero conhecer a mentoria
                    <i className="fas fa-arrow-right" aria-hidden="true" />
                </a>
            </PageHero>

            <section className="tb-section" id="trajetoria">
                <div className="container-custom">
                    <div className="tb-essence">
                        <span className="tb-eyebrow">Minha trajetória</span>
                        <p>
                            Minha trajetória começou em 2020, quando construí meu consultório do zero. Desde então, desenvolvi uma prática clínica própria, criei
                            o método Seja Real, Não Perfeito, construí uma marca e alcancei mais de R$ 1 milhão acumulado no negócio.
                        </p>
                        <p>
                            Hoje, quero compartilhar os aprendizados dessa trajetória com nutricionistas que desejam desenvolver sua prática clínica e construir
                            um negócio mais estruturado.
                        </p>
                    </div>
                </div>
            </section>

            <section className="tb-section tb-section--lavender" id="temas">
                <div className="container-custom">
                    <Reveal className="tb-section-heading tb-section-heading--center">
                        <span className="tb-eyebrow">Mentoria</span>
                        <h2>O que podemos desenvolver juntas?</h2>
                        <p>
                            Uma mentoria individualizada, construída a partir dos seus objetivos e do momento da sua prática profissional.
                        </p>
                    </Reveal>

                    <div className="tb-grid tb-grid--4 tb-swipe-sm">
                        {MENTORSHIP_TOPICS.map((topic, index) => (
                            <Reveal className="tb-card" key={topic.title} delay={index * 50} threshold={0}>
                                <span className="tb-icon-bubble tb-icon-bubble--violet">
                                    <i className={`fas ${topic.icon}`} aria-hidden="true" />
                                </span>
                                <h3>{topic.title}</h3>
                                <p className="tb-small">{topic.text}</p>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="tb-section" id="para-quem">
                <div className="container-custom">
                    <Reveal className="tb-section-heading tb-section-heading--center">
                        <span className="tb-eyebrow">Para quem é?</span>
                        <h2>Para nutricionistas que querem evoluir</h2>
                        <p>
                            Nutricionistas que desejam aprimorar a prática clínica, oferecer uma experiência de atendimento mais completa, desenvolver sua
                            identidade profissional e construir um negócio sustentável.
                        </p>
                    </Reveal>
                </div>
            </section>

            <CtaBanner
                title="Conheça a mentoria e desenvolva sua prática profissional comigo"
                text="Me conte o momento da sua prática e o que você quer construir. Vamos planejar, juntas, os próximos passos da sua jornada profissional."
            >
                <a
                    className="tb-btn tb-btn--whatsapp"
                    href={whatsappLink("Olá, Thaís! Quero conhecer a mentoria para nutricionistas.")}
                    target="_blank"
                    rel="noreferrer"
                >
                    <i className="fab fa-whatsapp" aria-hidden="true" />
                    Quero conhecer a mentoria
                </a>
            </CtaBanner>
        </Layout>
    );
}

export const Head = () => (
    <Seo
        path="/mentoria"
        title="Mentoria para Nutricionistas | Thaís Basso"
        description="Mentoria para nutricionistas: desenvolva sua prática clínica, a experiência do paciente, o posicionamento profissional e um negócio sustentável."
    />
);
