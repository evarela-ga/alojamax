/* Home — operator dashboard */
const fmtMoney = n => new Intl.NumberFormat("es-AR", { style:"currency", currency:"ARS", maximumFractionDigits:0 }).format(n);
const fmtNum = n => new Intl.NumberFormat("es-AR").format(n);

const statusBadge = s => {
  const map = {
    confirmed: ["success", "Confirmada"],
    "checked-in": ["teal", "En curso"],
    "checked-out": ["muted", "Check-out"],
    pending: ["warn", "Pend. de pago"],
    pre: ["brand", "Pre-reserva"],
    cancelled: ["danger", "Cancelada"],
    noshow: ["danger", "No show"],
  };
  const [k, lbl] = map[s] || ["muted", s];
  return <span className={"badge " + k}><span className="dot"></span>{lbl}</span>;
};

function MiniBars({ data, alt }) {
  const max = Math.max(...data);
  return (
    <div className="bars">
      {data.map((v, i) => (
        <div key={i}>
          <div className={"bar " + (alt ? "alt":"")} style={{height: (v/max*100) + "%"}}/>
        </div>
      ))}
    </div>
  );
}

function Sparkline({ points, color = "#1aa6a8", h = 40 }) {
  const max = Math.max(...points), min = Math.min(...points);
  const w = 100;
  const path = points.map((p, i) => {
    const x = (i/(points.length-1)) * w;
    const y = h - ((p - min) / (max - min || 1)) * (h - 4) - 2;
    return `${i===0?"M":"L"}${x},${y}`;
  }).join(" ");
  return (
    <svg width="100%" height={h} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
      <defs>
        <linearGradient id={`sg-${color.replace("#","")}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={color} stopOpacity=".25"/><stop offset="1" stopColor={color} stopOpacity="0"/>
        </linearGradient>
      </defs>
      <path d={path + ` L${w},${h} L0,${h} Z`} fill={`url(#sg-${color.replace("#","")})`}/>
      <path d={path} fill="none" stroke={color} strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round"/>
    </svg>
  );
}

function Donut({ p, c = "#1b6fa8", label, sub }) {
  return (
    <div className="donut" style={{"--p": p, "--c": c}}>
      <div className="lbl-c">
        <div className="v">{label}</div>
        <div className="s">{sub}</div>
      </div>
    </div>
  );
}

function PageHome({ setRoute }) {
  const D = window.AM_DATA;
  const todayRes = D.reservations.filter(r => r.check === "2026-05-19");
  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Buen día, {D.user.name.split(" ")[0]} 👋</h1>
          <div className="lede">Miércoles, 19 de mayo · {D.tenant.location} · {D.kpis.todayCheckIn} llegadas y {D.kpis.todayCheckOut} salidas hoy</div>
        </div>
        <div className="actions">
          <button className="btn ghost"><Icon name="download" size={14}/>Exportar</button>
          <button className="btn dark" onClick={()=>setRoute("calendario")}><Icon name="cal" size={14}/>Ver calendario</button>
        </div>
      </div>

      <div className="grid grid-4" style={{marginBottom: 16}}>
        <div className="card kpi">
          <div className="lbl">Ocupación hoy</div>
          <div className="val">{D.kpis.occToday}%</div>
          <div className="delta up">▲ 6 pts vs. miércoles pasado</div>
          <div style={{marginTop:10}}><Sparkline points={[55,62,58,71,68,74,78]} color="#27c279"/></div>
        </div>
        <div className="card kpi">
          <div className="lbl">RevPAR mes</div>
          <div className="val">{fmtMoney(D.kpis.revpar)}</div>
          <div className="delta up">▲ 12,4%</div>
          <div style={{marginTop:10}}><Sparkline points={[22,25,28,26,30,28,31]} color="#1b6fa8"/></div>
        </div>
        <div className="card kpi">
          <div className="lbl">ADR</div>
          <div className="val">{fmtMoney(D.kpis.adr)}</div>
          <div className="delta up">▲ 4,1%</div>
          <div style={{marginTop:10}}><Sparkline points={[30,29,32,33,34,35,37]} color="#1aa6a8"/></div>
        </div>
        <div className="card kpi">
          <div className="lbl">Ingresos del mes</div>
          <div className="val">{fmtMoney(D.kpis.monthRevenue)}</div>
          <div className="delta up">▲ {D.kpis.monthRevenueDelta}%</div>
          <div style={{marginTop:10}}><Sparkline points={[40,52,48,60,72,78,84]} color="#0e3a6c"/></div>
        </div>
      </div>

      <div className="grid" style={{gridTemplateColumns: "1.6fr 1fr", gap:16, marginBottom: 16}}>
        <div className="card">
          <div className="card-head">
            <div>
              <div className="title">Movimientos de hoy</div>
              <div className="sub">Llegadas, salidas y reservas en curso</div>
            </div>
            <div className="row">
              <button className="chip on">Todos</button>
              <button className="chip">Check-in</button>
              <button className="chip">Check-out</button>
              <button className="chip">En curso</button>
            </div>
          </div>
          <table className="tbl">
            <thead><tr>
              <th>Huésped</th><th>Habitación</th><th>Check-in</th><th>Salida</th><th>Total</th><th>Canal</th><th>Estado</th><th></th>
            </tr></thead>
            <tbody>
              {todayRes.map(r => (
                <tr key={r.id} className="row-click" onClick={()=>{}}>
                  <td>
                    <div className="row">
                      <div className="av" style={{background: r.flags?.includes("VIP") ? "#a04ac9" : "#1b6fa8"}}>{r.guest.split(" ").map(x=>x[0]).slice(0,2).join("")}</div>
                      <div>
                        <div style={{fontWeight:600}}>{r.guest} {r.flags?.includes("VIP") && <span className="badge purple" style={{marginLeft:4}}>VIP</span>}</div>
                        <div className="tiny muted">{r.id} · {r.adults || 2} adultos {r.kids ? `+ ${r.kids} niños`:""}</div>
                      </div>
                    </div>
                  </td>
                  <td>{r.room}</td>
                  <td>{r.check.slice(8)}/{r.check.slice(5,7)}</td>
                  <td>{r.out.slice(8)}/{r.out.slice(5,7)}</td>
                  <td style={{fontWeight:600}}>{fmtMoney(r.total)}</td>
                  <td><span className="badge muted">{r.channel}</span></td>
                  <td>{statusBadge(r.status)}</td>
                  <td><button className="btn subtle sm"><Icon name="chev" size={12} style={{transform:"rotate(-90deg)"}}/></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="card">
          <div className="card-head"><div className="title">Estado operativo</div></div>
          <div className="card-body col" style={{gap: 14}}>
            <OpStatus icon="chat" lbl="Consultas sin responder" v={D.kpis.unread} sub="WhatsApp + Web" color="#d97706"/>
            <OpStatus icon="user" lbl="Check-ins pendientes" v={D.kpis.todayCheckIn} sub="Hoy" color="#1b6fa8"/>
            <OpStatus icon="arrow" lbl="Check-outs pendientes" v={D.kpis.todayCheckOut} sub="Hoy antes 11hs" color="#0e3a6c"/>
            <OpStatus icon="wallet" lbl="Pagos pendientes" v={3} sub="Total: $89.400" color="#d97706"/>
            <OpStatus icon="shield" lbl="Pre-reservas a confirmar" v={4} sub="Vencen en 24h" color="#a04ac9"/>
            <OpStatus icon="bell" lbl="Alertas de overbooking" v={0} sub="Todo en orden" color="#16a364" ok/>
            <button className="btn ghost" style={{justifyContent:"center"}} onClick={()=>setRoute("conversaciones")}>Ver bandeja de conversaciones <Icon name="arrow" size={14}/></button>
          </div>
        </div>
      </div>

      <div className="grid" style={{gridTemplateColumns:"1fr 1fr 1fr", gap:16, marginBottom:16}}>
        <div className="card">
          <div className="card-head"><div className="title">Ocupación próximos 7 días</div></div>
          <div className="card-body">
            <MiniBars data={[68, 74, 78, 88, 95, 92, 70]} />
            <div className="bars" style={{height:"auto", marginTop:6}}>
              {["Mié","Jue","Vie","Sáb","Dom","Lun","Mar"].map((d,i) => (
                <div key={i} className="lbl">{d}</div>
              ))}
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card-head"><div className="title">Canales (este mes)</div></div>
          <div className="card-body row" style={{justifyContent:"space-around", padding: 20}}>
            <Donut p={62} c="#27c279" label="62%" sub="Directo"/>
            <div className="col" style={{gap:10, alignSelf:"center"}}>
              <ChLeg c="#27c279" lbl="Directo" v="62%"/>
              <ChLeg c="#1b6fa8" lbl="Booking" v="22%"/>
              <ChLeg c="#1aa6a8" lbl="Airbnb" v="9%"/>
              <ChLeg c="#a04ac9" lbl="Expedia" v="5%"/>
              <ChLeg c="#a8b8cc" lbl="Otros" v="2%"/>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card-head">
            <div>
              <div className="title">Top habitaciones</div>
              <div className="sub">Por ocupación, últimos 30 días</div>
            </div>
          </div>
          <div className="card-body col" style={{gap:10}}>
            {D.rooms.map(r => (
              <div key={r.id}>
                <div className="row" style={{justifyContent:"space-between", marginBottom: 4}}>
                  <div style={{fontSize:13, fontWeight:600}}>{r.name}</div>
                  <div className="mono tiny muted">{r.occ}%</div>
                </div>
                <div className="prog"><span style={{width: r.occ + "%"}}/></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card" style={{marginBottom: 16}}>
        <div className="card-head">
          <div>
            <div className="title row" style={{gap:6}}><Icon name="sparkles" size={16} style={{color:"#1aa6a8"}}/> Insights del agente IA</div>
            <div className="sub">Detectados en las últimas 24 hs</div>
          </div>
          <button className="btn ghost sm">Ver todos</button>
        </div>
        <div className="card-body grid grid-2">
          {D.insights.slice(0,4).map((it, i) => (
            <div className="insight" key={i}>
              <div className="ic-wrap"><Icon name="sparkle" size={16}/></div>
              <div>
                <div className="row" style={{gap:6, marginBottom: 4}}>
                  <span className="badge brand">{it.tag}</span>
                </div>
                <div style={{fontSize: 13, lineHeight:1.45}}>{it.text}</div>
                <button className="btn subtle sm" style={{marginTop:8}}>{it.action} <Icon name="arrow" size={12}/></button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ChLeg({c, lbl, v}) {
  return (
    <div className="row" style={{gap:8}}>
      <div style={{width:10, height:10, borderRadius: 3, background: c}}/>
      <div style={{fontSize:12.5, color:"var(--ink-800)", flex:1}}>{lbl}</div>
      <div className="mono tiny" style={{fontWeight:600}}>{v}</div>
    </div>
  );
}

function OpStatus({ icon, lbl, v, sub, color, ok }) {
  return (
    <div className="row" style={{gap:12}}>
      <div style={{width:34, height:34, borderRadius:10, background: color+"15", color, display:"flex", alignItems:"center", justifyContent:"center"}}>
        <Icon name={icon} size={16}/>
      </div>
      <div style={{flex:1}}>
        <div style={{fontSize:12.5, fontWeight: 600}}>{lbl}</div>
        <div className="tiny muted">{sub}</div>
      </div>
      <div style={{fontSize: 22, fontWeight:700, fontFamily: "var(--font-display)", color: ok ? "var(--ok)" : "var(--ink-900)"}}>{v}</div>
    </div>
  );
}

window.PageHome = PageHome;
window.statusBadge = statusBadge;
window.fmtMoney = fmtMoney;
window.fmtNum = fmtNum;
window.MiniBars = MiniBars;
window.Sparkline = Sparkline;
window.Donut = Donut;
window.ChLeg = ChLeg;
