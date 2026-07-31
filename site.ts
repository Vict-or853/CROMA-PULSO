"use client";
/* eslint-disable @next/next/no-img-element -- SVG de marca servido directamente para conservar nitidez y edición. */

import {
  FormEvent,
  KeyboardEvent,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import Link from "next/link";
import { buildWhatsappUrl, siteConfig } from "../config/site";
import TurnstileWidget from "./TurnstileWidget";

type Project = (typeof siteConfig.projects)[number];
type ContactState = "idle" | "sending" | "success" | "error" | "unavailable";
type CopyState = "idle" | "copied" | "error" | "invalid";

const money = new Intl.NumberFormat("es-MX", {
  style: "currency",
  currency: siteConfig.currency,
  maximumFractionDigits: 0,
});

async function copyText(text: string): Promise<void> {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch {
      // Continúa con el respaldo compatible con navegadores antiguos.
    }
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  const copied = document.execCommand("copy");
  textarea.remove();
  if (!copied) throw new Error("Clipboard unavailable");
}

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 18 18">
      <path d="M3 9h11M10 4l5 5-5 5" />
    </svg>
  );
}

function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className={`brand-logo ${light ? "brand-logo--light" : ""}`}>
      <img
        src={light ? "/assets/brand/logo-horizontal-light.svg" : "/assets/brand/logo-horizontal-dark.svg"}
        width="188"
        height="42"
        alt="Croma Pulso, estudio creativo digital"
      />
    </span>
  );
}

