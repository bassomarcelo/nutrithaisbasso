import { graphql, useStaticQuery, Link } from "gatsby";
import { GatsbyImage, getImage } from "gatsby-plugin-image";
import React from "react";
import CtaBanner from "../components/common/CtaBanner";
import Layout from "../components/common/Layout";
import PageHero from "../components/common/PageHero";
import Reveal from "../components/common/Reveal";
import Seo from "../components/common/Seo";
import { INSTAGRAM, whatsappLink } from "../content/site";

const TIMELINE = [
    { period: "2026–atual", title: "Pós-graduação em Nutrição Clínica – Plenitude Educação", institution: "" },
    { period: "2026", title: "Participação no Nutrição Brasil, Brasília", institution: "" },
    { period: "2025", title: "Coautoria em trabalho científico apresentado em congresso nacional", institution: "" },
    { period: "2023", title: "Início da atuação em pesquisa no grupo SMBE — Saúde da Mulher Baseada em Evidências", institution: "" },
    { period: "2021–2022", title: "Especialização em Emagrecimento e Saúde", institution: "" },
    { period: "2020", title: "Início da atuação empreendedora e clínica", institution: "" },
    { period: "2019–2021", title: "Pós-graduação em Nutrição Funcional e Comportamento Alimentar", institution: "" },
    { period: "2018", title: "Graduação em Nutrição – UCS", institution: "" },
];

