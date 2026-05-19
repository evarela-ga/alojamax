/* Conversaciones inbox + WhatsApp-style chat simulator + Agente IA config */

function PageConversations() {
  const D = window.AM_DATA;
  const [active, setActive] = React.useState(D.conversations[0].id);
  const [filter, setFilter] = React.useState("Todos");
  const [draft, setDraft] = React.useState("");
  const [thread, setThread] = React.useState(() => makeThread(D.conversations[0]));
  const [taken, setTaken] = React.useState(false);

  const cv = D.conversations.find(c => c.id === active);

  React.useEffect(() => {
    setThread(makeThread(cv));
    setTaken(cv.state === "Tomada por operador");
  }, [active]);

  const send = (text, fromMe=true) => {
    const t = text || draft;
    if (!t.trim()) return;
    setThread(th => [...th, { from: fromMe ? "me" : "them", text: t, time: "10:48" }]);
    setDraft("");
    if (fromMe) {
      setTimeout(() => {
        setThread(th => [...th, { from: "them", text: "¡Listo! Te paso un resumen y el link de pago seguro en un segundo.", time: "10:48", bot: true }]);
      }, 700);
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Conversaciones</h1>
          <div className="lede">Bandeja unificada: WhatsApp · Web chat · Email · Motor de reservas</div>
        </div>
        <div className="actions">
          <button className="btn ghost"><Icon name="bot" size={14}/>Estado del agente</button>
          <button className="btn primary"><Icon name="plus" size={14}/>Nuevo mensaje</button>
        </div>
      </div>

      <div className="card" style={{padding:0, overflow:"hidden", height: "calc(100vh - 200px)", display:"grid", gridTemplateColumns:"340px 1fr 320px"}}>
        {/* List */}
        <div style={{borderRight:"1px solid var(--ink-200)", display:"flex", flexDirection:"column"}}>
          <div className="row" style={{padding:12, borderBottom:"1px solid var(--ink-200)", gap:6, flexWrap:"wrap"}}>
            {["Todos","WhatsApp","Web","Email","Sin asignar"].map(f => (
              <button key={f} className={"chip " + (filter===f?"on":"")} onClick={()=>setFilter(f)}>{f}</button>
            ))}
          </div>
          <div style={{flex:1, overflowY:"auto"}}>
            {D.conversations.map(c => (
              <div key={c.id} onClick={()=>setActive(c.id)}
                style={{padding: "12px 14px", borderBottom:"1px solid var(--ink-100)", cursor:"pointer", background: active===c.id ? "linear-gradient(90deg, rgba(27,111,168,.08), transparent)" : "transparent", borderLeft: active===c.id ? "3px solid var(--brand-mid)" : "3px solid transparent"}}>
                <div className="row">
                  <div className="av" style={{background:["#1b6fa8","#1aa6a8","#27c279","#a04ac9","#b78848","#d97706"][c.id.charCodeAt(2)%6]}}>
                    {c.name.split(" ").map(x=>x[0]).slice(0,2).join("")}
                  </div>
                  <div style={{flex:1, minWidth:0}}>
                    <div className="row" style={{justifyContent:"space-between"}}>
                      <div style={{fontWeight:600, fontSize: 13}}>{c.name}</div>
                      <div className="tiny muted">{c.time}</div>
                    </div>
                    <div className="row" style={{justifyContent:"space-between", marginTop:2}}>
                      <div className="tiny" style={{color:"var(--ink-600)", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap", maxWidth: 200}}>{c.lastMsg}</div>
                      {c.unread > 0 && <span className="badge" style={{background:"var(--brand-green)", color:"#06231a", padding:"1px 6px"}}>{c.unread}</span>}
                    </div>
                  </div>
                </div>
                <div className="row" style={{gap:6, marginTop:8, marginLeft: 36, flexWrap:"wrap"}}>
                  <span className="badge brand">{c.intent}</span>
                  <span className="badge muted"><LangFlag lang={c.lang}/>{c.lang.toUpperCase()}</span>
                  {c.state === "Esperando humano" && <span className="badge warn">⚠ humano</span>}
                  {c.state === "Bot atendiendo" && <span className="badge teal"><Icon name="bot" size={10}/>IA</span>}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat */}
        <div style={{display:"flex", flexDirection:"column", background:"var(--ink-50)"}}>
          <div className="row" style={{padding: "10px 16px", borderBottom: "1px solid var(--ink-200)", background:"#fff", gap:12}}>
            <div className="av" style={{background:"#1aa6a8", width:36, height:36, fontSize:13}}>{cv.name.split(" ").map(x=>x[0]).slice(0,2).join("")}</div>
            <div style={{flex:1}}>
              <div style={{fontWeight:600}}>{cv.name}</div>
              <div className="tiny muted">{cv.phone} · {cv.channel} · <LangFlag lang={cv.lang}/> {cv.lang.toUpperCase()}</div>
            </div>
            <button className="btn ghost sm"><Icon name="phone" size={13}/></button>
            <button className="btn ghost sm">{taken ? "Devolver al bot" : "Tomar"}</button>
            <button className="btn primary sm" onClick={()=>send("Te envío el link de reserva ✓")}><Icon name="send" size={13}/>Link reserva</button>
          </div>

          <div className="chat-frame" style={{flex:1, overflowY:"auto", display:"flex", flexDirection:"column", borderRadius: 0}}>
            <div style={{textAlign:"center", margin: "8px 0"}}>
              <span style={{background:"rgba(255,255,255,.85)", padding:"4px 10px", borderRadius:8, fontSize:11, color:"var(--ink-600)"}}>Hoy</span>
            </div>
            {thread.map((m, i) => (
              <div key={i} className={"bubble " + (m.from==="me" ? "me":"them")}>
                {m.bot && <div style={{fontSize: 10.5, color:"var(--brand-mid)", fontWeight:700, marginBottom:2}}>🤖 Agente IA · Aloja</div>}
                {m.rich ? m.rich : <span dangerouslySetInnerHTML={{__html: m.text}}/>}
                <div className="meta">{m.time}{m.from==="me" && <span className="ck">✓✓</span>}</div>
              </div>
            ))}
          </div>

          <div className="row" style={{padding:10, background:"#fff", borderTop:"1px solid var(--ink-200)", gap:8}}>
            <button className="btn ghost sm" onClick={()=>send("Te confirmo disponibilidad para esas fechas. Tenemos Cabaña Premium libre.", false)}><Icon name="sparkle" size={13}/></button>
            <input className="input" value={draft} onChange={e=>setDraft(e.target.value)} onKeyDown={e=>e.key==='Enter'&&send()} placeholder={taken ? "Escribir como operador..." : "Escribir mensaje (el agente IA responderá si no actuás)..."} />
            <button className="btn primary" onClick={()=>send()}><Icon name="send" size={14}/></button>
          </div>
        </div>

        {/* Right panel */}
        <div style={{borderLeft:"1px solid var(--ink-200)", overflow:"auto"}}>
          <div style={{padding: 16, borderBottom: "1px solid var(--ink-200)"}}>
            <div className="title" style={{fontSize:13, fontWeight:700, marginBottom: 10, display:"flex", alignItems:"center", gap:6}}>
              <Icon name="sparkle" size={14} style={{color:"var(--brand-teal)"}}/> Resumen IA
            </div>
            <div className="muted" style={{fontSize:12.5, lineHeight: 1.55}}>{cv.summary || "Conversación nueva, sin resumen aún."}</div>
            <div className="row" style={{gap:6, marginTop:10}}>
              <span className="badge brand">{cv.intent}</span>
              <span className="badge teal">Conv: {cv.prob}%</span>
            </div>
          </div>

          <div style={{padding:16, borderBottom:"1px solid var(--ink-200)"}}>
            <div className="title" style={{fontSize:13, fontWeight:700, marginBottom:10}}>Acciones rápidas</div>
            <div className="col" style={{gap:6}}>
              <QuickAction icon="book" lbl="Crear reserva"/>
              <QuickAction icon="send" lbl="Enviar link de pago"/>
              <QuickAction icon="gift" lbl="Aplicar promo"/>
              <QuickAction icon="user" lbl="Crear ficha CRM"/>
              <QuickAction icon="phone" lbl="Llamar"/>
            </div>
          </div>

          <div style={{padding:16, borderBottom:"1px solid var(--ink-200)"}}>
            <div className="title" style={{fontSize:13, fontWeight:700, marginBottom:10}}>Historial del huésped</div>
            <div className="col" style={{gap:6}}>
              <div className="row" style={{justifyContent:"space-between", fontSize: 12.5}}><span className="muted">Reservas</span><b>2</b></div>
              <div className="row" style={{justifyContent:"space-between", fontSize: 12.5}}><span className="muted">Gasto total</span><b>{fmtMoney(204000)}</b></div>
              <div className="row" style={{justifyContent:"space-between", fontSize: 12.5}}><span className="muted">Última visita</span><b>Marzo 2026</b></div>
              <div className="row" style={{justifyContent:"space-between", fontSize: 12.5}}><span className="muted">Idioma preferido</span><b><LangFlag lang={cv.lang}/> {cv.lang.toUpperCase()}</b></div>
            </div>
          </div>

          <div style={{padding:16}}>
            <div className="title" style={{fontSize:13, fontWeight:700, marginBottom:10}}>Sugerencias</div>
            <div className="col" style={{gap:8}}>
              <div className="insight" style={{padding:10}}>
                <div className="ic-wrap" style={{width:28, height:28}}><Icon name="gift" size={13}/></div>
                <div style={{fontSize:12, lineHeight:1.4}}>Ofrecer <b>Cabalgata + Asado</b> como pack — encaja con familia con niño.</div>
              </div>
              <div className="insight" style={{padding:10, background:"#fef6e9", borderColor:"#f3d59a"}}>
                <div className="ic-wrap" style={{width:28, height:28}}><Icon name="paw" size={13}/></div>
                <div style={{fontSize:12, lineHeight:1.4}}>Mencionar política <b>pet-friendly</b> y costo adicional ($2.500/noche).</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function QuickAction({icon, lbl}) {
  return (
    <button className="btn ghost" style={{justifyContent:"flex-start", padding:"7px 10px"}}>
      <Icon name={icon} size={13}/> {lbl}
    </button>
  );
}

function LangFlag({lang}) {
  const map = { es: "🇦🇷", en: "🇺🇸", pt: "🇧🇷", de: "🇩🇪" };
  return <span style={{fontSize:11}}>{map[lang] || "🌐"}</span>;
}

function makeThread(cv) {
  if (cv.lang === "es" && cv.intent === "Nueva reserva") {
    return [
      { from: "them", text: "Hola, quiero reservar para este finde. Somos 2 adultos y una nena. ¿Aceptan mascotas?", time: "10:38" },
      { from: "me", bot: true, text: "¡Hola Romina! 👋 Sí, aceptamos mascotas pequeñas en habitaciones seleccionadas. Para armarte la mejor opción, ¿me confirmás <b>fecha de ingreso</b>, <b>fecha de salida</b> y <b>tamaño aproximado</b> de la mascota?", time: "10:38" },
      { from: "them", text: "Entramos sábado 23 y salimos lunes 25. La perrita es chiquita, 8 kilos.", time: "10:39" },
      { from: "me", bot: true, text: "Genial. Para 2 adultos + 1 niña + mascota pequeña, tengo 2 opciones disponibles del <b>23/05 al 25/05</b> (2 noches):", time: "10:40" },
      { from: "me", bot: true, rich: <RichOptions/>, time: "10:40" },
      { from: "them", text: "¡Me encanta la Cabaña Premium! ¿Tiene parrilla y desayuno?", time: "10:41" },
      { from: "me", bot: true, text: "Sí 🔥 La Cabaña Premium incluye <b>parrilla privada</b>, <b>desayuno</b> servido en la cabaña y <b>vista a las sierras</b>. También podés sumar la <b>cabalgata familiar</b> (3 hs) por $22.000.", time: "10:41" },
      { from: "them", text: "Perfecto, gracias! Confirmamos para el sábado", time: "10:42" },
      { from: "me", bot: true, text: "¡Excelente! Te paso el link seguro para reservar y dejar la seña. Nunca compartas datos de tarjeta por este chat 🔒", time: "10:42" },
      { from: "me", bot: true, rich: <RichPayLink/>, time: "10:42" },
    ];
  }
  if (cv.lang === "en") {
    return [
      { from: "them", text: "Hi! I'm looking for a room for 2 adults, May 22–24. Is breakfast included?", time: "10:18"},
      { from: "me", bot: true, text: "Hi Daniel 👋 Welcome! For 22–24 May we have a <b>Superior Double Room</b> at <b>AR$ 36.500/night</b>, breakfast buffet included. Free cancellation up to 48hs before. Want me to send you the secure booking link?", time: "10:19"},
      { from: "them", text: "Could you confirm if breakfast is included?", time: "10:21" },
      { from: "me", bot: true, text: "Yes, breakfast buffet is included from 7:30 to 10:30 (sweet & savory, fruits, vegan options).", time: "10:21" },
    ];
  }
  if (cv.lang === "pt") {
    return [
      { from: "them", text: "Olá, vou viajar com minha esposa em junho. Tem chuveiro com água quente?", time: "09:50"},
      { from: "me", bot: true, text: "Olá Beatriz! Sim, todos os nossos quartos têm <b>chuveiro com água quente 24h</b>, calefação e ar-condicionado. Quer que eu verifique disponibilidade para alguma data específica de junho?", time: "09:51"},
      { from: "them", text: "Tem chuveiro com água quente?", time: "09:52"},
      { from: "me", bot: true, text: "Sim! Água quente 24 horas em todos os quartos 🚿 Posso te enviar fotos da Suíte Familiar se quiser.", time: "09:52" },
    ];
  }
  return [
    { from: "them", text: cv.lastMsg, time: cv.time },
    { from: "me", bot: true, text: "¡Hola! Soy Aloja, el agente del hotel. ¿En qué te puedo ayudar?", time: cv.time }
  ];
}

function RichOptions() {
  return (
    <div className="col" style={{gap: 6, marginTop:6}}>
      {[
        { n:"Suite Familiar · 32 m²", p: 105600, ic:"🛏️ 1 king + sofá cama", img:"Suite Fam" },
        { n:"Cabaña Premium · 60 m²", p: 157800, ic:"🌲 vista a sierras · 6 pax", img:"Cabaña" },
      ].map((o,i) => (
        <div key={i} style={{background:"#fff", border:"1px solid #d6e3d8", borderRadius:10, padding:8, display:"flex", gap:8}}>
          <div className="ph-img" style={{width: 60, height: 60, flexShrink:0}}><div className="lbl" style={{fontSize:9}}>{o.img}</div></div>
          <div style={{flex:1}}>
            <div style={{fontWeight:700, fontSize:12.5}}>{o.n}</div>
            <div className="tiny muted">{o.ic}</div>
            <div className="row" style={{justifyContent:"space-between", marginTop:4}}>
              <div style={{fontWeight:700, fontSize: 13}}>{fmtMoney(o.p)} <span className="tiny muted">/2 noches</span></div>
              <button style={{fontSize:11, padding:"3px 8px", border:"1px solid var(--brand-mid)", borderRadius: 6, color:"var(--brand-mid)", fontWeight:600, background:"#fff"}}>Elegir</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function RichPayLink() {
  return (
    <div style={{background:"#fff", border:"1px solid #d6e3d8", borderRadius:10, padding:10, marginTop:4, display:"flex", gap:10, alignItems:"center"}}>
      <div style={{width:36, height:36, borderRadius:9, background:"linear-gradient(135deg,#1b6fa8,#27c279)", display:"flex", alignItems:"center", justifyContent:"center", color:"#fff"}}><Icon name="shield" size={18}/></div>
      <div style={{flex:1}}>
        <div style={{fontSize:12, fontWeight:700}}>Reserva segura — Sierras del Sol</div>
        <div className="tiny muted">Cabaña Premium · 23–25 may · seña 30%</div>
      </div>
      <button style={{fontSize:11, padding:"5px 10px", borderRadius: 6, background:"var(--brand-green)", color:"#fff", fontWeight:600}}>Abrir</button>
    </div>
  );
}

/* AGENTE IA */
function PageAgent() {
  const [active, setActive] = React.useState(true);
  const [tab, setTab] = React.useState("Comportamiento");
  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Agente IA · Aloja</h1>
          <div className="lede">Tu asistente comercial 24/7 — entrená su tono, alcance y reglas de derivación</div>
        </div>
        <div className="actions">
          <button className="btn ghost"><Icon name="play" size={14}/>Probar en vivo</button>
          <button className="btn primary"><Icon name="check" size={14}/>Publicar cambios</button>
        </div>
      </div>

      <div className="grid grid-4" style={{marginBottom: 16}}>
        <div className="card kpi">
          <div className="lbl">Estado</div>
          <div className="row" style={{marginTop:6, gap:10}}>
            <div className={"switch " + (active?"on":"")} onClick={()=>setActive(!active)}/>
            <div style={{fontWeight:700, color: active ? "var(--brand-green)" : "var(--ink-500)"}}>{active ? "Activo" : "Pausado"}</div>
          </div>
          <div className="tiny muted" style={{marginTop:6}}>Conectado a WhatsApp · Web · Motor</div>
        </div>
        <div className="card kpi">
          <div className="lbl">Conversaciones este mes</div>
          <div className="val">1.284</div>
          <div className="delta up">▲ 41%</div>
        </div>
        <div className="card kpi">
          <div className="lbl">% resueltas sin humano</div>
          <div className="val">72%</div>
          <div className="delta up">▲ 8 pts</div>
        </div>
        <div className="card kpi">
          <div className="lbl">Tiempo de respuesta</div>
          <div className="val">3,4s</div>
          <div className="delta" style={{color:"var(--ink-600)"}}>Promedio</div>
        </div>
      </div>

      <div className="tabs">
        {["Comportamiento","Base de conocimiento","Canales","Objetivos comerciales","Reglas de derivación","Métricas"].map(t => (
          <button key={t} className={tab===t?"active":""} onClick={()=>setTab(t)}>{t}</button>
        ))}
      </div>

      {tab === "Comportamiento" && <BehaviorTab/>}
      {tab === "Base de conocimiento" && <KBTab/>}
      {tab === "Canales" && <ChannelsTab/>}
      {tab === "Objetivos comerciales" && <GoalsTab/>}
      {tab === "Reglas de derivación" && <RulesTab/>}
      {tab === "Métricas" && <MetricsTab/>}
    </div>
  );
}

function BehaviorTab() {
  return (
    <div className="grid" style={{gridTemplateColumns:"1.4fr 1fr", gap:16}}>
      <div className="card">
        <div className="card-head"><div className="title">Personalidad y tono</div></div>
        <div className="card-body col" style={{gap:14}}>
          <div className="field"><label>Nombre del agente</label><input className="input" defaultValue="Aloja"/></div>
          <div className="field">
            <label>Tono de voz</label>
            <div className="row" style={{gap:6, flexWrap:"wrap"}}>
              {["Cálido y cercano","Profesional","Informal","Boutique","Familiar"].map((t,i) => (
                <span key={t} className={"chip " + (i===0?"on":"")}>{t}</span>
              ))}
            </div>
          </div>
          <div className="field">
            <label>Idiomas activos</label>
            <div className="row" style={{gap:6}}>
              <span className="chip on">🇦🇷 Español</span>
              <span className="chip on">🇺🇸 Inglés</span>
              <span className="chip on">🇧🇷 Portugués</span>
              <span className="chip">🇩🇪 Alemán</span>
              <span className="chip">+ Agregar</span>
            </div>
          </div>
          <div className="field">
            <label>Mensaje de bienvenida</label>
            <textarea className="textarea" defaultValue="¡Hola! Soy Aloja, el asistente virtual de Hotel Sierras del Sol 🌄 Estoy para ayudarte con disponibilidad, precios, actividades y reservas. ¿En qué te ayudo?"/>
          </div>
          <div className="field">
            <label>Frases que el agente NUNCA debe decir</label>
            <textarea className="textarea" placeholder="Ej: 'no sé', 'no puedo', 'consulte en otro lugar'..." defaultValue="No tengo idea · No es mi trabajo · Consulte en Booking"/>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-head"><div className="title">Vista previa</div><span className="badge teal">en vivo</span></div>
        <div style={{padding: 14}}>
          <div className="chat-frame" style={{padding:12, minHeight: 320}}>
            <div className="bubble them" style={{marginLeft:0, marginRight:"auto"}}><div style={{fontSize: 10.5, color:"var(--brand-mid)", fontWeight:700, marginBottom:2}}>🤖 Aloja</div>¡Hola! Soy Aloja, el asistente virtual de Hotel Sierras del Sol 🌄 ¿En qué te ayudo hoy?<div className="meta">ahora</div></div>
            <div className="bubble me" style={{marginLeft:"auto"}}>Hola, ¿tienen pileta climatizada?<div className="meta">ahora ✓✓</div></div>
            <div className="bubble them" style={{marginLeft:0}}><div style={{fontSize: 10.5, color:"var(--brand-mid)", fontWeight:700, marginBottom:2}}>🤖 Aloja</div>¡Sí! Tenemos <b>pileta cubierta climatizada</b> abierta de 8 a 22hs todo el año. Ideal para los días frescos de Villa General Belgrano 😊<div className="meta">ahora</div></div>
          </div>
        </div>
      </div>
    </div>
  );
}

function KBTab() {
  const sections = [
    { t: "Información general", c: 24, full: 100 },
    { t: "Habitaciones y unidades", c: 5, full: 100 },
    { t: "Políticas", c: 18, full: 100 },
    { t: "Servicios y amenities", c: 42, full: 92 },
    { t: "Cómo llegar", c: 6, full: 100 },
    { t: "Distancias turísticas", c: 12, full: 78 },
    { t: "Restaurantes cercanos", c: 8, full: 60 },
    { t: "Actividades", c: 8, full: 100 },
    { t: "Promociones", c: 4, full: 100 },
    { t: "Preguntas frecuentes", c: 56, full: 88 },
  ];
  return (
    <div className="grid" style={{gridTemplateColumns:"1fr 360px", gap:16}}>
      <div className="card">
        <div className="card-head">
          <div className="title">Artículos de la base de conocimiento</div>
          <div className="row" style={{gap:6}}>
            <button className="btn ghost sm"><Icon name="upload" size={13}/>Importar</button>
            <button className="btn primary sm"><Icon name="plus" size={13}/>Nuevo artículo</button>
          </div>
        </div>
        <table className="tbl">
          <thead><tr><th>Sección</th><th>Artículos</th><th>Completitud</th><th>Estado</th><th></th></tr></thead>
          <tbody>
            {sections.map(s => (
              <tr key={s.t} className="row-click">
                <td style={{fontWeight:600}}>{s.t}</td>
                <td>{s.c}</td>
                <td>
                  <div className="row" style={{gap:8}}>
                    <div className="prog" style={{width: 100}}><span style={{width: s.full+"%"}}/></div>
                    <span className="tiny mono">{s.full}%</span>
                  </div>
                </td>
                <td>{s.full === 100 ? <span className="badge success"><span className="dot"></span>Completo</span> : <span className="badge warn"><span className="dot"></span>Incompleto</span>}</td>
                <td><button className="btn subtle sm">Editar</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card">
        <div className="card-head"><div className="title"><Icon name="sparkle" size={14} style={{color:"var(--brand-teal)"}}/> Detectado por IA</div></div>
        <div className="card-body col" style={{gap:10}}>
          <div className="insight" style={{padding:10}}>
            <div className="ic-wrap" style={{width:28, height:28}}><Icon name="help" size={13}/></div>
            <div style={{fontSize:12, lineHeight:1.4}}>3 huéspedes preguntaron por <b>cargador para auto eléctrico</b> y no había respuesta. ¿Agregar al KB?</div>
          </div>
          <div className="insight" style={{padding:10}}>
            <div className="ic-wrap" style={{width:28, height:28}}><Icon name="help" size={13}/></div>
            <div style={{fontSize:12, lineHeight:1.4}}>Falta política sobre <b>horarios de check-in con bebé</b>. Sugerencia detectada en 7 conversaciones.</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ChannelsTab() {
  const chs = [
    { n: "WhatsApp Business", on: true, st: "Conectado a +54 9 351 555-7700", v: 854 },
    { n: "Chat web embebido", on: true, st: "Activo en sierrasdelsol.com.ar", v: 198 },
    { n: "Motor de reservas", on: true, st: "Asistente en el checkout", v: 132 },
    { n: "Instagram DM", on: false, st: "No conectado", v: 0 },
    { n: "Email", on: true, st: "reservas@sierrasdelsol.com.ar", v: 100 },
  ];
  return (
    <div className="card">
      <div className="card-head"><div className="title">Canales del agente</div></div>
      <div className="card-body col" style={{gap:10}}>
        {chs.map(c => (
          <div key={c.n} className="row" style={{padding:12, border:"1px solid var(--ink-200)", borderRadius: 10, background: "var(--paper)", gap: 14}}>
            <div className={"switch " + (c.on?"on":"")}/>
            <div style={{flex:1}}>
              <div style={{fontWeight:600}}>{c.n}</div>
              <div className="tiny muted">{c.st}</div>
            </div>
            <div className="col" style={{alignItems:"flex-end"}}>
              <div className="mono" style={{fontWeight:700}}>{c.v}</div>
              <div className="tiny muted">conv. este mes</div>
            </div>
            <button className="btn ghost sm">Configurar</button>
          </div>
        ))}
      </div>
    </div>
  );
}

function GoalsTab() {
  const goals = [
    { t:"Maximizar reservas directas", p:78, color:"#27c279"},
    { t:"Reducir consultas manuales", p:64, color:"#1b6fa8"},
    { t:"Ofrecer actividades adicionales", p:42, color:"#1aa6a8"},
    { t:"Recuperar consultas abandonadas", p:31, color:"#d97706"},
    { t:"Recordar pagos pendientes", p:88, color:"#0e3a6c"},
    { t:"Pedir reseña post estadía", p:55, color:"#a04ac9"},
  ];
  return (
    <div className="grid grid-2" style={{gap:16}}>
      {goals.map(g => (
        <div key={g.t} className="card" style={{padding: 16}}>
          <div className="row" style={{gap: 14}}>
            <div style={{width:44, height:44, borderRadius:12, background: g.color+"15", color: g.color, display:"flex", alignItems:"center", justifyContent:"center"}}><Icon name="target" size={20}/></div>
            <div style={{flex:1}}>
              <div style={{fontWeight:700, fontSize:14}}>{g.t}</div>
              <div className="tiny muted">Cumplimiento últimos 30 días</div>
              <div className="row" style={{gap:8, marginTop:6}}>
                <div className="prog" style={{flex:1}}><span style={{width: g.p+"%", background: g.color}}/></div>
                <span className="mono" style={{fontWeight:700, fontSize:12}}>{g.p}%</span>
              </div>
            </div>
            <div className={"switch on"}/>
          </div>
        </div>
      ))}
    </div>
  );
}

function RulesTab() {
  return (
    <div className="card">
      <div className="card-head"><div className="title">Cuándo derivar a humano</div><button className="btn primary sm"><Icon name="plus" size={13}/>Nueva regla</button></div>
      <div className="card-body col" style={{gap:10}}>
        {[
          {t:"Reclamos o quejas", d:"Si la intención detectada es 'Reclamo' o el sentimiento es negativo", to:"Recepción", on:true},
          {t:"Reserva con grupo grande", d:"Si la consulta menciona +10 personas o eventos", to:"Gerencia", on:true},
          {t:"Modificaciones complejas", d:"Cambios de fecha con cancelación parcial o cobro adicional", to:"Operador de reservas", on:true},
          {t:"Solicitud explícita de humano", d:"Si el huésped pide 'hablar con persona', 'humano' o 'real'", to:"Recepción", on:true},
          {t:"Idioma no soportado", d:"Si detecta idioma fuera de ES/EN/PT", to:"Gerencia", on:false},
          {t:"Conversación > 15 min", d:"Si la IA no resolvió en 15 minutos", to:"Recepción", on:true},
        ].map(r => (
          <div key={r.t} className="row" style={{padding:12, border:"1px solid var(--ink-200)", borderRadius: 10, background: "var(--paper)", gap:14}}>
            <Icon name="drag" size={14} style={{color:"var(--ink-300)"}}/>
            <div style={{flex:1}}>
              <div style={{fontWeight:600}}>{r.t}</div>
              <div className="tiny muted">{r.d}</div>
            </div>
            <span className="badge brand">→ {r.to}</span>
            <div className={"switch " + (r.on?"on":"")}/>
          </div>
        ))}
      </div>
    </div>
  );
}

function MetricsTab() {
  return (
    <div className="grid" style={{gridTemplateColumns:"1fr 1fr 1fr", gap:16}}>
      <div className="card">
        <div className="card-head"><div className="title">Intenciones detectadas (30d)</div></div>
        <div className="card-body col" style={{gap:8}}>
          {[
            ["Consulta de disponibilidad", 412, "#27c279"],
            ["Nueva reserva", 318, "#1b6fa8"],
            ["Consulta de precios", 224, "#1aa6a8"],
            ["Servicios del hotel", 142, "#a04ac9"],
            ["Modificación", 78, "#d97706"],
            ["Check-in / Check-out", 64, "#0e3a6c"],
            ["Actividades", 46, "#b78848"],
          ].map(([t, v, c]) => (
            <div key={t} className="row" style={{gap:8}}>
              <div style={{width: 10, height: 10, borderRadius: 2, background: c}}/>
              <div style={{flex:1, fontSize:12.5}}>{t}</div>
              <span className="mono" style={{fontWeight:700, fontSize:12}}>{v}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="card">
        <div className="card-head"><div className="title">Conversión a reserva</div></div>
        <div className="card-body row" style={{justifyContent:"space-around", padding: 20}}>
          <Donut p={34} c="#27c279" label="34%" sub="Conv. global"/>
        </div>
      </div>
      <div className="card">
        <div className="card-head"><div className="title">Idiomas atendidos</div></div>
        <div className="card-body col" style={{gap:10}}>
          {[
            ["🇦🇷 Español", 81, "#27c279"],
            ["🇺🇸 Inglés", 12, "#1b6fa8"],
            ["🇧🇷 Portugués", 6, "#1aa6a8"],
            ["🌐 Otros", 1, "#a8b8cc"],
          ].map(([t,p,c]) => (
            <div key={t}>
              <div className="row" style={{justifyContent:"space-between", marginBottom: 4}}>
                <div style={{fontSize:13}}>{t}</div><span className="mono tiny">{p}%</span>
              </div>
              <div className="prog"><span style={{width: p+"%", background: c}}/></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

window.PageConversations = PageConversations;
window.PageAgent = PageAgent;
