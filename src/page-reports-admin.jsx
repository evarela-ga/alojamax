/* Reportes & gerencia · Integraciones · Huéspedes/CRM · Super Admin · Configuración */

function PageReports() {
  const D = window.AM_DATA;
  const [period, setPeriod] = React.useState("Este mes");
  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Reportes y analítica</h1>
          <div className="lede">Qué pasó, por qué pasó y qué decisión tomar</div>
        </div>
        <div className="actions">
          <div className="row" style={{gap:0, background:"#fff", border:"1px solid var(--ink-200)", borderRadius: 10, padding: 3}}>
            {["Hoy","7 días","Este mes","Trimestre","Año"].map(v => (
              <button key={v} onClick={()=>setPeriod(v)} className="btn sm" style={{background: period===v ? "var(--ink-900)" : "transparent", color: period===v ? "#fff":"var(--ink-700)"}}>{v}</button>
            ))}
          </div>
          <button className="btn ghost"><Icon name="download" size={14}/>PDF gerencial</button>
        </div>
      </div>

      <div className="grid grid-4" style={{marginBottom: 16}}>
        <KCard icon="money" lbl="Ingresos" v={fmtMoney(8420500)} d="▲ 18.4%" up/>
        <KCard icon="bed" lbl="Ocupación promedio" v="78%" d="▲ 6 pts" up/>
        <KCard icon="chart" lbl="RevPAR" v={fmtMoney(28640)} d="▲ 12.4%" up/>
        <KCard icon="users" lbl="Reservas confirmadas" v="184" d="▲ 22" up/>
      </div>

      <div className="grid" style={{gridTemplateColumns:"2fr 1fr", gap:16, marginBottom: 16}}>
        <div className="card">
          <div className="card-head">
            <div>
              <div className="title">Ingresos diarios</div>
              <div className="sub">Mayo 2026 · todas las habitaciones · todos los canales</div>
            </div>
            <div className="row" style={{gap:8}}>
              <Leg c="#27c279" lbl="Directo"/>
              <Leg c="#1b6fa8" lbl="OTAs"/>
            </div>
          </div>
          <div style={{padding: 18}}>
            <LineChart/>
          </div>
        </div>

        <div className="card">
          <div className="card-head"><div className="title">Funnel de conversión</div></div>
          <div className="card-body col" style={{gap:8}}>
            {[
              ["Consultas recibidas", 1842, 100, "#0e3a6c"],
              ["Atendidas por IA/operador", 1701, 92, "#1b6fa8"],
              ["Cotización enviada", 1182, 64, "#1aa6a8"],
              ["Link de pago enviado", 624, 34, "#27c279"],
              ["Reserva confirmada", 392, 21, "#16a364"],
            ].map(([l, v, p, c]) => (
              <div key={l}>
                <div className="row" style={{justifyContent:"space-between", marginBottom: 4}}>
                  <div style={{fontSize:12.5}}>{l}</div>
                  <div className="mono tiny"><b>{fmtNum(v)}</b> · {p}%</div>
                </div>
                <div className="prog" style={{height:10}}><span style={{width: p+"%", background: c}}/></div>
              </div>
            ))}
            <div style={{marginTop: 10, padding:10, background:"var(--brand-grad-soft)", borderRadius:10, border:"1px solid #cfe5d8", fontSize: 12, lineHeight: 1.45}}>
              <b>Conversión total:</b> 21,3% — top 12% del benchmark de la región. 12 consultas siguen sin convertir.
            </div>
          </div>
        </div>
      </div>

      <div className="grid" style={{gridTemplateColumns: "1fr 1fr 1fr", gap:16, marginBottom: 16}}>
        <div className="card">
          <div className="card-head"><div className="title">Distribución por canal</div></div>
          <div className="card-body row" style={{justifyContent:"space-around", padding: 20}}>
            <Donut p={62} c="#27c279" label="62%" sub="Directo"/>
            <div className="col" style={{gap:10, alignSelf:"center"}}>
              <ChLeg c="#27c279" lbl="Directo" v={fmtMoney(5224500)}/>
              <ChLeg c="#0e3a6c" lbl="Booking" v={fmtMoney(1842000)}/>
              <ChLeg c="#1aa6a8" lbl="Airbnb" v={fmtMoney(750000)}/>
              <ChLeg c="#a04ac9" lbl="Expedia" v={fmtMoney(420000)}/>
              <ChLeg c="#a8b8cc" lbl="Otros" v={fmtMoney(184000)}/>
            </div>
          </div>
          <div style={{padding: 14, paddingTop: 0}}>
            <div style={{padding:10, background:"#e3f7ed", borderRadius:10, fontSize: 12}}>
              💚 El canal directo te dejó <b>{fmtMoney(942000)}</b> extra de margen al ahorrar comisiones de OTAs.
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-head"><div className="title">Origen de los huéspedes</div></div>
          <div className="card-body col" style={{gap:8}}>
            {[
              ["Córdoba", 42, "🇦🇷"],
              ["Buenos Aires", 28, "🇦🇷"],
              ["Santa Fe", 9, "🇦🇷"],
              ["Brasil", 7, "🇧🇷"],
              ["Chile", 5, "🇨🇱"],
              ["Uruguay", 4, "🇺🇾"],
              ["Estados Unidos", 3, "🇺🇸"],
              ["Alemania", 2, "🇩🇪"],
            ].map(([t,p,f]) => (
              <div key={t}>
                <div className="row" style={{justifyContent:"space-between", marginBottom: 3}}>
                  <div style={{fontSize:13}}>{f} {t}</div><span className="mono tiny">{p}%</span>
                </div>
                <div className="prog"><span style={{width: p+"%"}}/></div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="card-head"><div className="title">Satisfacción del huésped</div></div>
          <div className="card-body row" style={{justifyContent:"space-around", padding: 20}}>
            <Donut p={92} c="#27c279" label="9,2" sub="/10 · 487 reseñas"/>
            <div className="col" style={{gap:8, alignSelf:"center"}}>
              <RatingBar lbl="Limpieza" v="9,5"/>
              <RatingBar lbl="Atención" v="9,4"/>
              <RatingBar lbl="Comodidad" v="9,1"/>
              <RatingBar lbl="Ubicación" v="9,3"/>
              <RatingBar lbl="Precio/calidad" v="8,7"/>
            </div>
          </div>
        </div>
      </div>

      <div className="card" style={{marginBottom:16}}>
        <div className="card-head">
          <div>
            <div className="title row" style={{gap:6}}><Icon name="sparkles" size={16} style={{color:"var(--brand-teal)"}}/>Oportunidades detectadas por IA</div>
            <div className="sub">Insights priorizados por impacto en revenue</div>
          </div>
        </div>
        <div className="card-body grid grid-2">
          {window.AM_DATA.insights.map((it,i) => (
            <div className="insight" key={i}>
              <div className="ic-wrap"><Icon name="sparkle" size={16}/></div>
              <div style={{flex:1}}>
                <div className="row" style={{gap:6, marginBottom: 4}}>
                  <span className="badge brand">{it.tag}</span>
                </div>
                <div style={{fontSize: 13, lineHeight:1.45}}>{it.text}</div>
                <div className="row" style={{marginTop:8, gap:6}}>
                  <button className="btn subtle sm">{it.action}</button>
                  <button className="btn ghost sm">Descartar</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function KCard({icon, lbl, v, d, up}) {
  return (
    <div className="card kpi">
      <div className="row" style={{justifyContent:"space-between", alignItems:"flex-start"}}>
        <div>
          <div className="lbl">{lbl}</div>
          <div className="val">{v}</div>
          <div className={"delta " + (up?"up":"down")}>{d}</div>
        </div>
        <div style={{width:36, height:36, borderRadius:10, background:"var(--brand-grad-soft)", color: "var(--brand-mid)", display:"flex", alignItems:"center", justifyContent:"center"}}>
          <Icon name={icon} size={18}/>
        </div>
      </div>
    </div>
  );
}

function RatingBar({lbl, v}) {
  return (
    <div className="row" style={{gap:8, fontSize:12}}>
      <div style={{width: 86}}>{lbl}</div>
      <div className="prog" style={{width: 70}}><span style={{width: (parseFloat(v.replace(",","."))*10)+"%"}}/></div>
      <div className="mono" style={{fontWeight:700}}>{v}</div>
    </div>
  );
}

function LineChart() {
  const days = 30;
  const direct = Array.from({length: days}, (_, i) => 80 + Math.sin(i/3.2)*22 + i*1.6 + (i%7===5||i%7===6?20:0));
  const ota = Array.from({length: days}, (_, i) => 38 + Math.cos(i/4)*12 + i*0.8 + (i%7===5||i%7===6?8:0));
  const max = Math.max(...direct, ...ota) * 1.1;
  const w = 700, h = 220;
  const line = (data, color) => {
    const path = data.map((v, i) => `${i===0?"M":"L"}${i/(days-1)*w},${h - v/max*h}`).join(" ");
    return <>
      <path d={path + ` L${w},${h} L0,${h} Z`} fill={color} opacity=".10"/>
      <path d={path} fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round"/>
    </>;
  };
  return (
    <svg width="100%" viewBox={`0 0 ${w} ${h+20}`} style={{display:"block"}}>
      {[0,1,2,3,4].map(i => (
        <line key={i} x1="0" x2={w} y1={i*h/4} y2={i*h/4} stroke="#eaf0f6"/>
      ))}
      {line(ota, "#1b6fa8")}
      {line(direct, "#27c279")}
      {[0,7,14,21,28].map(d => (
        <text key={d} x={d/(days-1)*w} y={h+14} fontSize="10" fill="#7a8fa8" textAnchor="middle">{d+1} may</text>
      ))}
    </svg>
  );
}

/* INTEGRACIONES */
function PageIntegrations() {
  const D = window.AM_DATA;
  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Integraciones</h1>
          <div className="lede">Sincronizá disponibilidad y tarifas con OTAs · evitá overbooking · centralizá pagos</div>
        </div>
      </div>

      <div className="grid grid-3" style={{marginBottom: 16}}>
        <div className="card kpi">
          <div className="lbl">Canales conectados</div>
          <div className="val">{D.integrations.filter(i=>i.on).length}<span style={{color:"var(--ink-400)", fontSize: 18}}>/{D.integrations.length}</span></div>
          <div className="delta up">Última sincronización: hace 4 min</div>
        </div>
        <div className="card kpi">
          <div className="lbl">Reservas sincronizadas (mes)</div>
          <div className="val">{fmtNum(79)}</div>
          <div className="delta up">▲ 28% vs. abril</div>
        </div>
        <div className="card kpi">
          <div className="lbl">Conflictos detectados</div>
          <div className="val" style={{color:"var(--ok)"}}>0</div>
          <div className="delta">Channel manager activo</div>
        </div>
      </div>

      {["OTA","Meta","Pagos","Mensajería"].map(cat => (
        <div key={cat} style={{marginBottom: 18}}>
          <div style={{fontSize: 13, fontWeight: 700, color: "var(--ink-600)", textTransform:"uppercase", letterSpacing:".1em", marginBottom: 10}}>{cat === "OTA" ? "OTAs y canales" : cat === "Meta" ? "Metabuscadores" : cat}</div>
          <div className="grid grid-3">
            {D.integrations.filter(i => i.cat === cat).map(i => (
              <div key={i.id} className="card" style={{padding: 18}}>
                <div className="row" style={{justifyContent:"space-between", marginBottom: 14}}>
                  <div className="row" style={{gap:10}}>
                    <div style={{width:42, height:42, borderRadius:10, background: i.color+"15", color: i.color, display:"flex", alignItems:"center", justifyContent:"center", fontWeight:800, fontSize:16, border: `1px solid ${i.color}33`}}>
                      {i.name[0]}
                    </div>
                    <div>
                      <div style={{fontWeight:700, fontSize: 14}}>{i.name}</div>
                      <div className="tiny muted">{i.cat}</div>
                    </div>
                  </div>
                  <div className={"switch " + (i.on?"on":"")}/>
                </div>
                <div className="row" style={{justifyContent:"space-between"}}>
                  <span className={"badge " + (i.on ? "success" : "muted")}><span className="dot"></span>{i.status}</span>
                  <span className="tiny muted">{i.last}</span>
                </div>
                {i.res > 0 && <div style={{marginTop: 10, fontSize: 12, color:"var(--ink-700)"}}>{i.res} reservas este mes</div>}
                <div className="row" style={{gap: 6, marginTop: 12}}>
                  <button className="btn ghost sm" style={{flex:1}}>Configurar</button>
                  {!i.on && <button className="btn primary sm" style={{flex:1}}>Conectar</button>}
                  {i.on && <button className="btn subtle sm">Sincronizar</button>}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      <div className="card">
        <div className="card-head">
          <div className="title">Bitácora de sincronización</div>
          <button className="btn ghost sm">Ver completa</button>
        </div>
        <table className="tbl">
          <thead><tr><th>Hora</th><th>Canal</th><th>Evento</th><th>Detalle</th><th>Estado</th></tr></thead>
          <tbody>
            {[
              ["10:42","Booking.com","availability.changed","Doble Superior · 23 may · 4→3", "ok"],
              ["10:38","Airbnb","reservation.created","Sofia Klein · APT-01 · 21–25 may", "ok"],
              ["10:34","Mercado Pago","payment.received","R-2841 · seña $32.850", "ok"],
              ["10:21","WhatsApp","message.received","+54 9 351 555-8821", "ok"],
              ["10:12","Expedia","ota.sync.completed","17 tarifas actualizadas", "ok"],
              ["09:58","Booking.com","reservation.cancelled","Sin penalidad", "warn"],
              ["09:42","Google Hotel","sync.skipped","Sin conexión configurada", "muted"],
            ].map((row, i) => (
              <tr key={i}>
                <td className="mono tiny">{row[0]}</td>
                <td>{row[1]}</td>
                <td className="mono tiny" style={{color:"var(--brand-mid)"}}>{row[2]}</td>
                <td className="muted">{row[3]}</td>
                <td><span className={"badge " + (row[4]==="ok"?"success": row[4]==="warn"?"warn":"muted")}><span className="dot"/></span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* HUESPEDES CRM */
function PageGuests() {
  const guests = [
    { n:"Martín Salgado", phone:"+54 9 351 555-2841", stays: 7, spend: 1860500, last: "May 2026", tags:["VIP","Pareja"], lang:"es", since:"2022", lifetime: "Top 5%"},
    { n:"Camila Fernández", phone:"+54 9 351 555-1209", stays: 3, spend: 532000, last: "May 2026", tags:["Familia","Niños"], lang:"es", since:"2024"},
    { n:"Sofia Klein", phone:"+49 152 555-0028", stays: 1, spend: 164800, last: "May 2026", tags:["Internacional"], lang:"de", since:"2026"},
    { n:"Beatriz Lima", phone:"+55 21 555-2210", stays: 2, spend: 248000, last: "Mar 2026", tags:["Pareja"], lang:"pt", since:"2024"},
    { n:"Lucas Patiño", phone:"+54 9 11 555-9981", stays: 4, spend: 924000, last: "May 2026", tags:["Familia","Mascotas"], lang:"es", since:"2023"},
    { n:"Romina Aguirre", phone:"+54 9 351 555-8821", stays: 1, spend: 88400, last: "Feb 2026", tags:["Mascotas","Pareja"], lang:"es", since:"2026"},
  ];

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Huéspedes y CRM</h1>
          <div className="lede">Base unificada de huéspedes · segmentación · remarketing automático</div>
        </div>
        <div className="actions">
          <button className="btn ghost"><Icon name="download" size={14}/>Exportar</button>
          <button className="btn primary"><Icon name="plus" size={14}/>Nueva ficha</button>
        </div>
      </div>

      <div className="grid grid-4" style={{marginBottom: 16}}>
        <KCard icon="users" lbl="Huéspedes únicos" v="2.184" d="▲ 124 este mes" up/>
        <KCard icon="star" lbl="Recurrentes" v="38%" d="▲ 4 pts" up/>
        <KCard icon="money" lbl="LTV promedio" v={fmtMoney(284000)} d="▲ 9%" up/>
        <KCard icon="bell" lbl="Cumpleaños este mes" v="14" d="Activar campaña →"/>
      </div>

      <div className="card">
        <div className="card-head">
          <div className="row" style={{gap:6, flexWrap:"wrap"}}>
            <button className="chip on">Todos · 2.184</button>
            <button className="chip">VIP · 47</button>
            <button className="chip">Recurrentes · 824</button>
            <button className="chip">Internacionales · 318</button>
            <button className="chip">Familias · 1.142</button>
            <button className="chip">Con mascotas · 188</button>
            <button className="chip">Recuperables · 92</button>
          </div>
          <button className="btn ghost sm"><Icon name="sparkle" size={13}/>Segmento IA</button>
        </div>
        <table className="tbl">
          <thead><tr>
            <th>Huésped</th><th>Estadías</th><th>Gasto total</th><th>Última visita</th><th>Idioma</th><th>Segmentos</th><th></th>
          </tr></thead>
          <tbody>
            {guests.map(g => (
              <tr key={g.n} className="row-click">
                <td>
                  <div className="row">
                    <div className="av" style={{background: g.tags.includes("VIP") ? "#a04ac9" : "#1aa6a8"}}>{g.n.split(" ").map(x=>x[0]).slice(0,2).join("")}</div>
                    <div>
                      <div style={{fontWeight:600}}>{g.n} {g.tags.includes("VIP") && <span className="badge purple" style={{marginLeft:4}}>VIP</span>}</div>
                      <div className="tiny muted">{g.phone}</div>
                    </div>
                  </div>
                </td>
                <td>{g.stays}</td>
                <td style={{fontWeight:600}}>{fmtMoney(g.spend)}</td>
                <td>{g.last}</td>
                <td><LangFlag lang={g.lang}/> {g.lang.toUpperCase()}</td>
                <td>
                  <div className="row" style={{gap:4, flexWrap:"wrap"}}>
                    {g.tags.map(t => <span key={t} className="badge muted">{t}</span>)}
                  </div>
                </td>
                <td>
                  <div className="row" style={{gap:6}}>
                    <button className="btn subtle sm"><Icon name="chat" size={12}/></button>
                    <button className="btn subtle sm">Ver</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* SUPER ADMIN GOODAPPS */
function PageSuperAdmin() {
  const tenants = [
    { n:"Hotel Sierras del Sol", loc:"Villa Gral Belgrano · AR", plan:"Premium", units:18, conv:284, msg:3812, status:"Activo", color:"#27c279"},
    { n:"Cabañas El Aljibe", loc:"Mina Clavero · AR", plan:"Pro", units:8, conv:142, msg:1280, status:"Activo", color:"#1aa6a8"},
    { n:"Posada Los Alerces", loc:"Bariloche · AR", plan:"Premium", units:14, conv:312, msg:4218, status:"Activo", color:"#1b6fa8"},
    { n:"Hosteria del Sur", loc:"El Calafate · AR", plan:"Pro", units:22, conv:198, msg:2210, status:"Activo", color:"#0e3a6c"},
    { n:"Aparts Centro Mendoza", loc:"Mendoza · AR", plan:"Básico", units:6, conv:84, msg:520, status:"Onboarding", color:"#d97706"},
    { n:"Estancia La Margarita", loc:"Tandil · AR", plan:"Pro", units:11, conv:78, msg:912, status:"Pausado", color:"#a04ac9"},
    { n:"Pousada Florianópolis", loc:"Florianópolis · BR", plan:"Premium", units:16, conv:220, msg:2840, status:"Activo", color:"#16a364"},
  ];
  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Super Admin · GoodApps</h1>
          <div className="lede">Gestión multitenant · planes · facturación · salud del sistema</div>
        </div>
        <div className="actions">
          <button className="btn ghost"><Icon name="cog" size={14}/>Feature flags</button>
          <button className="btn primary"><Icon name="plus" size={14}/>Alta de tenant</button>
        </div>
      </div>

      <div className="grid grid-4" style={{marginBottom:16}}>
        <KCard icon="house" lbl="Tenants activos" v="48" d="▲ 6 este mes" up/>
        <KCard icon="bed" lbl="Unidades gestionadas" v="612" d="↗ 4.218 reservas/mes" up/>
        <KCard icon="bot" lbl="Mensajes IA (mes)" v="184.620" d="$2.4M MRR estimado" up/>
        <KCard icon="shield" lbl="Salud del sistema" v="99,97%" d="0 incidentes" up/>
      </div>

      <div className="grid" style={{gridTemplateColumns:"1.8fr 1fr", gap:16, marginBottom:16}}>
        <div className="card">
          <div className="card-head">
            <div className="title">Tenants</div>
            <div className="row" style={{gap:6}}>
              <button className="chip on">Todos</button>
              <button className="chip">Activos</button>
              <button className="chip">Onboarding</button>
              <button className="chip">Pausados</button>
            </div>
          </div>
          <table className="tbl">
            <thead><tr><th>Alojamiento</th><th>Plan</th><th>Unidades</th><th>Conv. mes</th><th>Msg IA</th><th>Estado</th><th></th></tr></thead>
            <tbody>
              {tenants.map(t => (
                <tr key={t.n} className="row-click">
                  <td>
                    <div className="row">
                      <div className="av" style={{background: t.color}}>{t.n.split(" ").map(x=>x[0]).slice(0,2).join("")}</div>
                      <div>
                        <div style={{fontWeight:600}}>{t.n}</div>
                        <div className="tiny muted">{t.loc}</div>
                      </div>
                    </div>
                  </td>
                  <td><span className={"badge " + (t.plan==="Premium"?"brand":t.plan==="Pro"?"teal":"muted")}>{t.plan}</span></td>
                  <td>{t.units}</td>
                  <td>{t.conv}</td>
                  <td className="mono tiny">{fmtNum(t.msg)}</td>
                  <td><span className={"badge " + (t.status==="Activo"?"success":t.status==="Onboarding"?"warn":"muted")}><span className="dot"/>{t.status}</span></td>
                  <td><button className="btn subtle sm">Abrir</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="col" style={{gap:16}}>
          <div className="card">
            <div className="card-head"><div className="title">Planes SaaS</div></div>
            <div className="card-body col" style={{gap:10}}>
              {[
                {n:"Básico", p:"USD 39", d:"Motor + panel · hasta 10 unidades", n2: 12, c:"#a8b8cc"},
                {n:"Pro", p:"USD 89", d:"Agrega WhatsApp IA, gerencia y CRM", n2: 24, c:"#1aa6a8"},
                {n:"Premium", p:"USD 149", d:"Integraciones OTA, multi-establecimiento, API", n2: 12, c:"#27c279"},
              ].map(p => (
                <div key={p.n} className="row" style={{padding:12, border:"1px solid var(--ink-200)", borderRadius:10, gap:10}}>
                  <div style={{width:6, alignSelf:"stretch", borderRadius: 3, background: p.c}}/>
                  <div style={{flex:1}}>
                    <div className="row" style={{justifyContent:"space-between"}}>
                      <div style={{fontWeight:700}}>{p.n}</div>
                      <div style={{fontWeight:700}}>{p.p}<span className="tiny muted">/mes</span></div>
                    </div>
                    <div className="tiny muted">{p.d}</div>
                    <div className="tiny" style={{marginTop:4}}><b>{p.n2}</b> tenants activos</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <div className="card-head"><div className="title">Salud técnica</div><span className="badge success"><span className="dot"></span>Operacional</span></div>
            <div className="card-body col" style={{gap:8}}>
              {[
                ["API motor de reservas", "ok"],
                ["Sincronización OTAs", "ok"],
                ["WhatsApp Business API", "ok"],
                ["Procesador IA", "ok"],
                ["Pagos · MercadoPago", "ok"],
                ["Pagos · Stripe", "warn"],
                ["Backups (diarios)", "ok"],
              ].map(([s, st]) => (
                <div key={s} className="row" style={{justifyContent:"space-between", fontSize:12.5}}>
                  <div>{s}</div>
                  <span className={"badge " + (st==="ok"?"success":"warn")}><span className="dot"/>{st === "ok" ? "100%" : "94%"}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* CONFIGURACIÓN */
function PageSettings() {
  const [tab, setTab] = React.useState("General");
  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Configuración</h1>
          <div className="lede">Datos del establecimiento, marca, equipo, pagos, multiidioma y multimoneda</div>
        </div>
      </div>

      <div className="tabs">
        {["General","Marca y dominio","Equipo y permisos","Idiomas y monedas","Pagos","Políticas","Webhooks y API","Facturación"].map(t => (
          <button key={t} className={tab===t?"active":""} onClick={()=>setTab(t)}>{t}</button>
        ))}
      </div>

      {tab === "General" && <SettingsGeneral/>}
      {tab === "Marca y dominio" && <SettingsBrand/>}
      {tab === "Equipo y permisos" && <SettingsTeam/>}
      {tab === "Idiomas y monedas" && <SettingsI18n/>}
      {tab === "Pagos" && <SettingsPayments/>}
      {tab === "Políticas" && <SettingsPolicies/>}
      {tab === "Webhooks y API" && <SettingsAPI/>}
      {tab === "Facturación" && <SettingsBilling/>}
    </div>
  );
}

function SettingsGeneral() {
  return (
    <div className="grid grid-2" style={{gap:16}}>
      <div className="card">
        <div className="card-head"><div className="title">Datos del establecimiento</div></div>
        <div className="card-body col" style={{gap:12}}>
          <div className="field"><label>Nombre comercial</label><input className="input" defaultValue="Hotel Sierras del Sol"/></div>
          <div className="field"><label>Razón social</label><input className="input" defaultValue="Sierras del Sol SAS"/></div>
          <div className="field"><label>CUIT</label><input className="input" defaultValue="30-71284956-2"/></div>
          <div className="row" style={{gap:10}}>
            <div className="field" style={{flex:1}}><label>Tipo</label><select className="select"><option>Hotel boutique</option><option>Cabañas</option><option>Apart</option><option>Hostería</option></select></div>
            <div className="field" style={{flex:1}}><label>Categoría</label><select className="select"><option>4 estrellas</option><option>3 estrellas</option><option>Sin categoría</option></select></div>
          </div>
          <div className="field"><label>Descripción corta</label><textarea className="textarea" defaultValue="Hotel boutique en las sierras de Córdoba con 18 unidades, pileta climatizada y experiencias gastronómicas regionales."/></div>
        </div>
      </div>
      <div className="card">
        <div className="card-head"><div className="title">Ubicación y contacto</div></div>
        <div className="card-body col" style={{gap:12}}>
          <div className="ph-img" style={{height: 160}}><div className="lbl">Mapa interactivo — pin del hotel</div></div>
          <div className="row" style={{gap:10}}>
            <div className="field" style={{flex:1}}><label>País</label><select className="select"><option>Argentina</option><option>Brasil</option><option>Chile</option><option>Uruguay</option></select></div>
            <div className="field" style={{flex:1}}><label>Provincia</label><select className="select"><option>Córdoba</option></select></div>
          </div>
          <div className="field"><label>Ciudad / dirección</label><input className="input" defaultValue="Av. de las Sierras 1184, Villa General Belgrano"/></div>
          <div className="row" style={{gap:10}}>
            <div className="field" style={{flex:1}}><label>Teléfono</label><input className="input" defaultValue="+54 3546 461-2840"/></div>
            <div className="field" style={{flex:1}}><label>WhatsApp</label><input className="input" defaultValue="+54 9 351 555-7700"/></div>
          </div>
          <div className="field"><label>Email reservas</label><input className="input" defaultValue="reservas@sierrasdelsol.com.ar"/></div>
        </div>
      </div>
    </div>
  );
}

function SettingsBrand() {
  return (
    <div className="grid grid-2" style={{gap:16}}>
      <div className="card">
        <div className="card-head"><div className="title">Marca</div></div>
        <div className="card-body col" style={{gap:14}}>
          <div className="field">
            <label>Logo</label>
            <div className="row" style={{gap:12}}>
              <div className="ph-img" style={{width: 80, height: 80, borderRadius: 14}}><div className="lbl" style={{fontSize:10}}>Logo</div></div>
              <button className="btn ghost"><Icon name="upload" size={13}/>Subir nuevo</button>
            </div>
          </div>
          <div className="field">
            <label>Color de marca primario</label>
            <div className="row" style={{gap:8}}>
              {["#0e3a6c","#1b6fa8","#1aa6a8","#27c279","#b78848","#a04ac9"].map(c => (
                <div key={c} style={{width:32, height:32, borderRadius:10, background: c, cursor:"pointer", border: c==="#1aa6a8" ? "3px solid var(--ink-900)" : "1px solid var(--ink-200)"}}/>
              ))}
            </div>
          </div>
          <div className="field"><label>Frase comercial destacada</label><input className="input" defaultValue="Mejor precio reservando directo"/></div>
          <div className="field"><label>Mensaje de bienvenida</label><input className="input" defaultValue="Vive las sierras de Córdoba como nunca antes"/></div>
        </div>
      </div>
      <div className="card">
        <div className="card-head"><div className="title">Dominio público</div></div>
        <div className="card-body col" style={{gap:14}}>
          <div className="field">
            <label>Subdominio AlojaMax</label>
            <div className="row" style={{gap:6}}>
              <input className="input" defaultValue="sierras-del-sol" style={{flex:1}}/>
              <div style={{padding:"9px 12px", background:"var(--ink-100)", borderRadius: 9, fontSize:13, color:"var(--ink-700)"}}>.alojamax.com</div>
            </div>
          </div>
          <div className="field">
            <label>Dominio propio</label>
            <input className="input" defaultValue="reservas.sierrasdelsol.com.ar"/>
            <div className="tiny muted">DNS configurado correctamente ✓</div>
          </div>
          <div className="field">
            <label>SEO — título</label>
            <input className="input" defaultValue="Hotel Sierras del Sol · Villa General Belgrano"/>
          </div>
          <div className="field">
            <label>SEO — descripción</label>
            <textarea className="textarea" defaultValue="Hotel boutique en Villa General Belgrano, Córdoba. Reservá directo y obtené el mejor precio."/>
          </div>
        </div>
      </div>
    </div>
  );
}

function SettingsTeam() {
  const team = [
    { n: "Luciana Pereyra", rol:"Administradora", mail:"luciana@sierrasdelsol.com.ar", color:"#b78848"},
    { n: "Federico Cosso", rol:"Gerente", mail:"federico@sierrasdelsol.com.ar", color:"#1aa6a8"},
    { n: "Diego Caputo", rol:"Operador de reservas", mail:"diego@sierrasdelsol.com.ar", color:"#1b6fa8"},
    { n: "Yamila Suárez", rol:"Recepción", mail:"recepcion@sierrasdelsol.com.ar", color:"#a04ac9"},
    { n: "Pablo Riveros", rol:"Encargado actividades", mail:"actividades@sierrasdelsol.com.ar", color:"#d97706"},
    { n: "Estudio Núñez", rol:"Solo lectura · Contador", mail:"contador@estudionunez.com", color:"#7a8fa8"},
  ];
  return (
    <div className="card">
      <div className="card-head">
        <div className="title">Equipo</div>
        <button className="btn primary sm"><Icon name="plus" size={13}/>Invitar usuario</button>
      </div>
      <table className="tbl">
        <thead><tr><th>Usuario</th><th>Rol</th><th>Permisos</th><th>Último acceso</th><th>2FA</th><th></th></tr></thead>
        <tbody>
          {team.map(u => (
            <tr key={u.mail}>
              <td>
                <div className="row">
                  <div className="av" style={{background: u.color}}>{u.n.split(" ").map(x=>x[0]).slice(0,2).join("")}</div>
                  <div>
                    <div style={{fontWeight:600}}>{u.n}</div>
                    <div className="tiny muted">{u.mail}</div>
                  </div>
                </div>
              </td>
              <td><span className="badge brand">{u.rol}</span></td>
              <td className="tiny muted">{u.rol === "Administradora" ? "Acceso total" : u.rol === "Gerente" ? "Lectura + Reportes + Tarifas" : u.rol === "Recepción" ? "Reservas + Calendario" : "Personalizado"}</td>
              <td className="tiny muted">hace 12 min</td>
              <td>{Math.random() > 0.3 ? <span className="badge success">ON</span> : <span className="badge muted">OFF</span>}</td>
              <td><button className="btn subtle sm">Editar</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function SettingsI18n() {
  return (
    <div className="grid grid-2" style={{gap:16}}>
      <div className="card">
        <div className="card-head"><div className="title">Idiomas</div></div>
        <div className="card-body col" style={{gap:10}}>
          {[
            { f:"🇦🇷", n:"Español", c:"es", on:true, def: true},
            { f:"🇺🇸", n:"Inglés", c:"en", on:true},
            { f:"🇧🇷", n:"Portugués", c:"pt", on:true},
            { f:"🇩🇪", n:"Alemán", c:"de", on:false},
            { f:"🇮🇹", n:"Italiano", c:"it", on:false},
            { f:"🇫🇷", n:"Francés", c:"fr", on:false},
          ].map(l => (
            <div key={l.c} className="row" style={{padding:10, border:"1px solid var(--ink-200)", borderRadius:10, background:"var(--paper)"}}>
              <div style={{fontSize:18}}>{l.f}</div>
              <div style={{flex:1, fontWeight:600, fontSize:13}}>{l.n} <span className="mono tiny muted">{l.c.toUpperCase()}</span></div>
              {l.def && <span className="badge brand">Por defecto</span>}
              <div className={"switch " + (l.on?"on":"")}/>
            </div>
          ))}
        </div>
      </div>
      <div className="card">
        <div className="card-head"><div className="title">Monedas</div></div>
        <div className="card-body col" style={{gap:10}}>
          {[
            ["AR$", "Peso argentino", true, true],
            ["US$", "Dólar estadounidense", true],
            ["R$",  "Real brasileño", true],
            ["€",   "Euro", false],
            ["CLP", "Peso chileno", false],
          ].map(([s, n, on, def]) => (
            <div key={s} className="row" style={{padding:10, border:"1px solid var(--ink-200)", borderRadius:10, background:"var(--paper)"}}>
              <div style={{width:34, fontWeight:800}}>{s}</div>
              <div style={{flex:1, fontSize:13}}>{n}</div>
              {def && <span className="badge brand">Principal</span>}
              <div className={"switch " + (on?"on":"")}/>
            </div>
          ))}
          <div style={{marginTop:6, padding:10, background:"var(--brand-grad-soft)", borderRadius: 10, fontSize: 12, lineHeight: 1.5}}>
            <b>💡 Conversión automática:</b> el motor muestra los precios en la moneda del huésped y registra la operación en AR$.
          </div>
        </div>
      </div>
    </div>
  );
}

function SettingsPayments() {
  return (
    <div className="grid grid-2" style={{gap:16}}>
      <div className="card">
        <div className="card-head"><div className="title">Métodos de pago aceptados</div></div>
        <div className="card-body col" style={{gap:10}}>
          {[
            {n:"Mercado Pago", d:"Tarjetas + Cuenta MP + Pago Fácil", on:true},
            {n:"Stripe", d:"Tarjetas internacionales", on:false},
            {n:"PayPal", d:"PayPal Express", on:false},
            {n:"Transferencia bancaria", d:"CBU/CVU manual", on:true},
            {n:"Efectivo en el hotel", d:"Pago al check-in", on:true},
          ].map(m => (
            <div key={m.n} className="row" style={{padding:12, border:"1px solid var(--ink-200)", borderRadius:10, background:"var(--paper)"}}>
              <div style={{flex:1}}>
                <div style={{fontWeight:600}}>{m.n}</div>
                <div className="tiny muted">{m.d}</div>
              </div>
              <div className={"switch " + (m.on?"on":"")}/>
            </div>
          ))}
        </div>
      </div>
      <div className="card">
        <div className="card-head"><div className="title">Reglas de seña y cobro</div></div>
        <div className="card-body col" style={{gap:12}}>
          <div className="field"><label>Seña requerida (%)</label><input className="input" defaultValue="30"/></div>
          <div className="field"><label>Saldo restante</label>
            <select className="select"><option>Cobrar al check-in</option><option>Cobrar 7 días antes</option><option>Cobrar al confirmar</option></select>
          </div>
          <div className="field"><label>Política de cancelación</label>
            <select className="select"><option>Flexible · cancelación gratis hasta 48hs antes</option><option>Moderada · cancelación gratis hasta 7 días antes</option><option>No reembolsable</option></select>
          </div>
          <div className="field"><label>Impuestos aplicados</label>
            <div className="row" style={{gap:6, flexWrap:"wrap"}}>
              <span className="chip on">IVA 21%</span>
              <span className="chip on">Impuesto turístico AR$ 1.500/noche</span>
              <span className="chip">+ Agregar</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SettingsPolicies() {
  return (
    <div className="grid grid-2" style={{gap:16}}>
      <div className="card">
        <div className="card-head"><div className="title">Horarios</div></div>
        <div className="card-body col" style={{gap:12}}>
          <div className="row" style={{gap:10}}>
            <div className="field" style={{flex:1}}><label>Check-in desde</label><input className="input" defaultValue="14:00"/></div>
            <div className="field" style={{flex:1}}><label>Check-out hasta</label><input className="input" defaultValue="11:00"/></div>
          </div>
          <div className="row" style={{gap:10}}>
            <div className="field" style={{flex:1}}><label>Early check-in</label><input className="input" defaultValue="$8.000"/></div>
            <div className="field" style={{flex:1}}><label>Late check-out</label><input className="input" defaultValue="$8.000"/></div>
          </div>
          <div className="field"><label>Horarios de atención</label><input className="input" defaultValue="Recepción 24 hs"/></div>
        </div>
      </div>
      <div className="card">
        <div className="card-head"><div className="title">Reglas del huésped</div></div>
        <div className="card-body col" style={{gap:10}}>
          {[
            ["Admite mascotas pequeñas", true],
            ["Apto fumadores en áreas exteriores", true],
            ["Apto eventos / fiestas", false],
            ["Política de ruido (22-08hs)", true],
            ["Solicita documento al check-in", true],
            ["Restricción de edad (menores con adulto)", true],
          ].map(([t, on]) => (
            <div key={t} className="row" style={{padding:10, border:"1px solid var(--ink-200)", borderRadius:10, background:"var(--paper)"}}>
              <div style={{flex:1, fontSize:13}}>{t}</div>
              <div className={"switch " + (on?"on":"")}/>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SettingsAPI() {
  return (
    <div className="grid grid-2" style={{gap:16}}>
      <div className="card">
        <div className="card-head"><div className="title">API key</div></div>
        <div className="card-body col" style={{gap:12}}>
          <div className="field">
            <label>API key pública</label>
            <div className="row" style={{gap:6}}>
              <input className="input mono" readOnly value="pk_live_4f8a7e9c2b1d3a5f8e9c2b1d"/>
              <button className="btn ghost sm">Copiar</button>
            </div>
          </div>
          <div className="field">
            <label>API key privada</label>
            <div className="row" style={{gap:6}}>
              <input className="input mono" readOnly value="sk_live_••••••••••••••••••••"/>
              <button className="btn ghost sm">Mostrar</button>
            </div>
          </div>
          <div style={{padding:10, background:"#fef6e9", borderRadius:10, fontSize: 12, border:"1px solid #f3d59a"}}>
            ⚠ Nunca compartas la clave privada por canales no seguros.
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-head"><div className="title">Webhooks</div><button className="btn primary sm"><Icon name="plus" size={13}/>Nuevo</button></div>
        <div className="card-body col" style={{gap:10}}>
          {[
            "reservation.created",
            "reservation.cancelled",
            "payment.received",
            "whatsapp.message.received",
            "ai.conversation.escalated",
            "ota.sync.completed",
          ].map(e => (
            <div key={e} className="row" style={{padding:8, border:"1px solid var(--ink-200)", borderRadius:8, background:"var(--paper)", gap: 8}}>
              <span className="mono tiny" style={{color:"var(--brand-mid)", fontWeight:700}}>{e}</span>
              <span className="mono tiny muted" style={{flex:1, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap"}}>→ https://api.sierrasdelsol.com.ar/wh</span>
              <span className="badge success"><span className="dot"/>OK</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SettingsBilling() {
  return (
    <div className="grid grid-2" style={{gap:16}}>
      <div className="card">
        <div className="card-head"><div className="title">Plan actual</div></div>
        <div className="card-body">
          <div className="row" style={{gap:10, marginBottom:14}}>
            <span className="badge brand" style={{fontSize:13, padding:"6px 12px"}}>Plan Premium</span>
            <span className="tiny muted">Facturado mensualmente</span>
          </div>
          <div style={{fontFamily:"var(--font-display)", fontSize: 36, fontWeight: 700}}>USD 149<span style={{fontSize:14, color:"var(--ink-500)", fontWeight: 500}}>/mes</span></div>
          <div className="col" style={{marginTop:14, gap:8}}>
            {["Hasta 50 unidades","WhatsApp Business API incluido","Integraciones OTA ilimitadas","Channel manager","Revenue insights con IA","API + Webhooks","Soporte prioritario 24/7"].map(f => (
              <div key={f} className="row" style={{gap:8, fontSize:13}}><Icon name="check" size={14} style={{color:"var(--brand-green)"}}/>{f}</div>
            ))}
          </div>
          <div className="row" style={{gap:8, marginTop:18}}>
            <button className="btn ghost" style={{flex:1}}>Cambiar plan</button>
            <button className="btn primary" style={{flex:1}}>Ver consumo</button>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-head"><div className="title">Consumo del mes</div></div>
        <div className="card-body col" style={{gap:12}}>
          <UsageRow lbl="Reservas procesadas" v="284" max="∞"/>
          <UsageRow lbl="Mensajes WhatsApp IA" v="3.812" max="10.000"/>
          <UsageRow lbl="Conversaciones activas" v="142" max="∞"/>
          <UsageRow lbl="Unidades publicadas" v="18" max="50"/>
          <UsageRow lbl="Llamadas API" v="84.218" max="∞"/>
        </div>
      </div>
    </div>
  );
}

function UsageRow({lbl, v, max}) {
  const ratio = max === "∞" ? 0.4 : parseInt(v.replace(/\./g,"")) / parseInt(max.replace(/\./g,""));
  return (
    <div>
      <div className="row" style={{justifyContent:"space-between", marginBottom:4}}>
        <div style={{fontSize:13}}>{lbl}</div>
        <div className="mono tiny" style={{fontWeight:600}}>{v} / {max}</div>
      </div>
      <div className="prog"><span style={{width: Math.min(ratio*100, 100)+"%"}}/></div>
    </div>
  );
}

window.PageReports = PageReports;
window.PageIntegrations = PageIntegrations;
window.PageGuests = PageGuests;
window.PageSuperAdmin = PageSuperAdmin;
window.PageSettings = PageSettings;
