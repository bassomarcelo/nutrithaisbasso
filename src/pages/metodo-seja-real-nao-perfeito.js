import { graphql, useStaticQuery, Link } from "gatsby";
import { GatsbyImage, getImage } from "gatsby-plugin-image";
import React from "react";
import CtaBanner from "../components/common/CtaBanner";
import Layout from "../components/common/Layout";
import PageHero from "../components/common/PageHero";
import Reveal from "../components/common/Reveal";
import Seo from "../components/common/Seo";
import { METHOD_PHASES, PILLARS, whatsappLink } from "../content/site";

const DIFFERENTIALS = [
    {
        icon: "fa-user-check",
        title: "Individual, não padronizado",
        text: "Nada de plano pronto. A sua história, a sua rotina e os seus objetivos definem o caminho.",
    },
    {
        icon: "fa-comments",
        title: "Escuta antes de orientação",
        text: "Comportamento alimentar não se resolve com mais regras. Primeiro entendemos o que está por trás das escolhas.",
    },
    {
        icon: "fa-book-open",
        title: "Cardápios ilustrados",
        text: "Material visual e exclusivo para aprender combinações e trocas, sem depender de uma dieta engessada.",
    },
    {
        icon: "fa-chart-line",
        title: "Autonomia a longo prazo",
        text: "O objetivo é que você não precise de mim para sempre. Você aprende a cuidar de si com consciência.",
    },
];

