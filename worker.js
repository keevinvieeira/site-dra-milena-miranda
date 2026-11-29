const REDIRECTS = {
  "/index.html": "/",
  "/home": "/",
  "/home.html": "/",
  "/inicio": "/",
  "/inicio.html": "/",

  "/politica-privacidade.html": "/politica-de-privacidade-lgpd",
  "/politica-privacidade": "/politica-de-privacidade-lgpd",
  "/politica-de-privacidade.html": "/politica-de-privacidade-lgpd",
  "/politica-de-privacidade": "/politica-de-privacidade-lgpd",
  "/privacidade.html": "/politica-de-privacidade-lgpd",
  "/privacidade": "/politica-de-privacidade-lgpd",
  "/termos.html": "/politica-de-privacidade-lgpd",
  "/termos": "/politica-de-privacidade-lgpd",
  "/termos-de-uso.html": "/politica-de-privacidade-lgpd",
  "/termos-de-uso": "/politica-de-privacidade-lgpd",
  "/politica-de-privacidade-lgpd.html": "/politica-de-privacidade-lgpd",

  "/contato_whatsapp.html": "/agendar-consulta-odontologica-whatsapp-curitiba",
  "/contato_whatsapp": "/agendar-consulta-odontologica-whatsapp-curitiba",
  "/contato-whatsapp.html": "/agendar-consulta-odontologica-whatsapp-curitiba",
  "/contato-whatsapp": "/agendar-consulta-odontologica-whatsapp-curitiba",
  "/whatsapp.html": "/agendar-consulta-odontologica-whatsapp-curitiba",
  "/whatsapp": "/agendar-consulta-odontologica-whatsapp-curitiba",
  "/agendar.html": "/agendar-consulta-odontologica-whatsapp-curitiba",
  "/agendar": "/agendar-consulta-odontologica-whatsapp-curitiba",
  "/agendar-consulta-odontologica-whatsapp-curitiba.html": "/agendar-consulta-odontologica-whatsapp-curitiba",

  "/estetica-e-reabilitacao": "/coroa-dentaria-e-reabilitacao-oral-curitiba",
  "/estetica-e-reabilitacao.html": "/coroa-dentaria-e-reabilitacao-oral-curitiba",
  "/reabilitacao-oral": "/coroa-dentaria-e-reabilitacao-oral-curitiba",
  "/reabilitacao-oral.html": "/coroa-dentaria-e-reabilitacao-oral-curitiba",
  "/coroa-dentaria": "/coroa-dentaria-e-reabilitacao-oral-curitiba",
  "/coroa-dentaria.html": "/coroa-dentaria-e-reabilitacao-oral-curitiba",
  "/estetica-dental": "/coroa-dentaria-e-reabilitacao-oral-curitiba",
  "/estetica-dental.html": "/coroa-dentaria-e-reabilitacao-oral-curitiba",
  "/coroa-dentaria-e-reabilitacao-oral-curitiba.html": "/coroa-dentaria-e-reabilitacao-oral-curitiba",

  "/oclusao-e-funcao": "/oclusao-e-funcao-oral-curitiba",
  "/oclusao-e-funcao.html": "/oclusao-e-funcao-oral-curitiba",
  "/oclusao": "/oclusao-e-funcao-oral-curitiba",
  "/oclusao.html": "/oclusao-e-funcao-oral-curitiba",
  "/funcao-oral": "/oclusao-e-funcao-oral-curitiba",
  "/funcao-oral.html": "/oclusao-e-funcao-oral-curitiba",
  "/oclusao-e-funcao-oral-curitiba.html": "/oclusao-e-funcao-oral-curitiba",

  "/harmonizacao-facial": "/harmonizacao-facial-odontologica-curitiba",
  "/harmonizacao-facial.html": "/harmonizacao-facial-odontologica-curitiba",
  "/harmonizacao": "/harmonizacao-facial-odontologica-curitiba",
  "/harmonizacao.html": "/harmonizacao-facial-odontologica-curitiba",
  "/harmonizacao-facial-odontologica-curitiba.html": "/harmonizacao-facial-odontologica-curitiba",

  "/saude-integrativa": "/saude-bucal-integrativa-e-prevencao-curitiba",
  "/saude-integrativa.html": "/saude-bucal-integrativa-e-prevencao-curitiba",
  "/prevencao-odontologica": "/saude-bucal-integrativa-e-prevencao-curitiba",
  "/prevencao-odontologica.html": "/saude-bucal-integrativa-e-prevencao-curitiba",
  "/tratamentos": "/saude-bucal-integrativa-e-prevencao-curitiba",
  "/tratamentos.html": "/saude-bucal-integrativa-e-prevencao-curitiba",
  "/saude-bucal-integrativa-e-prevencao-curitiba.html": "/saude-bucal-integrativa-e-prevencao-curitiba",

  "/sobre": "/dentista-jardim-das-americas-curitiba-dra-milena-miranda",
  "/sobre.html": "/dentista-jardim-das-americas-curitiba-dra-milena-miranda",
  "/sobre-mim": "/dentista-jardim-das-americas-curitiba-dra-milena-miranda",
  "/sobre-mim.html": "/dentista-jardim-das-americas-curitiba-dra-milena-miranda",
  "/dra-milena-miranda": "/dentista-jardim-das-americas-curitiba-dra-milena-miranda",
  "/dra-milena-miranda.html": "/dentista-jardim-das-americas-curitiba-dra-milena-miranda",
  "/consultorio": "/dentista-jardim-das-americas-curitiba-dra-milena-miranda",
  "/consultorio.html": "/dentista-jardim-das-americas-curitiba-dra-milena-miranda",
  "/dentista-jardim-das-americas-curitiba-dra-milena-miranda.html": "/dentista-jardim-das-americas-curitiba-dra-milena-miranda",

  "/contato": "/consulta-odontologica-jardim-das-americas-curitiba-contato",
  "/contato.html": "/consulta-odontologica-jardim-das-americas-curitiba-contato",
  "/localizacao": "/consulta-odontologica-jardim-das-americas-curitiba-contato",
  "/localizacao.html": "/consulta-odontologica-jardim-das-americas-curitiba-contato",
  "/endereco": "/consulta-odontologica-jardim-das-americas-curitiba-contato",
  "/endereco.html": "/consulta-odontologica-jardim-das-americas-curitiba-contato",
  "/consulta-odontologica-jardim-das-americas-curitiba-contato.html": "/consulta-odontologica-jardim-das-americas-curitiba-contato"
};


