import React from "react";
import Reveal from "./Reveal";
import { PRECISION_ITEMS, whatsappLink } from "../../content/site";

/**
 * Seção "Saúde de Precisão": recursos complementares de investigação.
 * Usada na página inicial e na página de tratamento nutricional.
 */
export default function Precision() {
    return (
        <section className="tb-section tb-section--lavender" id="precisao">
            <div className="container-custom">
                <Reveal className="tb-section-heading">
                    <span className="tb-eyebrow">Um diferencial a mais no seu cuidado</span>
                    <h2>Quer aprofundar ainda mais o cuidado com a sua saúde?</h2>
                    <p>
                        Além do acompanhamento nutricional individualizado, você pode contar com ferramentas complementares de investigação para conhecer melhor
                        características do seu organismo e personalizar ainda mais suas estratégias de cuidado.
                    </p>
                </Reveal>

                <div className="tb-split tb-split--flat">
                    <Reveal className="tb-split-copy tb-text-list">
                        <p>Disponibilizo, conforme indicação e interesse:</p>
                        <ul className="tb-check-list">
                            {PRECISION_ITEMS.map((item) => (
                                <li key={item}>{item}</li>
                            ))}
                        </ul>
                        <p>
                            Cada ferramenta possui uma finalidade específica e sua utilização depende da avaliação individual. A tecnologia e a ciência como
                            aliadas da individualidade.
                        </p>
                    </Reveal>

                    <Reveal className="tb-split-media" delay={120}>
                        <div className="tb-precision-card">
                            <p className="tb-note">
                                Os testes são opcionais, não fazem parte obrigatória dos planos de acompanhamento e não substituem a avaliação clínica.
                            </p>
                            <a
                                className="tb-btn tb-btn--whatsapp"
                                href={whatsappLink("Olá, Thaís! Tenho interesse em conhecer a Saúde de Precisão.")}
                                target="_blank"
                                rel="noreferrer"
                            >
                                <i className="fab fa-whatsapp" aria-hidden="true" />
                                Tenho interesse em conhecer
                            </a>
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}