function SectionIntro({
  eyebrow,
  title,
  copy,
  light = false,
}: {
  eyebrow: string;
  title: string;
  copy?: string;
  light?: boolean;
}) {
  return (
    <header className={`section-intro reveal ${light ? "section-intro--light" : ""}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {copy ? <p className="section-copy">{copy}</p> : null}
    </header>
  );
}

function ProjectVisual({ project, large = false }: { project: Project; large?: boolean }) {
  if (project.id === "bruma") {
    return (
      <div className={`project-art art-bruma ${large ? "project-art--large" : ""}`} role="img" aria-label="Sistema de empaque y menú conceptual para Bruma Café">
        <div className="bruma-steam" />
        <div className="bruma-pack">
          <span>BRUMA</span>
          <i>Café de pausa larga</i>
        </div>
        <div className="bruma-menu">
          <b>MENÚ / 08—20</b>
          <span>Espresso</span><em>$42</em>
          <span>Nube fría</span><em>$68</em>
          <span>Pan de casa</span><em>$55</em>
        </div>
        <div className="bruma-post">PAUSA<br />ANTES<br />DEL RUIDO</div>
      </div>
    );
  }
  if (project.id === "norte") {
    return (
      <div className={`project-art art-norte ${large ? "project-art--large" : ""}`} role="img" aria-label="Sitio web y vista móvil conceptual de Norte Interior">
        <div className="norte-browser">
          <div className="browser-bar"><i /><i /><i /></div>
          <div className="norte-room"><span>NORTE<br />INTERIOR</span></div>
          <div className="norte-caption"><b>Casa Loma</b><small>Arquitectura interior · 2026</small></div>
        </div>
        <div className="norte-phone">
          <span>NI</span>
          <div />
          <b>Espacios que<br />respiran contigo.</b>
        </div>
        <div className="norte-card">NORTE / INTERIOR <small>ESTUDIO 03</small></div>
      </div>
    );
  }
  if (project.id === "lumbre") {
    return (
      <div className={`project-art art-lumbre ${large ? "project-art--large" : ""}`} role="img" aria-label="Menú móvil y código QR conceptual para Lumbre Cocina">
        <div className="lumbre-sun" />
        <div className="lumbre-phone">
          <b>LUMBRE</b><small>COCINA DE BARRIO</small>
          <div className="food-illustration"><i /><i /><i /></div>
          <span>Tostada de maíz</span><em>$75</em>
          <span>Fuego lento</span><em>$110</em>
        </div>
        <div className="lumbre-qr" aria-hidden="true">
          {Array.from({ length: 36 }).map((_, index) => <i key={index} />)}
          <span>ESCANEA / ELIGE / PIDE</span>
        </div>
      </div>
    );
  }
  if (project.id === "prisma") {
    return (
      <div className={`project-art art-prisma ${large ? "project-art--large" : ""}`} role="img" aria-label="Cuadrícula de contenido y calendario conceptual de Prisma Social">
        <div className="prisma-grid">
          <b>CAMBIAR<br />EL ÁNGULO</b><span>04</span><i>PRISMA</i>
          <em>IDEA → SISTEMA</em><strong>COLOR<br />CON<br />PROPÓSITO</strong><small>JUN / 26</small>
        </div>
        <div className="prisma-story"><span>HOY</span><b>Una idea.<br />Tres formatos.</b><i>Desliza — 04</i></div>
        <div className="prisma-calendar"><b>JUNIO</b>{["L", "M", "M", "J", "V", "S", "D", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14"].map((d, i) => <span key={`${d}-${i}`}>{d}</span>)}</div>
      </div>
    );
  }
  return (
    <div className={`project-art art-carta ${large ? "project-art--large" : ""}`} role="img" aria-label="Portada y reproductor visual conceptual para Carta Sonora">
      <div className="carta-cover"><small>CROMA PULSO / ORIGINAL</small><b>CARTA<br />SONORA</b><span>Para recordar<br />el día completo.</span></div>
      <div className="carta-player">
        <span className="play-mark">▶</span>
        <div><b>Carta Sonora — Demo visual</b><small>01:48 · pieza original</small></div>
        <div className="mini-wave">{Array.from({ length: 24 }).map((_, i) => <i key={i} />)}</div>
      </div>
      <div className="carta-orbit"><i /><i /></div>
    </div>
  );
}

function VisualPlayer() {
  const [active, setActive] = useState(false);
  return (
    <div className={`visual-player ${active ? "is-playing" : ""}`}>
      <button
        type="button"
        className="player-button"
        onClick={() => setActive((value) => !value)}
        aria-pressed={active}
        aria-label={active ? "Pausar animación de la demostración visual" : "Activar animación de la demostración visual"}
      >
        {active ? "Ⅱ" : "▶"}
      </button>
      <div className="player-meta">
        <b>Carta Sonora / fragmento 01</b>
        <span>Demostración visual · no reproduce audio</span>
      </div>
      <div className="wave" aria-hidden="true">
        {Array.from({ length: 34 }).map((_, i) => <i key={i} />)}
      </div>
      <time>00:{active ? "18" : "00"}</time>
    </div>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const background = document.querySelectorAll<HTMLElement>(
      ".site-header, #contenido, .site-footer, .floating-whatsapp",
    );
    closeRef.current?.focus();
    document.body.classList.add("modal-open");
    background.forEach((element) => element.setAttribute("inert", ""));
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.classList.remove("modal-open");
      background.forEach((element) => element.removeAttribute("inert"));
      window.removeEventListener("keydown", onKey);
      previous?.focus();
    };
  }, [onClose]);

  const trapFocus = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Tab") return;
    const elements = event.currentTarget.querySelectorAll<HTMLElement>(
      "button, a[href], [tabindex]:not([tabindex='-1'])",
    );
    if (!elements.length) return;
    const first = elements[0];
    const last = elements[elements.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return (
    <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <div
        className="project-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby={`project-title-${project.id}`}
        onKeyDown={trapFocus}
      >
        <button ref={closeRef} className="modal-close" type="button" onClick={onClose} aria-label="Cerrar proyecto">×</button>
        <div className="modal-visual"><ProjectVisual project={project} large /></div>
        <div className="modal-copy">
          <div className="project-kicker"><span>Proyecto conceptual</span><em>{project.index}</em></div>
          <h2 id={`project-title-${project.id}`}>{project.name}</h2>
          <p className="modal-category">{project.category}</p>
          <dl>
            <div><dt>El reto</dt><dd>{project.problem}</dd></div>
            <div><dt>La respuesta</dt><dd>{project.solution}</dd></div>
            <div><dt>Resultado esperado</dt><dd>{project.result}</dd></div>
          </dl>
          <div className="deliverables">
            {project.deliverables.map((item) => <span key={item}>{item}</span>)}
          </div>
          <a className="text-link" href="#cotizador" onClick={onClose}>Quiero algo con esta claridad <ArrowIcon /></a>
        </div>
      </div>
    </div>
  );
}

function QuoteBuilder() {
  const [serviceId, setServiceId] = useState("marca");
  const [subservices, setSubservices] = useState<string[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [urgency, setUrgency] = useState("normal");
  const [business, setBusiness] = useState("");
  const [budget, setBudget] = useState("");
  const [date, setDate] = useState("");
  const [usage, setUsage] = useState("comercial");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [description, setDescription] = useState("");
  const [attempted, setAttempted] = useState(false);
  const [copyState, setCopyState] = useState<CopyState>("idle");
  const current = siteConfig.services.find((service) => service.id === serviceId) ?? siteConfig.services[0];

  const estimate = useMemo(() => {
    const rules = current.estimator;
    const extraItems = Math.max(0, subservices.length - 1) * rules.selectedItem;
    const extraQuantity = Math.max(0, quantity - rules.includedQuantity) * rules.extraUnit;
    const urgencyByService = {
      marca: { flexible: 0.95, normal: 1, urgente: 1.24 },
      web: { flexible: 0.94, normal: 1, urgente: 1.35 },
      contenido: { flexible: 0.92, normal: 1, urgente: 1.2 },
      audio: { flexible: 0.96, normal: 1, urgente: 1.3 },
    } as const;
    const urgencyFactor = urgencyByService[current.id][urgency as keyof (typeof urgencyByService)[typeof current.id]];
    const licenseFactor = usage === "comercial" ? rules.commercialFactor : 1;
    const base = Math.round((rules.base + extraItems + extraQuantity) * urgencyFactor * licenseFactor);
    return {
      min: Math.max(0, Math.round((base * rules.minimumFactor) / 50) * 50),
      max: Math.max(0, Math.round((base * rules.maximumFactor) / 50) * 50),
    };
  }, [current, quantity, subservices.length, urgency, usage]);

  const normalizedPhone = phone.replace(/\D/g, "");
  const validEmail = !email.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const isValid = name.trim().length >= 2
    && normalizedPhone.length >= 8
    && normalizedPhone.length <= 15
    && validEmail
    && description.trim().length >= 10;

  const summary = [
    "Solicitud para Croma Pulso",
    `Servicio: ${current.title}`,
    `Subservicios: ${subservices.length ? subservices.join(", ") : "Por definir"}`,
    `Cantidad de piezas: ${quantity}`,
    `Urgencia: ${urgency}`,
    `Tipo de negocio: ${business || "Por definir"}`,
    `Presupuesto disponible: ${budget || "Por definir"}`,
    `Fecha deseada: ${date || "Por definir"}`,
    `Tipo de uso: ${usage}`,
    `Rango orientativo: ${money.format(estimate.min)} – ${money.format(estimate.max)} MXN`,
    `Nombre: ${name || "Por definir"}`,
    `Teléfono: ${phone || "Por definir"}`,
    `Correo: ${email || "Por definir"}`,
    `Descripción: ${description || "Por definir"}`,
    "",
    "Este rango es orientativo. El precio final se confirma después de revisar el alcance.",
  ].join("\n");

  const validate = () => {
    setAttempted(true);
    if (!isValid) setCopyState("invalid");
    return isValid;
  };

  const copySummary = async () => {
    if (!validate()) return;
    try {
      await copyText(summary);
      setCopyState("copied");
      window.setTimeout(
        () => setCopyState((currentState) => currentState === "copied" ? "idle" : currentState),
        2200,
      );
    } catch {
      setCopyState("error");
    }
  };

  const whatsappUrl = buildWhatsappUrl(summary);
  const downloadUrl = `data:text/plain;charset=utf-8,${encodeURIComponent(summary)}`;

  return (
    <section className="quote-section" id="cotizador">
      <div className="section-shell">
        <SectionIntro
          eyebrow="Cotizador orientativo"
          title="Ordenemos tu proyecto antes de ponerle precio."
          copy="Selecciona lo que necesitas. Tus datos permanecen en tu dispositivo hasta que decidas copiar, descargar o enviar el resumen."
          light
        />
        <div className="quote-layout reveal">
          <form className="quote-form" onSubmit={(event) => event.preventDefault()} noValidate>
            <fieldset>
              <legend><span>01</span> ¿Qué necesitas?</legend>
              <div className="service-selector">
                {siteConfig.services.map((service) => (
                  <label key={service.id}>
                    <input
                      type="radio"
                      name="quote-service"
                      value={service.id}
                      checked={serviceId === service.id}
                      onChange={() => {
                        setServiceId(service.id);
                        setSubservices([]);
                        setQuantity(1);
                      }}
                    />
                    <span>{service.title}</span>
                  </label>
                ))}
              </div>
              <p className="field-label">Selecciona los entregables más importantes</p>
              <div className="check-grid">
                {current.items.slice(0, 8).map((item) => (
                  <label key={item}>
                    <input
                      type="checkbox"
                      checked={subservices.includes(item)}
                      onChange={() =>
                        setSubservices((list) =>
                          list.includes(item) ? list.filter((value) => value !== item) : [...list, item],
                        )
                      }
                    />
                    <span>{item}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend><span>02</span> Alcance y contexto</legend>
              <div className="form-grid form-grid--three">
                <label>Cantidad de piezas
                  <input
                    type="number"
                    min="1"
                    max="60"
                    value={quantity}
                    onChange={(event) => {
                      const nextQuantity = Number(event.target.value);
                      setQuantity(Number.isFinite(nextQuantity) ? Math.min(60, Math.max(1, nextQuantity)) : 1);
                    }}
                  />
                </label>
                <label>Urgencia
                  <select value={urgency} onChange={(event) => setUrgency(event.target.value)}>
                    <option value="flexible">Fecha flexible</option>
                    <option value="normal">Tiempo regular</option>
                    <option value="urgente">Prioridad urgente</option>
                  </select>
                </label>
                <label>Tipo de negocio
                  <input value={business} onChange={(event) => setBusiness(event.target.value)} placeholder="Ej. cafetería" />
                </label>
                <label>Presupuesto aproximado
                  <select value={budget} onChange={(event) => setBudget(event.target.value)}>
                    <option value="">Por definir</option>
                    <option>$700–$1,500 MXN</option>
                    <option>$1,500–$3,000 MXN</option>
                    <option>$3,000–$6,000 MXN</option>
                    <option>Más de $6,000 MXN</option>
                  </select>
                </label>
                <label>Fecha deseada
                  <input type="date" value={date} onChange={(event) => setDate(event.target.value)} />
                </label>
                <label>Tipo de uso
                  <select value={usage} onChange={(event) => setUsage(event.target.value)}>
                    <option value="comercial">Comercial</option>
                    <option value="personal">Personal</option>
                  </select>
                </label>
              </div>
            </fieldset>

            <fieldset>
              <legend><span>03</span> Datos para conversar</legend>
              <div className="form-grid">
                <label>Nombre *
                  <input aria-invalid={attempted && name.trim().length < 2} value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" />
                  {attempted && name.trim().length < 2 ? <small className="field-error">Escribe tu nombre.</small> : null}
                </label>
                <label>Teléfono *
                  <input aria-invalid={attempted && (normalizedPhone.length < 8 || normalizedPhone.length > 15)} value={phone} onChange={(event) => setPhone(event.target.value)} autoComplete="tel" inputMode="tel" />
                  {attempted && (normalizedPhone.length < 8 || normalizedPhone.length > 15) ? <small className="field-error">Escribe un teléfono válido.</small> : null}
                </label>
                <label className="form-span">Correo
                  <input aria-invalid={attempted && !validEmail} type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" />
                  {attempted && !validEmail ? <small className="field-error">Escribe un correo válido o deja el campo vacío.</small> : null}
                </label>
                <label className="form-span">Descripción del proyecto *
                  <textarea aria-invalid={attempted && description.trim().length < 10} value={description} onChange={(event) => setDescription(event.target.value)} rows={5} placeholder="Cuéntanos qué estás preparando, qué ya tienes y qué debe lograr." />
                  {attempted && description.trim().length < 10 ? <small className="field-error">Cuéntanos un poco más (mínimo 10 caracteres).</small> : null}
                </label>
              </div>
            </fieldset>
          </form>

          <aside className="quote-summary" aria-live="polite">
            <p className="eyebrow">Resumen en tiempo real</p>
            <h3>{current.title}</h3>
            <div className="estimate">
              <span>Rango orientativo</span>
              <strong>{money.format(estimate.min)} <i>—</i> {money.format(estimate.max)}</strong>
              <small>MXN · sujeto a revisión del alcance</small>
            </div>
            <dl>
              <div><dt>Entregables</dt><dd>{subservices.length || "Por definir"}</dd></div>
              <div><dt>Piezas</dt><dd>{quantity}</dd></div>
              <div><dt>Prioridad</dt><dd>{urgency}</dd></div>
              <div><dt>Uso</dt><dd>{usage}</dd></div>
            </dl>
            <div className="summary-feedback" aria-live="polite">
              {copyState === "invalid" || (attempted && !isValid) ? <p className="summary-alert">Completa los campos obligatorios</p> : null}
              {copyState === "copied" ? <p className="summary-alert is-success">Resumen copiado</p> : null}
              {copyState === "error" ? <p className="summary-alert">No se pudo copiar</p> : null}
            </div>
            <div className="summary-actions">
              <button type="button" onClick={copySummary}>Copiar resumen</button>
              <a
                href={isValid ? downloadUrl : "#cotizador"}
                download="resumen-cotizacion-croma-pulso.txt"
                onClick={(event) => {
                  if (!validate()) event.preventDefault();
                }}
              >
                Descargar .txt
              </a>
              <button type="button" onClick={() => validate() && window.print()}>Imprimir</button>
            </div>
            {whatsappUrl ? (
              <a
                className={`button button--coral button--full ${!isValid ? "is-disabled" : ""}`}
                href={isValid ? whatsappUrl : "#cotizador"}
                target={isValid ? "_blank" : undefined}
                rel="noreferrer"
                aria-disabled={!isValid}
                onClick={(event) => {
                  if (!validate()) event.preventDefault();
                }}
              >
                Enviar por WhatsApp <ArrowIcon />
              </a>
            ) : null}
            <p className="privacy-note">No se envía información automáticamente ni se guarda en un servidor.</p>
          </aside>
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const [status, setStatus] = useState<ContactState>("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileReset, setTurnstileReset] = useState(0);
  const [fallbackCopy, setFallbackCopy] = useState<CopyState>("idle");
  const onTurnstileToken = useCallback((token: string) => setTurnstileToken(token), []);

  const simpleWhatsapp = buildWhatsappUrl("Hola, Croma Pulso. Quiero platicar sobre un proyecto.");

  const contactSummary = (data: FormData) => [
    "Solicitud para Croma Pulso",
    `Nombre: ${String(data.get("name") || "")}`,
    `Negocio: ${String(data.get("business") || "")}`,
    `Correo: ${String(data.get("email") || "")}`,
    `WhatsApp: ${String(data.get("phone") || "")}`,
    `Servicio: ${String(data.get("service") || "")}`,
    `Presupuesto: ${String(data.get("budget") || "")}`,
    "",
    String(data.get("message") || ""),
  ].join("\n");

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;

    const form = event.currentTarget;
    if (!form.reportValidity()) {
      setStatus("error");
      setStatusMessage("Revisa los campos obligatorios antes de enviar.");
      return;
    }
    if (!consent) {
      setStatus("error");
      setStatusMessage("Debes aceptar el aviso de privacidad para continuar.");
      return;
    }
    if (!turnstileToken) {
      setStatus("error");
      setStatusMessage("Completa la verificación de seguridad antes de enviar.");
      return;
    }

    const data = new FormData(form);
    setStatus("sending");
    setStatusMessage("Enviando tu solicitud de forma segura…");
    setFallbackCopy("idle");

    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 12_000);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: data.get("name"),
          business: data.get("business"),
          email: data.get("email"),
          phone: data.get("phone"),
          service: data.get("service"),
          budget: data.get("budget"),
          message: data.get("message"),
          website: data.get("website"),
          consent,
          turnstileToken,
          source: window.location.href,
        }),
        signal: controller.signal,
      });
      const payload = await response.json().catch(() => null) as { message?: string } | null;

      if (!response.ok) {
        setStatus(response.status === 503 ? "unavailable" : "error");
        setStatusMessage(
          response.status === 503
            ? "El formulario no está disponible temporalmente. Tu mensaje sigue en este dispositivo."
            : (payload?.message || "No pudimos enviar tu solicitud. Revisa los datos e inténtalo de nuevo."),
        );
        setTurnstileReset((value) => value + 1);
        return;
      }

      form.reset();
      setConsent(false);
      setTurnstileToken("");
      setTurnstileReset((value) => value + 1);
      setStatus("success");
      setStatusMessage(payload?.message || "Recibimos tu solicitud.");
    } catch {
      setStatus("unavailable");
      setStatusMessage("No pudimos conectar con el formulario. Tu mensaje no se perdió y puedes copiarlo.");
      setTurnstileReset((value) => value + 1);
    } finally {
      window.clearTimeout(timeout);
    }
  };

  const copyFallback = async (form: HTMLFormElement) => {
    try {
      await copyText(contactSummary(new FormData(form)));
      setFallbackCopy("copied");
    } catch {
      setFallbackCopy("error");
    }
  };

  return (
    <section className="contact-section" id="contacto">
      <div className="contact-marquee" aria-hidden="true">HABLEMOS · PONGAMOS LA IDEA EN ORDEN · HABLEMOS ·</div>
      <div className="section-shell contact-layout">
        <div className="contact-copy reveal">
          <p className="eyebrow">Contacto</p>
          <h2>Hablemos de tu próxima idea.</h2>
          <p>
            No necesitas llegar con todo resuelto. Cuéntanos dónde estás, qué necesitas
            mover y qué fecha tienes en mente.
          </p>
          <div className="contact-direct">
            <span>{siteConfig.contact.schedule}</span>
            {siteConfig.contact.hasEmail ? <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a> : null}
            {simpleWhatsapp ? <a href={simpleWhatsapp} target="_blank" rel="noreferrer">{siteConfig.contact.phoneLabel}</a> : null}
            {process.env.NODE_ENV === "development" && !siteConfig.contact.hasEmail && !simpleWhatsapp ? (
              <small>Configura un correo o WhatsApp válido para mostrar contacto directo.</small>
            ) : null}
          </div>
        </div>
        <form className="contact-form reveal" onSubmit={submit} noValidate>
          <label className="honeypot" aria-hidden="true">
            Sitio web
            <input name="website" tabIndex={-1} autoComplete="off" />
          </label>
          <div className="form-grid">
            <label>Nombre *
              <input name="name" required minLength={2} maxLength={80} autoComplete="name" />
            </label>
            <label>Negocio
              <input name="business" maxLength={120} autoComplete="organization" />
            </label>
            <label>Correo *
              <input name="email" type="email" required maxLength={254} autoComplete="email" />
            </label>
            <label>WhatsApp *
              <input name="phone" required minLength={8} maxLength={30} autoComplete="tel" inputMode="tel" />
            </label>
            <label>Servicio de interés
              <select name="service" defaultValue="">
                <option value="" disabled>Selecciona</option>
                {siteConfig.services.map((service) => <option key={service.id}>{service.title}</option>)}
              </select>
            </label>
            <label>Presupuesto aproximado
              <select name="budget" defaultValue="">
                <option value="">Por definir</option>
                <option>$700–$1,500 MXN</option>
                <option>$1,500–$3,000 MXN</option>
                <option>$3,000–$6,000 MXN</option>
                <option>Más de $6,000 MXN</option>
              </select>
            </label>
            <label className="form-span">Mensaje *
              <textarea name="message" required minLength={20} maxLength={2000} rows={5} placeholder="¿Qué necesitas y para cuándo?" />
            </label>
          </div>
          <label className="consent">
            <input type="checkbox" checked={consent} onChange={(event) => setConsent(event.target.checked)} />
            <span>Acepto el <Link href="/privacidad/">aviso de privacidad</Link> y el uso de estos datos para responder mi solicitud.</span>
          </label>
          <TurnstileWidget
            siteKey={siteConfig.turnstile.siteKey}
            resetNonce={turnstileReset}
            onToken={onTurnstileToken}
          />
          {statusMessage ? (
            <p
              className={`form-status ${status === "error" || status === "unavailable" ? "is-error" : "is-ready"}`}
              role={status === "error" ? "alert" : "status"}
              aria-live={status === "error" ? "assertive" : "polite"}
            >
              {statusMessage}
            </p>
          ) : null}
          <div className="contact-actions">
            <button className="button button--dark" type="submit" disabled={status === "sending" || !siteConfig.turnstile.siteKey}>
              {status === "sending" ? "Enviando…" : "Enviar solicitud"} <ArrowIcon />
            </button>
            {simpleWhatsapp ? (
              <a className="button button--outline-dark" href={simpleWhatsapp} target="_blank" rel="noreferrer">
                Hablar por WhatsApp
              </a>
            ) : null}
          </div>
          {!siteConfig.turnstile.siteKey ? <small className="integration-note">El formulario está temporalmente desactivado mientras se configura la verificación segura.</small> : null}
          {status === "unavailable" ? (
            <div className="contact-fallback">
              <button type="button" onClick={(event) => copyFallback(event.currentTarget.form!)}>
                Copiar mi información
              </button>
              {simpleWhatsapp ? <a href={simpleWhatsapp} target="_blank" rel="noreferrer">Continuar por WhatsApp</a> : null}
              <span aria-live="polite">
                {fallbackCopy === "copied" ? "Información copiada" : null}
                {fallbackCopy === "error" ? "No se pudo copiar" : null}
              </span>
            </div>
          ) : null}
        </form>
      </div>
    </section>
  );
}

export default function SiteClient() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.documentElement.dataset.hydrated = "true";
    return () => {
      delete document.documentElement.dataset.hydrated;
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>(".reveal");
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }),
      { threshold: 0.12 },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    document.body.classList.add("menu-open");
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.classList.remove("menu-open");
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);
  const whatsappHello = buildWhatsappUrl("Hola, Croma Pulso. Quiero cotizar un proyecto.");

  return (
    <>
      <a className="skip-link" href="#contenido">Saltar al contenido</a>
      <header className={`site-header ${scrolled ? "is-compact" : ""}`}>
        <div className="header-inner">
          <a href="#inicio" aria-label="Ir al inicio" onClick={closeMenu}><Logo /></a>
          <nav className="desktop-nav" aria-label="Navegación principal">
            {siteConfig.navigation.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
          </nav>
          <a className="header-cta" href="#cotizador">Cotizar proyecto <ArrowIcon /></a>
          <button
            ref={menuButtonRef}
            className={`menu-toggle ${menuOpen ? "is-open" : ""}`}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setMenuOpen((value) => !value)}
          >
            <span /><span />
          </button>
        </div>
        <nav id="mobile-menu" className={`mobile-nav ${menuOpen ? "is-open" : ""}`} aria-label="Navegación móvil" aria-hidden={!menuOpen}>
          {siteConfig.navigation.map((item) => <a key={item.href} href={item.href} tabIndex={menuOpen ? 0 : -1} onClick={closeMenu}>{item.label}</a>)}
          <a href="#cotizador" tabIndex={menuOpen ? 0 : -1} onClick={closeMenu}>Cotizar proyecto <ArrowIcon /></a>
        </nav>
      </header>

      <main id="contenido">
        <section className="hero" id="inicio">
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="hero-label">Marca · Web · Contenido · Audio original</p>
              <h1>Tu negocio merece una marca que <span>se vea,</span> venda y <em>suene propia.</em></h1>
              <p className="hero-lead">
                Diseñamos identidades, sitios web, materiales comerciales, contenido
                para redes y audio original para emprendimientos que quieren
                presentarse con claridad y confianza.
              </p>
              <div className="hero-actions">
                <a className="button button--blue" href="#cotizador">Cotizar mi proyecto <ArrowIcon /></a>
                <a className="text-link" href="#servicios">Explorar servicios <ArrowIcon /></a>
              </div>
            </div>
            <div className="hero-composition" role="img" aria-label="Composición editorial de identidad, web y sonido">
              <div className="hero-monogram">
                <img src="/assets/brand/monogram-light.svg" alt="" width="194" height="194" />
                <small>IDENTIDAD EN MOVIMIENTO</small>
              </div>
              <div className="hero-type-sample"><span>Aa</span><b>Ritmo /<br />Forma / Voz</b></div>
              <div className="hero-swatches"><i /><i /><i /><i /></div>
              <div className="hero-site-fragment"><small>NORTE INTERIOR</small><b>Espacios con<br />una dirección.</b><i /></div>
              <div className="hero-pulse">
                {Array.from({ length: 42 }).map((_, i) => <i key={i} />)}
              </div>
              <div className="hero-player"><a href="#audio-original" aria-label="Ir a la demostración visual de Carta Sonora">▶</a><span>CARTA SONORA<small>DEMO VISUAL · 00:18</small></span><i /></div>
              <span className="hero-coordinate">19.4326° N / 99.1332° W</span>
            </div>
          </div>
          <div className="hero-footer">
            <span>ESTUDIO CREATIVO DIGITAL / MÉXICO</span>
            <a href="#presentacion">Descubrir el estudio ↓</a>
          </div>
        </section>

        <section className="studio-intro" id="presentacion">
          <div className="section-shell">
            <div className="intro-grid reveal">
              <p className="eyebrow">Una mirada completa</p>
              <h2>Un estudio pequeño con una visión completa.</h2>
              <div className="intro-copy">
                <p>
                  Croma Pulso combina estrategia, diseño y herramientas digitales
                  para ayudar a pequeños negocios, profesionales y emprendimientos
                  a construir una presencia coherente.
                </p>
                <p>
                  Cada proyecto se trabaja de forma cercana, con objetivos claros y
                  soluciones adaptadas a la etapa real del cliente.
                </p>
              </div>
            </div>
            <ol className="principles reveal">
              <li><span>01</span><b>Claridad</b><p>antes que decoración.</p></li>
              <li><span>02</span><b>Identidad</b><p>antes que tendencias.</p></li>
              <li><span>03</span><b>Soluciones útiles</b><p>antes que entregables innecesarios.</p></li>
            </ol>
          </div>
        </section>

        <section className="services-section" id="servicios">
          <div className="section-shell">
            <SectionIntro
              eyebrow="Servicios"
              title="Una identidad no vive en una sola pieza."
              copy="Conectamos lo visual, lo digital y lo sonoro para que cada punto de contacto diga lo mismo con el formato adecuado."
            />
            <div className="services-editorial">
              {siteConfig.services.map((service) => (
                <article className={`service-block service-${service.id} reveal`} key={service.id}>
                  <div className="service-heading">
                    <span>{service.number}</span>
                    <img src={service.icon} width="72" height="72" alt="" />
                    <h3>{service.title}</h3>
                  </div>
                  <p>{service.summary}</p>
                  <ul>{service.items.map((item) => <li key={item}>{item}</li>)}</ul>
                  <a href="#cotizador" className="text-link">Cotizar esta área <ArrowIcon /></a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="audio-section" id="audio-original">
          <div className="section-shell">
            <div className="audio-top">
              <SectionIntro eyebrow="Audio original" title="Tu historia puede sonar a ti, sin parecerse a nadie más." light />
              <div className="audio-statement reveal">
                <p>
                  Creamos canciones originales personalizadas a partir de la historia,
                  emoción y estilo musical que elijas. Podemos trabajar con referencias
                  generales de género, época, instrumentación, energía y tempo, sin
                  copiar melodías protegidas ni imitar voces identificables.
                </p>
                <p className="legal-note">
                  Las referencias musicales sirven como orientación creativa. La letra,
                  melodía, arreglo y producción final deben ser originales.
                </p>
              </div>
            </div>
            <VisualPlayer />
            <div className="audio-detail reveal">
              <div>
                <p className="eyebrow">Direcciones posibles</p>
                <div className="style-cloud">{siteConfig.audioStyles.map((style) => <span key={style}>{style}</span>)}</div>
              </div>
              <div className="song-brief">
                <p className="eyebrow">Para iniciar una canción</p>
                <ol>
                  {[
                    "¿Para quién es la canción?",
                    "¿Qué historia debe contar?",
                    "¿Qué emoción debe transmitir?",
                    "¿Qué género prefieres?",
                    "¿Qué duración necesitas?",
                    "¿Será para uso personal o comercial?",
                  ].map((question, i) => <li key={question}><span>{String(i + 1).padStart(2, "0")}</span>{question}</li>)}
                </ol>
              </div>
            </div>
          </div>
        </section>

        <section className="portfolio-section" id="proyectos">
          <div className="section-shell">
            <SectionIntro
              eyebrow="Proyectos seleccionados"
              title="Cinco maneras de poner una idea en orden."
              copy="Ejercicios conceptuales que muestran el tipo de decisiones, sistemas y entregables que podemos construir."
            />
            <div className="portfolio-grid">
              {siteConfig.projects.map((project, index) => (
                <article className={`project-card project-card--${index + 1} reveal`} key={project.id}>
                  <button type="button" onClick={() => setSelectedProject(project)} aria-label={`Abrir caso conceptual ${project.name}`}>
                    <ProjectVisual project={project} />
                    <div className="project-info">
                      <div className="project-kicker"><span>Proyecto conceptual</span><em>{project.index}</em></div>
                      <h3>{project.name}</h3>
                      <p>{project.category}</p>
                      <span className="project-open">Ver caso <ArrowIcon /></span>
                    </div>
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="pricing-section" id="paquetes">
          <div className="section-shell">
            <SectionIntro
              eyebrow="Paquetes y precios"
              title="Un punto de partida claro."
              copy="Elige una base y ajustamos el alcance. No necesitas comprar más piezas de las que tu proyecto puede usar bien."
            />
            <div className="pricing-list">
              {siteConfig.packages.map((item, index) => (
                <article className={`price-row reveal ${"featured" in item && item.featured ? "is-featured" : ""}`} key={item.name}>
                  <span className="price-index">{String(index + 1).padStart(2, "0")}</span>
                  <div className="price-name"><small>{item.type}</small><h3>{item.name}</h3></div>
                  <div className="price-value"><small>Desde</small><strong>{money.format(item.price)}</strong><span>MXN {item.cadence}</span></div>
                  <ul>{item.includes.map((included) => <li key={included}>{included}</li>)}</ul>
                  <a href="#cotizador" aria-label={`Cotizar ${item.name}`}><ArrowIcon /></a>
                </article>
              ))}
            </div>
            <p className="pricing-note">Los precios son estimados iniciales y pueden variar según el alcance, tiempos y necesidades del proyecto.</p>
          </div>
        </section>

        <QuoteBuilder />

        <section className="process-section" id="proceso">
          <div className="section-shell">
            <SectionIntro
              eyebrow="Proceso"
              title="Cada decisión tiene un momento."
              copy="Un recorrido sencillo para saber qué sigue, qué necesitamos de ti y qué puedes esperar de nosotros."
            />
            <ol className="process-line">
              {siteConfig.process.map((step, index) => (
                <li className="reveal" key={step.title}>
                  <div className="process-marker"><span>{String(index + 1).padStart(2, "0")}</span><i /></div>
                  <div><h3>{step.title}</h3><p>{step.text}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="about-section" id="estudio">
          <div className="section-shell about-layout">
            <div className="about-portrait reveal" role="img" aria-label="Composición abstracta sobre estructura, colaboración y ritmo">
              <div className="portrait-grid" />
              <div className="portrait-profile"><i /><span /></div>
              <div className="portrait-pulse">{Array.from({ length: 22 }).map((_, i) => <i key={i} />)}</div>
              <span className="portrait-label">ESTRUCTURA<br />+ PULSO</span>
            </div>
            <div className="about-copy reveal">
              <p className="eyebrow">Sobre el estudio</p>
              <h2>Creatividad con estructura.</h2>
              <p>
                Croma Pulso es un estudio creativo independiente que trabaja directamente
                con cada cliente y colabora con especialistas cuando un proyecto lo requiere.
                Esto permite mantener una atención cercana, costos claros y soluciones
                adaptadas, sin fingir ser una agencia enorme.
              </p>
              <ul>
                {["Comunicación directa", "Procesos claros", "Alcance por escrito", "Entregables organizados", "Colaboradores según el proyecto", "Sin paquetes innecesarios"].map((item, i) => (
                  <li key={item}><span>{String(i + 1).padStart(2, "0")}</span>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="faq-section" id="preguntas">
          <div className="section-shell faq-layout">
            <div className="faq-heading">
              <p className="eyebrow">Preguntas frecuentes</p>
              <h2>Lo importante, antes de comenzar.</h2>
              <p>Si tu pregunta no está aquí, escríbenos. Preferimos aclarar el alcance antes de cotizar.</p>
              <a className="text-link" href="#contacto">Hacer otra pregunta <ArrowIcon /></a>
            </div>
            <div className="faq-list">
              {siteConfig.faqs.map((faq, index) => (
                <details className="reveal" key={faq.q}>
                  <summary><span>{String(index + 1).padStart(2, "0")}</span>{faq.q}<i /></summary>
                  <p>{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <ContactSection />
      </main>

      <footer className="site-footer">
        <div className="footer-top">
          <div><Logo light /><p>{siteConfig.brand.tagline}</p></div>
          <div><span>Servicios</span>{siteConfig.services.map((service) => <a key={service.id} href={`#${service.id === "audio" ? "audio-original" : "servicios"}`}>{service.title}</a>)}</div>
          <div><span>Navegación</span>{siteConfig.navigation.slice(1).map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}</div>
          <div>
            <span>Contacto</span>
            {siteConfig.contact.hasEmail ? <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a> : null}
            {whatsappHello ? <a href={whatsappHello} target="_blank" rel="noreferrer">WhatsApp</a> : null}
            {siteConfig.contact.hasInstagram ? <a href={siteConfig.contact.instagram} target="_blank" rel="noreferrer">{siteConfig.contact.instagramLabel}</a> : null}
          </div>
        </div>
        <div className="footer-bottom">
          <p>Croma Pulso — Estudio creativo digital.</p>
          <div><Link href="/privacidad/">Aviso de privacidad</Link><Link href="/terminos/">Términos del servicio</Link></div>
          <span>© {new Date().getFullYear()} Croma Pulso</span>
        </div>
      </footer>

      {whatsappHello ? (
        <a className="floating-whatsapp" href={whatsappHello} target="_blank" rel="noreferrer" aria-label="Hablar con Croma Pulso por WhatsApp">
          <span>WA</span><em>Hablemos</em>
        </a>
      ) : null}
      {selectedProject ? <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} /> : null}
    </>
  );
}