// ---------------------------------------------------------------------------
// /api/lead: recebe o formulário do botão de WhatsApp e repassa ao CRM da clínica.
// Contrato: Shared/sites/CONTRATO_LEADS_SITE_MILENA.md. Secrets do Worker: CRM_LEADS_TOKEN, CF_ACCESS_CLIENT_ID,
// CF_ACCESS_CLIENT_SECRET. Opcionais: CRM_LEAD_URL (padrão abaixo), CRM_LEAD_TEST ("1" marca teste:true, só em preview).
const CRM_DEFAULT_URL = "https://crm.mmiranda.odo.br/v1/leads/from-site";
// Nenhum dado pessoal é registrado em log.
// ---------------------------------------------------------------------------
const JSON_HEADERS = { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" };
const reply = (status, body) => new Response(JSON.stringify(body), { status, headers: JSON_HEADERS });

function normalizePhone(raw) {
  let d = String(raw || "").replace(/\D/g, "");
  if (d.startsWith("0")) d = d.replace(/^0+/, "");
  if (d.length > 11 && d.startsWith("55")) d = d.slice(2);
  if (d.length === 8 || d.length === 9) d = "41" + d;
  if (!(d.length === 10 || d.length === 11)) return null;
  const ddd = Number(d.slice(0, 2));
  if (ddd < 11 || ddd > 99) return null;
  if (d.length === 11 && d[2] !== "9") return null;
  return "+55" + d;
}

const clean = (v, max) =>
  typeof v === "string" ? v.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim().slice(0, max) : null;

async function handleLead(request, env, url) {
  if (request.method !== "POST") return reply(405, { ok: false, error: "metodo_nao_permitido" });
  const origin = request.headers.get("Origin");
  if (!origin || origin !== url.origin) return reply(403, { ok: false, error: "origem_invalida" });
  const raw = await request.text();
  if (raw.length > 4096) return reply(413, { ok: false, error: "corpo_grande" });
  let b;
  try { b = JSON.parse(raw); } catch (e) { return reply(400, { ok: false, error: "json_invalido" }); }
  if (b && typeof b.website === "string" && b.website.trim() !== "") return reply(200, { ok: true });

  const nome = clean(b && b.nome, 80);
  const telefone = normalizePhone(b && b.telefone);
  if (!nome || nome.length < 2) return reply(422, { ok: false, error: "nome_invalido" });
  if (!telefone) return reply(422, { ok: false, error: "telefone_invalido" });
  if (!env.CRM_LEADS_TOKEN || !env.CF_ACCESS_CLIENT_ID || !env.CF_ACCESS_CLIENT_SECRET) {
    return reply(503, { ok: false, error: "crm_nao_configurado" });
  }
  const eventId = typeof b.event_id === "string" && /^[A-Za-z0-9_.:-]{8,80}$/.test(b.event_id) ? b.event_id : crypto.randomUUID();

  const lead = {
    nome,
    telefone,
    pagina_origem: clean(b.pagina_origem, 200),
    assunto: clean(b.assunto, 120),
    utm_source: clean(b.utm_source, 100),
    utm_medium: clean(b.utm_medium, 100),
    utm_campaign: clean(b.utm_campaign, 100),
    referer: clean(b.referer, 300),
    criado_em: new Date().toISOString(),
    origem: "site_mmiranda",
    event_id: eventId
  };
  // Lead de teste: toda versão de preview (fora do domínio oficial) marca teste:true sozinha, sem mexer em produção.
  // CRM_LEAD_TEST="1" continua valendo; o valor é limpo de BOM/CR/espaços que o shell pode acrescentar.
  const flagTeste = String(env.CRM_LEAD_TEST || "").replace(/^﻿/, "").trim() === "1";
  if (flagTeste || ambienteDe(url) === "teste") lead.teste = true;
  const headers = {
    "Content-Type": "application/json",
    "Authorization": "Bearer " + env.CRM_LEADS_TOKEN,
    "CF-Access-Client-Id": env.CF_ACCESS_CLIENT_ID,
    "CF-Access-Client-Secret": env.CF_ACCESS_CLIENT_SECRET
  };
  try {
    const r = await fetch(env.CRM_LEAD_URL || CRM_DEFAULT_URL, {
      method: "POST",
      headers,
      body: JSON.stringify(lead),
      signal: AbortSignal.timeout(3000)
    });
    if (!r.ok) { console.log("crm_status", r.status); return reply(502, { ok: false, error: "crm_recusou" }); }
    return reply(200, { ok: true });
  } catch (e) {
    console.log("crm_erro", e && e.name);
    return reply(502, { ok: false, error: "crm_indisponivel" });
  }
}

// ---------------------------------------------------------------------------
// Contagem agregada (D1, binding CONTAGEM): só totais por dia, ambiente, tipo, página, botão e UTM.
// Sem cookie, sem IP, sem user-agent gravado, sem dado pessoal. Leitura: Shared/sites/CONTAGEM_SITE_MILENA.md.
// ---------------------------------------------------------------------------
const BOT_RE = /bot|crawl|spider|slurp|facebookexternalhit|meta-externalagent|preview|headless|lighthouse|pingdom|uptime|monitor|curl|wget|python|node-fetch|undici|go-http|okhttp|axios|java\//i;
const MAPS_URL = "https://maps.app.goo.gl/SE3EmkezbzYmLsiM8";
// Página de links da bio: sem UTM na URL, a visita vale como Instagram/bio.
const LINKS_DEFAULT_UTM = { utm_source: "instagram", utm_medium: "bio", utm_campaign: "links" };
const LINKS_BOTOES = {
  agendar: (s, m) => `/agendar-consulta-odontologica-whatsapp-curitiba?utm_source=${s}&utm_medium=${m}&utm_campaign=agendar`,
  site: (s, m) => `/?utm_source=${s}&utm_medium=${m}&utm_campaign=perfil`,
  localizacao: () => MAPS_URL
};

const utmVal = (v) => {
  if (!v) return "";
  const t = String(v).toLowerCase().trim().slice(0, 60);
  return /^[a-z0-9_.\-]+$/.test(t) ? t : "outro";
};
const readUtm = (url, defaults) => {
  const q = url.searchParams;
  const has = q.get("utm_source") || q.get("utm_medium") || q.get("utm_campaign");
  if (!has && defaults) return { ...defaults };
  return { utm_source: utmVal(q.get("utm_source")), utm_medium: utmVal(q.get("utm_medium")), utm_campaign: utmVal(q.get("utm_campaign")) };
};
const diaBR = () => new Date(Date.now() - 3 * 3600 * 1000).toISOString().slice(0, 10); // America/Sao_Paulo (UTC-3)
const ambienteDe = (url) => (url.hostname === "mmiranda.odo.br" || url.hostname === "www.mmiranda.odo.br" ? "producao" : "teste");
const isHumanNav = (request) => {
  if (request.method !== "GET") return false;
  const ua = request.headers.get("User-Agent") || "";
  if (!ua || BOT_RE.test(ua)) return false;
  const purpose = (request.headers.get("Sec-Purpose") || request.headers.get("Purpose") || "").toLowerCase();
  return !purpose.includes("prefetch") && !purpose.includes("prerender");
};

async function contar(env, url, tipo, pagina, botao, utm) {
  if (!env.CONTAGEM) return;
  try {
    await env.CONTAGEM.prepare(
      "INSERT INTO contagem (dia, ambiente, tipo, pagina, botao, utm_source, utm_medium, utm_campaign, total) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1) " +
      "ON CONFLICT (dia, ambiente, tipo, pagina, botao, utm_source, utm_medium, utm_campaign) DO UPDATE SET total = total + 1"
    ).bind(diaBR(), ambienteDe(url), tipo, pagina.slice(0, 120), botao, utm.utm_source, utm.utm_medium, utm.utm_campaign).run();
  } catch (e) {
    console.log("contagem_erro", e && e.message);
  }
}

const NOINDEX = { "X-Robots-Tag": "noindex, nofollow" };

function handleLinkClick(request, env, ctx, url, botao) {
  const destino = LINKS_BOTOES[botao];
  if (!destino) return new Response(null, { status: 302, headers: { Location: `${url.origin}/links`, "Cache-Control": "no-store", ...NOINDEX } });
  const utm = readUtm(url, LINKS_DEFAULT_UTM);
  if (isHumanNav(request)) ctx.waitUntil(contar(env, url, "clique_link", "/links", botao, utm));
  const s = encodeURIComponent(utm.utm_source || "instagram");
  const m = encodeURIComponent(utm.utm_medium || "bio");
  const alvo = destino(s, m);
  const location = alvo.startsWith("http") ? alvo : `${url.origin}${alvo}`;
  return new Response(null, { status: 302, headers: { Location: location, "Cache-Control": "no-store", "Referrer-Policy": "strict-origin-when-cross-origin", ...NOINDEX } });
}

async function serveLinksPage(request, env, ctx, url) {
  const res = await env.ASSETS.fetch(request);
  const utm = readUtm(url, LINKS_DEFAULT_UTM);
  if ((res.status === 200 || res.status === 304) && isHumanNav(request)) ctx.waitUntil(contar(env, url, "visita", "/links", "", utm));
  const q = `?utm_source=${encodeURIComponent(utm.utm_source)}&utm_medium=${encodeURIComponent(utm.utm_medium)}&utm_campaign=${encodeURIComponent(utm.utm_campaign)}`;
  const out = new HTMLRewriter()
    .on("a[data-botao]", {
      element(el) {
        const b = el.getAttribute("data-botao");
        if (LINKS_BOTOES[b]) el.setAttribute("href", `/links/${b}${q}`);
      }
    })
    .transform(res);
  const headers = new Headers(out.headers);
  headers.set("Cache-Control", "no-store");
  headers.set("X-Robots-Tag", "noindex, nofollow");
  return new Response(out.body, { status: out.status, headers });
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const rawPath = url.pathname;

    if (rawPath === "/api/lead") return handleLead(request, env, url);
    if (rawPath === "/links") return serveLinksPage(request, env, ctx, url);
    if (rawPath.startsWith("/links/") && rawPath.length > 7) {
      return handleLinkClick(request, env, ctx, url, rawPath.slice(7).replace(/\/+$/, "").toLowerCase());
    }
    const normalizedPath = rawPath.length > 1 ? rawPath.replace(/\/+$/, "") : rawPath;
    const target =
      REDIRECTS[rawPath] ||
      REDIRECTS[normalizedPath] ||
      REDIRECTS[normalizedPath.toLowerCase()];

    if (target && target !== rawPath) {
      return new Response(null, {
        status: 301,
        headers: {
          Location: `${url.origin}${target}${url.search}`,
          "Cache-Control": "public, max-age=3600"
        }
      });
    }

    if (rawPath.length > 1 && rawPath.endsWith("/")) {
      return new Response(null, {
        status: 301,
        headers: {
          Location: `${url.origin}${normalizedPath}${url.search}`,
          "Cache-Control": "public, max-age=3600"
        }
      });
    }

    const res = await env.ASSETS.fetch(request);
    // Visita por página e UTM: só páginas HTML servidas com 200, sem robôs nem pré-carregamento.
    const isHtml = (res.headers.get("Content-Type") || "").includes("text/html") ||
      (res.status === 304 && (request.headers.get("Accept") || "").includes("text/html"));
    if ((res.status === 200 || res.status === 304) && isHtml && isHumanNav(request)) {
      ctx.waitUntil(contar(env, url, "visita", normalizedPath || "/", "", readUtm(url, null)));
    }
    return res;
  }
};