export default function Metodo() {
    const data = useStaticQuery(graphql`
        query MetodoPageImages {
            image: file(relativePath: { eq: "04-2026/IMG_1354.jpg" }) {
                childImageSharp {
                    gatsbyImageData(layout: FULL_WIDTH, placeholder: BLURRED, formats: [AUTO, WEBP], quality: 88)
                }
            }

            pilar_0: file(relativePath: { eq: "guia/pilar-nutricao.jpg" }) {
                childImageSharp {
                    gatsbyImageData(layout: FULL_WIDTH, placeholder: BLURRED, formats: [AUTO, WEBP], quality: 85)
                }
            }
            pilar_1: file(relativePath: { eq: "guia/pilar-movimento.jpg" }) {
                childImageSharp {
                    gatsbyImageData(layout: FULL_WIDTH, placeholder: BLURRED, formats: [AUTO, WEBP], quality: 85)
                }
            }
            pilar_2: file(relativePath: { eq: "guia/pilar-sono.jpg" }) {
                childImageSharp {
                    gatsbyImageData(layout: FULL_WIDTH, placeholder: BLURRED, formats: [AUTO, WEBP], quality: 85)
                }
            }
            pilar_3: file(relativePath: { eq: "guia/pilar-estresse.jpg" }) {
                childImageSharp {
                    gatsbyImageData(layout: FULL_WIDTH, placeholder: BLURRED, formats: [AUTO, WEBP], quality: 85)
                }
            }
            pilar_4: file(relativePath: { eq: "guia/pilar-relacionamentos.jpg" }) {
                childImageSharp {
                    gatsbyImageData(layout: FULL_WIDTH, placeholder: BLURRED, formats: [AUTO, WEBP], quality: 85)
                }
            }
            pilar_5: file(relativePath: { eq: "guia/pilar-criatividade.jpg" }) {
                childImageSharp {
                    gatsbyImageData(layout: FULL_WIDTH, placeholder: BLURRED, formats: [AUTO, WEBP], quality: 85)
                }
            }
            pilar_6: file(relativePath: { eq: "guia/pilar-autoconhecimento.jpg" }) {
                childImageSharp {
                    gatsbyImageData(layout: FULL_WIDTH, placeholder: BLURRED, formats: [AUTO, WEBP], quality: 85)
                }
            }
            pilar_7: file(relativePath: { eq: "guia/pilar-motivacao.jpg" }) {
                childImageSharp {
                    gatsbyImageData(layout: FULL_WIDTH, placeholder: BLURRED, formats: [AUTO, WEBP], quality: 85)
                }
            }
        }
    `);
    const image = getImage(data.image.childImageSharp.gatsbyImageData);
    const pillarImages = PILLARS.map((pillar, index) => getImage(data[`pilar_${index}`].childImageSharp.gatsbyImageData));

    return (
        <Layout>
            <PageHero
                eyebrow="A metodologia do tratamento"
                title="Método Seja Real, Não Perfeito"
                intro={
                    <>
                        Um método para transformar hábitos, construir saúde e conquistar autonomia.
                        <br />
                        A metodologia que orienta o tratamento nutricional: um processo educativo e comportamental, que integra nutrição clínica, comportamento
                        alimentar, neurociência dos hábitos e estilo de vida — e respeita os diferentes estágios de mudança de cada pessoa.
                    </>
                }
                image={<GatsbyImage image={image} alt="Thaís Basso sorrindo, em um retrato de estúdio" />}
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

            <section className="tb-section tb-essence-section">
                <div className="container-custom">
                    <Reveal className="tb-essence">
                        <span className="tb-eyebrow">A essência</span>
                        <h2>Real é possível. <br/>Perfeito é uma armadilha.</h2>
                        {/* <p className="tb-lead">
                            A busca pela perfeição cria um ciclo: você se cobra, não consegue sustentar, sente culpa e recomeça. O método inverte essa lógica.
                        </p> */}
                        <p>
                            Aqui, o ponto de partida é a sua vida como ela é. A partir dela, construímos mudanças que fazem sentido, com ciência e acolhimento.
                            Ser real não é desistir de cuidar; é escolher um caminho que você consegue manter.
                        </p>
                        <p>
                            O resultado não é uma dieta que dura algumas semanas, mas uma relação mais consciente e saudável com a comida e com o seu corpo.
                        </p>
                    </Reveal>
                </div>
            </section>

            <section className="tb-section tb-section--lavender">
                <div className="container-custom">
                    <Reveal className="tb-section-heading tb-section-heading--center">
                        <span className="tb-eyebrow">As quatro fases do método</span>
                        <h2>Como o método acontece na prática</h2>
                        <p>Um processo educativo e comportamental, que respeita o momento de cada pessoa, suas dificuldades, suas possibilidades e sua prontidão para mudar.</p>
                    </Reveal>

                    <div className="tb-steps tb-swipe-sm">
                        {METHOD_PHASES.map((phase, index) => (
                            <Reveal className="tb-step" key={phase.number} delay={index * 80}>
                                <span className="tb-step-number">{phase.number}</span>
                                <div className="tb-step-header">
                                    <i className={`fas ${phase.icon} tb-step-icon`} aria-hidden="true" />
                                    <h3>{phase.title}</h3>
                                </div>
                                <div className="tb-step-body">
                                    <p>{phase.text}</p>
                                </div>
                            </Reveal>
                        ))}
                    </div>

                    <Reveal className="tb-method-motto">
                        <h3>Seja real. Aprenda. Evolua. Mantenha.</h3>
                        <p className="tb-note">
                            As fases não são etapas rígidas. Uma pessoa pode precisar retornar a uma determinada fase, aprofundar um comportamento ou reorganizar
                            o tratamento. Isso é justamente o diferencial de respeitar os estágios de mudança.
                        </p>
                    </Reveal>
                </div>
            </section>

            <section className="tb-section">
                <div className="container-custom">
                    <Reveal className="tb-section-heading tb-section-heading--center">
                        <span className="tb-eyebrow">Diferenciais</span>
                        <h2>Por que esse método funciona para a vida real</h2>
                    </Reveal>
                    <div className="tb-grid tb-grid--4 tb-swipe-sm">
                        {DIFFERENTIALS.map((item, index) => (
                            <Reveal className="tb-card" key={item.title} delay={index * 70} threshold={0}>
                                <span className="tb-icon-bubble tb-icon-bubble--violet">
                                    <i className={`fas ${item.icon}`} aria-hidden="true" />
                                </span>
                                <h3>{item.title}</h3>
                                <p className="tb-small">{item.text}</p>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="tb-section tb-section--lavender">
                <div className="container-custom">
                    <Reveal className="tb-section-heading tb-section-heading--center">
                        <span className="tb-eyebrow">Pilares da saúde</span>
                        <h2>Saúde é construída em conjunto</h2>
                        <p>Os pilares que orientam o método e fazem parte das estratégias de cuidado.</p>
                    </Reveal>
                    <div className="tb-grid tb-grid--3 tb-swipe-sm">
                        {PILLARS.map((pillar, index) => (
                            <Reveal className="tb-card tb-pillar" key={pillar.title} delay={index * 50} threshold={0}>
                                <div className="tb-pillar-media">
                                    <GatsbyImage image={pillarImages[index]} alt={pillar.alt} />
                                </div>
                                <div className="tb-pillar-body">
                                    <h3>
                                        {index + 1}. {pillar.title}
                                    </h3>
                                    <p className="tb-small">{pillar.text}</p>
                                </div>
                            </Reveal>
                        ))}
                    </div>

                    <Reveal className="tb-pillars-note">
                        <p>
                            A consciência sobre comportamentos de risco e dependências é um tema transversal, trabalhado conforme a necessidade de cada pessoa.
                        </p>
                        <p>
                            <strong>Não existe saúde isolada em um único hábito.</strong> O que comemos, como dormimos, como nos movimentamos, nossas relações,
                            nosso ambiente e a maneira como lidamos com as emoções estão conectados.
                        </p>
                        <p>
                            Por isso, o tratamento nutricional não olha apenas para o prato. Ele considera a pessoa como um todo e trabalha, de maneira
                            individualizada, os pilares que sustentam sua saúde e qualidade de vida.
                        </p>
                    </Reveal>
                </div>
            </section>

            <CtaBanner
                eyebrow="Aplicar o método"
                title="Quer viver esse processo na prática?"
                text="O método ganha vida quando sai do papel. Vamos olhar para a sua realidade e construir, juntas, o próximo passo possível."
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
                <Link className="tb-btn tb-btn--ghost" to="/tratamento-nutricional">
                    Conheça o tratamento nutricional
                </Link>
            </CtaBanner>
        </Layout>
    );
}

export const Head = () => (
    <Seo
        path="/metodo-seja-real-nao-perfeito"
        title="Método Seja Real, Não Perfeito | Thaís Basso"
        description="A metodologia que orienta o tratamento nutricional: quatro fases — avaliar e compreender, nutrir e personalizar, ajustar e aprimorar, manter e conquistar autonomia — e os pilares da saúde."
    />
);
