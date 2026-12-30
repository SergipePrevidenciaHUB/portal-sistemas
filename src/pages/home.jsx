import { useEffect, useMemo, useRef, useState } from "react";
import { FaFileAlt, FaFileInvoice, FaPhone, FaSearch, FaTimes } from "react-icons/fa";
import "./home.css";
import SystemCard from "../components/SystemCard";
import glpiLogo from "../assets/glpi logo.png";
import sisprevLogo from "../assets/sisprev logo.png";
import edocLogo from "../assets/e-doc logo.png";
import expressoLogo from "../assets/expresso logo.png";
import comprasnetLogo from "../assets/comprasnet logo.png";
import logosei from "../assets/logosei.png";
import brandLogo from "../assets/logo-azul.svg";
import portalLogo from "../assets/portal-logo.svg";
import centralDemandasLogo from "../assets/central-demandas-logo.svg";
import acompanhamentoTransparenciaLogo from "../assets/acompanhamento-transparencia-logo.svg";
import sgiLogo from "../assets/sgi-logo.svg";

const imageIcon = (src) => (
  <img src={src} alt="" className="card-icon-image" />
);

const specificSystems = [
  {
    id: "spec-1",
    name: "Atendimento",
    description: "Acesso ao sistema de atendimento ao segurado.",
    icon: <FaPhone />,
    url: "http://172.23.41.3:5700/",
  },
  {
    id: "spec-3",
    name: "Sistema de Concessão",
    description: "Análise e tramitação de concessão de benefícios.",
    icon: <FaFileAlt />,
    url: "http://172.23.41.4:8080/",
  },
  {
    id: "spec-4",
    name: "Sistema Revisão de Folha",
    description: "Relatórios e processos de revisão de folha.",
    icon: <FaFileInvoice />,
    url: "http://ipesprevi-s004/Reports/browse/Revis%C3%A3o%20de%20Folha",
  },
  {
    id: "spec-5",
    name: "Sistema de Gestão Integrada (SGI)",
    description: "Ambiente integrado de gestão administrativa e previdenciária.",
    icon: imageIcon(sgiLogo),
    url: "http://172.23.41.3:5173/",
  },
  {
    id: "spec-6",
    name: "Central de Demandas",
    description: "Solicitação de novos sistemas, módulos, painéis de BI e integrações.",
    icon: imageIcon(centralDemandasLogo),
    url: "http://172.23.41.3:5174/",
  },
  {
    id: "spec-7",
    name: "Acompanhamento Transparência (PETP)",
    description: "Controle mensal de envio e publicação de documentos no Portal da Transparência (GERPLANEA).",
    icon: imageIcon(acompanhamentoTransparenciaLogo),
    url: "http://172.23.41.3:5175/",
  },
];

const generalSystems = [
  {
    id: "gen-1",
    name: "GLPI",
    description: "Suporte técnico e abertura de chamados de TI.",
    icon: imageIcon(glpiLogo),
    url: "http://172.23.41.3/glpi/front/login.php",
  },
  {
    id: "gen-2",
    name: "SISPREV",
    description: "Sistema estadual de gestão previdenciária.",
    icon: imageIcon(sisprevLogo),
    url: "https://sisprev.sergipeprevidencia.se.gov.br/Login/Login.aspx",
  },
  {
    id: "gen-3",
    name: "E-DOC",
    description: "Gestão de documentos e processos digitais.",
    icon: imageIcon(edocLogo),
    url: "https://edoc.se.gov.br/docflow/xhtml/docflow/geral/login.jsf",
  },
  {
    id: "gen-4",
    name: "Expresso",
    description: "Comunicação e correio eletrônico institucional.",
    icon: imageIcon(expressoLogo),
    url: "https://expresso.se.gov.br/login.php",
  },
  {
    id: "gen-5",
    name: "ComprasNet",
    description: "Compras, licitações e contratações públicas.",
    icon: imageIcon(comprasnetLogo),
    url: "https://www.comprasnet.se.gov.br/",
  },
  {
    id: "gen-6",
    name: "Sergipe Previdência",
    description: "Portal institucional oficial do SergipePrevidência.",
    icon: imageIcon(brandLogo),
    url: "https://sergipeprevidencia.se.gov.br/",
  },
  {
    id: "gen-7",
    name: "SEI!",
    description: "Sistema Eletrônico de Informações do Estado.",
    icon: imageIcon(logosei),
    url: "https://sei.se.gov.br/sip/login.php?sigla_orgao_sistema=SE&sigla_sistema=SEI&infra_url=L3NlaS8=",
  },
];

function filterSystems(systems, query) {
  const term = query.trim().toLocaleLowerCase("pt-BR");
  if (!term) return systems;
  return systems.filter(({ name, description }) =>
    `${name} ${description}`.toLocaleLowerCase("pt-BR").includes(term),
  );
}

