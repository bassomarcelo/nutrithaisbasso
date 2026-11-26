import { Link } from "gatsby";
import React from "react";
import { PLANS, whatsappLink } from "../../content/site";
import Reveal from "../common/Reveal";
import "./Plans.css";

const ICONS = ["fa-calendar-check", "fa-seedling", "fa-gem"];

export default function Plans() {
    return (
        <section className="tb-plans tb-section tb-section--lavender" id="planos">
            <div className="container-custom">
                <Reveal className="tb-section-heading tb-section-heading--center">
                    <span className="tb-eyebrow">Tratamento nutricional</span>
                    <h2>Seu tratamento começa com uma avaliação</h2>
                    <p>
                        Cada pessoa chega com uma história, necessidades e objetivos diferentes. Por isso, não trabalhamos com planos prontos ou protocolos iguais
                        para todos: a indicação do acompanhamento acontece após a consulta avaliativa.
                    </p>
                </Reveal>

                <div className="tb-plans-grid">
                    {PLANS.map((plan, index) => (
                        <Reveal
                            className={`tb-plan-card tb-plan-card--${plan.tone}${plan.featured ? " tb-plan-card--featured" : ""}`}
                            key={plan.name}
                            delay={index * 100}
                            threshold={0}
                        >
                            <div className="tb-plan-head">
                                <span className={`tb-icon-bubble tb-plan-icon tb-plan-icon--${plan.tone}`}>
                                    <i className={`fas ${ICONS[index]}`} aria-hidden="true" />
                                </span>
                                <span className={`tb-tag tb-tag--${plan.tone}`}>{plan.label}</span>
                            </div>

                            <h3>{plan.name}</h3>
                            <span className="tb-plan-meta">{plan.meta}</span>

                            {plan.description && <p className="tb-plan-description">{plan.description}</p>}

                            {plan.includes && (
                                <ul className="tb-plan-includes">
                                    {plan.includes.map(item => (
                                        <li key={item}>
                                            <i className="fas fa-check" aria-hidden="true" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            )}

                            {plan.forWho && (
                                <div className="tb-plan-block">
                                    <span className="tb-plan-block-title">Indicado para quem:</span>
                                    <ul>
                                        {plan.forWho.map(item => (
                                            <li key={item}>
                                                <i className="fas fa-check" aria-hidden="true" />
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {plan.allows && (
                                <div className="tb-plan-block">
                                    <span className="tb-plan-block-title">Permite:</span>
                                    <ul>
                                        {plan.allows.map(item => (
                                            <li key={item}>
                                                <i className="fas fa-check" aria-hidden="true" />
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            <div className="tb-plan-foot">
                                {plan.price && (
                                    <div className="tb-plan-price">
                                        <span>Investimento</span>
                                        <strong>{plan.price}</strong>
                                        <em>{plan.note}</em>
                                        {plan.discount && <span className="tb-plan-discount">{plan.discount}</span>}
                                    </div>
                                )}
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
                        <strong>Qual acompanhamento é ideal para você?</strong> A indicação acontece após a consulta avaliativa, considerando suas necessidades,
                        objetivos, disponibilidade e complexidade do tratamento. O primeiro passo é agendar sua avaliação pelo WhatsApp.
                    </p>
                    <Link className="tb-btn tb-btn--ghost" to="/tratamento-nutricional">
                        Conheça o tratamento nutricional
                        <i className="fas fa-arrow-right" aria-hidden="true" />
                    </Link>
                </Reveal>
            </div>
        </section>
    );
}