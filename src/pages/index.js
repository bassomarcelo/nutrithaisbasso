import { graphql, useStaticQuery } from "gatsby";
import { GatsbyImage, getImage } from "gatsby-plugin-image";
import React from "react";
import Layout from "../components/common/Layout";
import Seo from "../components/common/Seo";
import CtaBanner from "../components/common/CtaBanner";
import Faq from "../components/common/Faq";
import Precision from "../components/common/Precision";
import Reveal from "../components/common/Reveal";
import AboutPreview from "../components/home/AboutPreview";
import Atendimento from "../components/home/Atendimento";
import Hero from "../components/home/Hero";
import MethodSummary from "../components/home/MethodSummary";
import Plans from "../components/home/Plans";
import Testimonials from "../components/home/Testimonials";
import { HOME_FAQ, INSTAGRAM, whatsappLink } from "../content/site";

export default function Home() {
    const data = useStaticQuery(graphql`
        query CadaPessoaImage {
            image: file(relativePath: { eq: "guia/estilo-rotina.jpg" }) {
                childImageSharp {
                    gatsbyImageData(layout: FULL_WIDTH, placeholder: BLURRED, formats: [AUTO, WEBP], quality: 88)
                }
            }
        }
    `);
    const image = getImage(data.image.childImageSharp.gatsbyImageData);

    return (
        <Layout>
            <Hero />
            <AboutPreview />

            <section className="tb-section" id="caminho">
                <div className="container-custom">
                    <div className="tb-split">
                        <Reveal className="tb-split-head">
                            <span className="tb-eyebrow">Como posso ajudar?</span>
                            <h2>Cada pessoa tem uma história. Cada tratamento precisa ter um caminho.</h2>
                        </Reveal>

                        <Reveal className="tb-split-rest" delay={120}>
                            <p>
                                Você pode estar buscando emagrecimento, melhora da saúde intestinal, organização alimentar, mais energia, melhora da composição
                                corporal ou uma relação mais equilibrada com a comida.
                            </p>
                            <p>
                                Independente do seu objetivo, o primeiro passo é compreender o que está acontecendo na sua vida e identificar quais mudanças
                                realmente fazem sentido.
                            </p>
                            <p>
                                Meu trabalho une avaliação clínica, nutrição baseada em evidências, comportamento alimentar e os diferentes pilares do estilo de
                                vida para construir um tratamento individualizado.
                            </p>
                            <p>
                                <strong>Você não precisa saber exatamente qual plano escolher. Essa definição acontece depois da sua avaliação nutricional.</strong>
                            </p>
                            <div className="tb-actions">
                                <a
                                    className="tb-btn tb-btn--primary"
                                    href={whatsappLink("Olá, Thaís! Quero começar meu tratamento nutricional.")}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    Agendar consulta avaliativa
                                    <i className="fas fa-arrow-right" aria-hidden="true" />
                                </a>
                                <a className="tb-btn tb-btn--ghost" href="#metodo">
                                    Conhecer o método
                                </a>
                            </div>
                        </Reveal>
                        <Reveal className="tb-split-media" delay={120}>
                            <div className="tb-media-frame tb-media-frame--wide">
                                <GatsbyImage image={image} alt="Thaís Basso anotando o planejamento da semana na cozinha" />
                            </div>
                        </Reveal>
                    </div>
                    <Reveal className="tb-promise-quote">
                        <blockquote>
                            “Não quero que você apenas alcance um resultado. Quero que aprenda a cuidar da sua saúde para conseguir mantê-la.”
                        </blockquote>
                    </Reveal>
                </div>
            </section>

            <Atendimento />
            <Plans />
            <MethodSummary />
            {/* <Precision /> */}
            <Testimonials />

            <Faq items={HOME_FAQ} title="Perguntas frequentes" subtitle="Se a sua dúvida não estiver aqui, me chame no WhatsApp. Será um prazer conversar." />

            <CtaBanner
                title="Seu próximo passo pode ser mais leve"
                text="Me conte o que você está buscando. Vamos encontrar juntas um caminho possível para a sua rotina, com saúde e sem culpa."
            >
                <a
                    className="tb-btn tb-btn--whatsapp"
                    href={whatsappLink("Olá, Thaís! Quero conversar sobre o atendimento nutricional.")}
                    target="_blank"
                    rel="noreferrer"
                >
                    <i className="fab fa-whatsapp" aria-hidden="true" />
                    Falar com a Thaís no WhatsApp
                </a>
                <a className="tb-btn tb-btn--ghost" href={INSTAGRAM} target="_blank" rel="noreferrer">
                    <i className="fab fa-instagram" aria-hidden="true" />
                    Ver o Instagram
                </a>
            </CtaBanner>
        </Layout>
    );
}

export const Head = () => (
    <Seo
        path="/"
        title="Thaís Basso | Nutricionista Clínica e Comportamental"
        description="Nutrição clínica, comportamento alimentar e estilo de vida integrados em um tratamento individualizado. Atendimento presencial em Carlos Barbosa/RS e online para todo o Brasil e o exterior. Seu tratamento começa com uma avaliação individual."
    />
);