function SystemsSection({ title, tone = "blue", systems }) {
  if (!systems.length) return null;
  return (
    <section className={`portal-section portal-section--${tone}`} aria-label={title}>
      <div className="section-header">
        <div className="section-title-group">
          <span className="section-dot" aria-hidden="true" />
          <h2>{title}</h2>
        </div>
        <span className="section-count">
          {systems.length} {systems.length === 1 ? "aplicação" : "aplicações"}
        </span>
      </div>
      <div className="systems-grid">
        {systems.map((system) => (
          <SystemCard
            key={system.id}
            title={system.name}
            icon={system.icon}
            url={system.url}
          />
        ))}
      </div>
    </section>
  );
}

export default function Home() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const searchInputRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (event) => {
      const target = event.target;
      const isTyping =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target?.isContentEditable;

      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchInputRef.current?.focus();
      } else if (!isTyping && event.key === "/") {
        event.preventDefault();
        searchInputRef.current?.focus();
      } else if (event.key === "Escape" && document.activeElement === searchInputRef.current) {
        if (query) {
          setQuery("");
        } else {
          searchInputRef.current?.blur();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [query]);

  const specificResults = useMemo(() => filterSystems(specificSystems, query), [query]);
  const generalResults = useMemo(() => filterSystems(generalSystems, query), [query]);

  const showSpecific = filter === "all" || filter === "specific";
  const showGeneral = filter === "all" || filter === "general";
  const visibleCount =
    (showSpecific ? specificResults.length : 0) +
    (showGeneral ? generalResults.length : 0);

  return (
    <div className="portal-page">
      <a className="skip-link" href="#conteudo-principal">
        Ir para as aplicações
      </a>

      <div className="brand-strip" aria-hidden="true" />

      <header className="portal-header-band">
        <div className="portal-header-inner">
          <div className="portal-heading">
            <div className="portal-mark-badge">
              <img
                src={portalLogo}
                alt=""
                className="portal-mark"
                width="34"
                height="34"
              />
            </div>
            <div>
              <span className="portal-eyebrow">SergipePrevidência</span>
              <h1>Portal de Aplicações</h1>
            </div>
          </div>

          <div className="portal-controls">
            <label className="portal-search">
              <FaSearch className="portal-search-icon" aria-hidden="true" />
              <span className="sr-only">Pesquisar aplicações</span>
              <input
                ref={searchInputRef}
                type="search"
                placeholder="Pesquisar aplicação..."
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
              {query && (
                <button
                  type="button"
                  className="portal-search-clear"
                  onClick={() => {
                    setQuery("");
                    searchInputRef.current?.focus();
                  }}
                  aria-label="Limpar busca"
                >
                  <FaTimes aria-hidden="true" />
                </button>
              )}
            </label>

            <nav className="portal-filters" aria-label="Filtrar aplicações">
              <button
                type="button"
                className={`filter-pill ${filter === "all" ? "is-active" : ""}`}
                onClick={() => setFilter("all")}
                aria-pressed={filter === "all"}
              >
                Todas ({specificSystems.length + generalSystems.length})
              </button>
              <button
                type="button"
                className={`filter-pill ${filter === "specific" ? "is-active" : ""}`}
                onClick={() => setFilter("specific")}
                aria-pressed={filter === "specific"}
              >
                Específicas ({specificSystems.length})
              </button>
              <button
                type="button"
                className={`filter-pill ${filter === "general" ? "is-active" : ""}`}
                onClick={() => setFilter("general")}
                aria-pressed={filter === "general"}
              >
                Gerais ({generalSystems.length})
              </button>
            </nav>
          </div>
        </div>
      </header>

      <div className="portal-wrap">
        <main id="conteudo-principal" className="portal-main">
          {visibleCount > 0 ? (
            <div className="sections-stack">
              {showSpecific && (
                <SystemsSection
                  title="Aplicações Específicas"
                  tone="blue"
                  systems={specificResults}
                />
              )}
              {showGeneral && (
                <SystemsSection
                  title="Aplicações Gerais"
                  tone="green"
                  systems={generalResults}
                />
              )}
            </div>
          ) : (
            <div className="empty-state">
              <FaSearch className="empty-state-icon" aria-hidden="true" />
              <h2>Nenhuma aplicação encontrada</h2>
              <p>
                Não encontramos resultados para &ldquo;{query.trim()}&rdquo;. Tente outro nome ou sigla.
              </p>
              <button
                type="button"
                className="empty-state-action"
                onClick={() => setQuery("")}
              >
                Limpar busca
              </button>
            </div>
          )}
        </main>

        <footer className="portal-footer">
          <img
            src={brandLogo}
            alt="SergipePrevidência"
            className="portal-footer-logo"
          />
          <span className="portal-footer-note">
            Portal Interno de Aplicações · SergipePrevidência
          </span>
        </footer>
      </div>
    </div>
  );
}