export default function Sobre() {
    const data = useStaticQuery(graphql`
        query SobreImages {
            portrait_banner: file(relativePath: { eq: "04-2026/IMG_1578.jpg" }) {
                childImageSharp {
                    gatsbyImageData(layout: FULL_WIDTH, placeholder: BLURRED, formats: [AUTO, WEBP], quality: 88)
                }
            }
            portrait_final: file(relativePath: { eq: "04-2026/IMG_1544.jpg" }) {
                childImageSharp {
                    gatsbyImageData(layout: FULL_WIDTH, placeholder: BLURRED, formats: [AUTO, WEBP], quality: 88)
                }
            }
            office: file(relativePath: { eq: "fotos-thais/foto-consultorio.png" }) {
                childImageSharp {
                    gatsbyImageData(layout: FULL_WIDTH, placeholder: BLURRED, formats: [AUTO, WEBP], quality: 88)
                }
            }
        }
    `);
    const portrait_banner = getImage(data.portrait_banner.childImageSharp.gatsbyImageData);
    const portrait_final = getImage(data.portrait_final.childImageSharp.gatsbyImageData);
    const office = getImage(data.office.childImageSharp.gatsbyImageData);

    return (
        <Layout>
            <PageHero
                eyebrow="Conheça mais sobre mim"
                title="Thaís Basso"
                intro="Ciência, conhecimento e cuidado com pessoas. Nutricionista clínica e comportamental, empreendedora e apaixonada por ensinar."
                image={<GatsbyImage image={portrait_banner} alt="Thaís Basso sorrindo, sentada junto à janela" />}
            >
                <a
                    className="tb-btn tb-btn--primary"
                    href={whatsappLink("Olá, Thaís! Quero conversar sobre o atendimento nutricional.")}
                    target="_blank"
                    rel="noreferrer"
                >
                    Agendar consulta avaliativa
                    <i className="fas fa-arrow-right" aria-hidden="true" />
                </a>
                <a className="tb-btn tb-btn--ghost" href={INSTAGRAM} target="_blank" rel="noreferrer">
                    <i className="fab fa-instagram" aria-hidden="true" />
                    Me acompanhe no Instagram
                </a>
            </PageHero>

            <section className="tb-section">
                <div className="container-custom">
                    <div className="tb-split">
                        <Reveal className="tb-split-head">
                            <span className="tb-eyebrow">Minha história</span>
                            <h2>Ciência, conhecimento e cuidado com pessoas</h2>
                        </Reveal>

                        <Reveal className="tb-split-rest" delay={120}>
                            <p className="tb-lead">
                                Sou Thaís Basso, nutricionista clínica e comportamental, empreendedora e apaixonada por ensinar.
                            </p>
                            <p>
                                Minha trajetória profissional começou na educação. Antes de me dedicar integralmente à nutrição, trabalhei por mais de dez anos
                                como professora de inglês. Foi nessa experiência que desenvolvi uma das características que mais levo para minha atuação hoje: o
                                prazer em ensinar, compartilhar conhecimento e ajudar pessoas a desenvolverem novas habilidades.
                            </p>
                            <p>
                                Em 2020, iniciei minha trajetória empreendedora na nutrição clínica, construindo meu próprio consultório e desenvolvendo uma
                                abordagem que une ciência, comportamento alimentar e estilo de vida.
                            </p>
                            <p>
                                Ao longo dessa jornada, já realizei mais de 5.000 atendimentos no Brasil e no exterior, acompanhando pessoas com diferentes
                                objetivos e necessidades clínicas.
                            </p>
                            <p>
                                Sou criadora do método Seja Real, Não Perfeito, desenvolvido a partir da prática clínica e da compreensão de que cuidar da saúde
                                exige mais do que saber o que comer: exige aprender a transformar comportamentos e construir hábitos possíveis de manter.
                            </p>

                            <ul className="tb-stats">
                                <li className="tb-stat">
                                    <i className="fas fa-users" aria-hidden="true" />
                                    <p>
                                        <strong>+5.000</strong> atendimentos no Brasil e no mundo
                                    </p>
                                </li>
                                <li className="tb-stat">
                                    <i className="fas fa-stethoscope" aria-hidden="true" />
                                    <p>
                                        <strong>6</strong> anos de experiência clínica
                                    </p>
                                </li>
                            </ul>
                        </Reveal>

                        <Reveal className="tb-split-media" delay={120}>
                            <div className="tb-media-frame tb-media-frame--portrait">
                                <GatsbyImage image={office} alt="Consultório de nutrição da Thaís Basso" />
                                <span className="tb-media-frame__badge">
                                    <i className="fas fa-location-dot" aria-hidden="true" />
                                    Carlos Barbosa/RS
                                </span>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </section>

            <section className="tb-section tb-section--lavender">
                <div className="container-custom">
                    <Reveal className="tb-section-heading tb-section-heading--center">
                        <span className="tb-eyebrow">Formação e trajetória</span>
                        <h2>Ciência e atualização constante</h2>
                        <p>Acredito que cuidar da saúde de outras pessoas exige estudo contínuo. Conheça a minha formação e a trajetória que sustenta o meu trabalho.</p>
                    </Reveal>

                    <div className="tb-formation">
                        {TIMELINE.map((item, index) => (
                            <Reveal className="tb-formation-item" key={item.title} delay={index * 50}>
                                <span className="tb-formation-period">{item.period}</span>
                                <h3>{item.title}</h3>
                                <p className="tb-formation-institution">{item.institution}</p>
                            </Reveal>
                        ))}
                    </div>

                    <Reveal className="tb-science">
                        <h3>Ciência e pesquisa</h3>
                        <p>
                            Desde 2023, participo como pesquisadora voluntária do grupo SMBE — Saúde da Mulher Baseada em Evidências, vinculado à Universidade de
                            Caxias do Sul.
                        </p>
                        <p>
                            Minha atuação envolve participação em reuniões científicas, colaboração na elaboração e aplicação de questionários validados, coleta
                            de dados, traduções de materiais acadêmicos e contribuição para trabalhos e pôsteres científicos. Também participei como coautora de
                            trabalho apresentado no XXI Congresso Brasileiro de Obesidade e Síndrome Metabólica, em 2025.
                        </p>
                        <h3>Atualização e desenvolvimento profissional</h3>
                        <p>
                            Participo de cursos, congressos, grupos de estudos e atividades de atualização científica, buscando aproximar as evidências mais
                            atuais da realidade da prática clínica. Em 2026, participei do Nutrição Brasil, em Brasília, importante evento nacional de
                            atualização científica e profissional em nutrição.
                        </p>
                        <h3>Minha essência</h3>
                        <p>
                            Eu acredito que saúde é construída diariamente, por meio das nossas escolhas, relações, comportamentos e da maneira como vivemos.
                        </p>
                        <p>
                            Estudo, ensino e pratico aquilo em que acredito. Levo para o consultório a mesma curiosidade, dedicação e vontade de aprender que me
                            acompanham desde o início da minha trajetória.
                        </p>
                        <p>Amo o que faço e acredito que o conhecimento só transforma quando conseguimos aplicá-lo à vida real.</p>
                    </Reveal>
                </div>
            </section>

            <section className="tb-section">
                <div className="container-custom">
                    <div className="tb-split tb-split--reverse">
                        <Reveal className="tb-split-head">
                            <span className="tb-eyebrow">O método</span>
                            <h2>Como nasceu o Seja Real, Não Perfeito</h2>
                        </Reveal>

                        <Reveal className="tb-split-rest" delay={120}>
                            <p className="tb-lead">
                                O método nasceu da prática clínica, ao perceber que as pessoas não falhavam por falta de informação. Falhavam porque os planos não
                                cabiam na vida real.
                            </p>
                            <p>
                                A proposta é unir o que há de mais atual na nutrição com um olhar humano para comportamento, rotina e estilo de vida. Menos
                                perfeição, mais consistência. Menos proibição, mais autonomia.
                            </p>
                            <p>
                                É esse caminho que ofereço no consultório, com escuta, ciência e planos que respeitam a sua realidade.
                            </p>
                            <Link className="tb-btn tb-btn--primary" to="/metodo-seja-real-nao-perfeito">
                                Conheça o método
                                <i className="fas fa-arrow-right" aria-hidden="true" />
                            </Link>
                        </Reveal>

                        <Reveal className="tb-split-media" delay={100}>
                            <div className="tb-media-frame tb-media-frame--shift">
                                <GatsbyImage image={portrait_final} alt="Thaís Basso sentada junto à janela" />
                                <span className="tb-media-frame__badge">
                                    <i className="fas fa-seedling" aria-hidden="true" />
                                    Nutrição com escuta
                                </span>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </section>

            <CtaBanner
                title="Conheça meu trabalho de perto"
                text="Se a minha forma de olhar para a saúde fizer sentido para você, me chame no WhatsApp. Vamos encontrar o seu próximo passo."
            >
                <a
                    className="tb-btn tb-btn--whatsapp"
                    href={whatsappLink("Olá, Thaís! Quero conversar sobre o atendimento nutricional.")}
                    target="_blank"
                    rel="noreferrer"
                >
                    <i className="fab fa-whatsapp" aria-hidden="true" />
                    Falar no WhatsApp
                </a>
                <Link className="tb-btn tb-btn--ghost" to="/tratamento-nutricional">
                    Conheça o tratamento nutricional
                </Link>
            </CtaBanner>
        </Layout>
    );
}

export const Head = () => (
    <Seo
        path="/sobre"
        title="Sobre Thaís Basso | Nutricionista clínica e comportamental"
        description="Conheça Thaís Basso, nutricionista clínica e comportamental, empreendedora e apaixonada por ensinar. Formação acadêmica, pesquisa científica e a criação do método Seja Real, Não Perfeito."
    />
);
