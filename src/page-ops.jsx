/* Reservas list, calendar grid, rooms, rates, activities, promotions */
const { useState: useS_ops, useMemo: useM_ops } = React;

function PageReservas({ setRoute }) {
  const D = window.AM_DATA;
  const [filter, setFilter] = useS_ops("all");
  const [query, setQuery] = useS_ops("");

  const list = D.reservations.filter(r => {
    if (filter !== "all" && r.status !== filter) return false;
    if (query && !(r.guest + r.id + r.room).toLowerCase().includes(query.toLowerCase())) return false;
    return true;
  });

  const counts = {
    all: D.reservations.length,
    confirmed: D.reservations.filter(r=>r.status==="confirmed").length,
    "checked-in": D.reservations.filter(r=>r.status==="checked-in").length,
    pending: D.reservations.filter(r=>r.status==="pending").length,
    pre: D.reservations.filter(r=>r.status==="pre").length,
    cancelled: D.reservations.filter(r=>r.status==="cancelled").length,
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Reservas</h1>
          <div className="lede">{D.reservations.length} reservas — gestioná llegadas, salidas, pagos y modificaciones</div>
        </div>
        <div className="actions">
          <button className="btn ghost"><Icon name="download" size={14}/>Exportar CSV</button>
          <button className="btn primary"><Icon name="plus" size={14}/>Nueva reserva</button>
        </div>
      </div>

      <div className="card">
        <div className="card-head" style={{padding:"10px 14px"}}>
          <div className="row" style={{gap:6, flexWrap:"wrap"}}>
            {[
              ["all","Todas"],["confirmed","Confirmadas"],["checked-in","En curso"],
              ["pending","Pend. pago"],["pre","Pre-reservas"],["cancelled","Canceladas"]
            ].map(([k, lbl]) => (
              <button key={k} className={"chip " + (filter===k?"on":"")} onClick={()=>setFilter(k)}>
                {lbl} <span className="mono" style={{opacity:.6, marginLeft:2}}>{counts[k]}</span>
              </button>
            ))}
          </div>
          <div className="row" style={{gap:8}}>
            <div className="search" style={{padding:"5px 10px", background:"var(--ink-50)", border:"1px solid var(--ink-200)", borderRadius: 9, display:"flex", alignItems:"center", gap:6}}>
              <Icon name="search" size={13}/>
              <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Buscar..." style={{background:"transparent", border:"none", outline:"none", fontSize:12.5, width:160}}/>
            </div>
            <button className="btn ghost sm"><Icon name="filter" size={13}/>Filtros</button>
          </div>
        </div>
        <table className="tbl">
          <thead><tr>
            <th>ID</th><th>Huésped</th><th>Habitación</th><th>Check-in</th><th>Check-out</th><th>Noches</th><th>Total</th><th>Canal</th><th>Estado</th><th></th>
          </tr></thead>
          <tbody>
            {list.map(r => (
              <tr key={r.id} className="row-click">
                <td className="mono tiny" style={{color:"var(--ink-600)", fontWeight:600}}>{r.id}</td>
                <td>
                  <div className="row">
                    <div className="av" style={{background:"#1aa6a8"}}>{r.guest.split(" ").map(x=>x[0]).slice(0,2).join("")}</div>
                    <div>
                      <div style={{fontWeight:600}}>{r.guest}</div>
                      <div className="tiny muted">{r.phone}</div>
                    </div>
                  </div>
                </td>
                <td>{r.room}</td>
                <td>{r.check}</td>
                <td>{r.out}</td>
                <td>{r.nights}</td>
                <td style={{fontWeight:600}}>{fmtMoney(r.total)}</td>
                <td><span className="badge muted">{r.channel}</span></td>
                <td>{statusBadge(r.status)}</td>
                <td><button className="btn subtle sm">Ver</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* CALENDAR */
function PageCalendar() {
  const D = window.AM_DATA;
  const [view, setView] = useS_ops("Semana");
  const days = 14;
  const dayWidth = 64;
  const startDate = new Date("2026-05-18");

  // Build a flat list of unit rows (room name + unit number)
  const units = [];
  D.rooms.forEach(r => {
    for (let i=1; i<=r.units; i++) {
      units.push({ name: r.name, unit: `${r.id}-${String(i).padStart(2,"0")}`, type: r.type });
    }
  });

  // Place each reservation
  const resOn = units.reduce((m, u) => { m[u.unit] = []; return m; }, {});
  const sample = [
    { unit: "DBS-01", from: 0, len: 2, who: "Pedro Maidana", status: "pending" },
    { unit: "DBS-02", from: 1, len: 3, who: "Mariela Cosso", status: "confirmed" },
    { unit: "DBS-03", from: 4, len: 5, who: "G. Klein", status: "confirmed" },
    { unit: "DBS-05", from: 0, len: 1, who: "Bloqueo · pintura", status: "blocked" },
    { unit: "DBP-01", from: 1, len: 3, who: "Martín Salgado", status: "confirmed" },
    { unit: "DBP-02", from: 0, len: 1, who: "R. Iglesias", status: "checked-out" },
    { unit: "DBP-02", from: 3, len: 4, who: "Lugones · directo", status: "confirmed" },
    { unit: "DBP-03", from: 2, len: 5, who: "Tour Mendoza", status: "confirmed" },
    { unit: "DBP-04", from: 5, len: 2, who: "C. Bertero", status: "pending" },
    { unit: "FAM-01", from: 1, len: 2, who: "Familia Toledo", status: "pre" },
    { unit: "FAM-01", from: 4, len: 4, who: "Familia Cosentino", status: "confirmed" },
    { unit: "FAM-02", from: 1, len: 2, who: "Camila Fernández", status: "checked-in" },
    { unit: "FAM-03", from: 6, len: 5, who: "Empresa Aralcor", status: "confirmed" },
    { unit: "CAB-01", from: 2, len: 4, who: "Lucas Patiño", status: "confirmed" },
    { unit: "CAB-02", from: 5, len: 3, who: "H. Vidal · pre", status: "pre" },
    { unit: "CAB-03", from: 0, len: 6, who: "Familia Pérez · 6pax", status: "confirmed" },
    { unit: "CAB-04", from: 8, len: 5, who: "Excursión Vinos", status: "confirmed" },
    { unit: "APT-01", from: 3, len: 4, who: "Sofia Klein 🇩🇪", status: "confirmed" },
    { unit: "APT-02", from: 7, len: 4, who: "—", status: "blocked" },
  ];
  sample.forEach(r => resOn[r.unit] && resOn[r.unit].push(r));

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Calendario de ocupación</h1>
          <div className="lede">Vista por unidad · arrastrá para mover reservas · click para editar</div>
        </div>
        <div className="actions">
          <div className="row" style={{gap:0, background:"#fff", border:"1px solid var(--ink-200)", borderRadius: 10, padding: 3}}>
            {["Día","Semana","Mes"].map(v => (
              <button key={v} onClick={()=>setView(v)} className="btn sm" style={{background: view===v ? "var(--ink-900)" : "transparent", color: view===v ? "#fff":"var(--ink-700)"}}>{v}</button>
            ))}
          </div>
          <button className="btn ghost"><Icon name="plus" size={14}/>Bloquear</button>
          <button className="btn primary"><Icon name="plus" size={14}/>Nueva reserva</button>
        </div>
      </div>

      <div className="card" style={{overflow:"hidden"}}>
        <div className="card-head">
          <div className="row" style={{gap:10}}>
            <button className="btn subtle sm"><Icon name="chev" size={12} style={{transform:"rotate(90deg)"}}/></button>
            <div style={{fontWeight:700, fontSize:14}}>Mayo 2026 — semana del 18 al 31</div>
            <button className="btn subtle sm"><Icon name="chev" size={12} style={{transform:"rotate(-90deg)"}}/></button>
          </div>
          <div className="row" style={{gap:6}}>
            <Leg c="linear-gradient(135deg, #1b6fa8, #1aa6a8)" lbl="Confirmada"/>
            <Leg c="linear-gradient(135deg, #16a364, #27c279)" lbl="En curso"/>
            <Leg c="linear-gradient(135deg, #d97706, #f4a13f)" lbl="Pend. pago"/>
            <Leg c="repeating-linear-gradient(45deg, #4a6685 0, #4a6685 4px, #5a7695 4px, #5a7695 8px)" lbl="Bloqueada"/>
          </div>
        </div>
        <div className="cal" style={{gridTemplateColumns: `220px 1fr`}}>
          <div className="room-col">
            <div className="h">Unidad</div>
            {units.map(u => (
              <div key={u.unit} className="row">
                <div style={{flex:1}}>
                  <div style={{fontWeight:600, fontSize: 12.5}}>{u.name}</div>
                  <div className="tiny mono muted">{u.unit}</div>
                </div>
                <Icon name="drag" size={14} style={{color:"var(--ink-300)"}}/>
              </div>
            ))}
          </div>
          <div className="grid-col">
            <div className="inner" style={{gridTemplateColumns: `repeat(${days}, ${dayWidth}px)`, minWidth: days*dayWidth}}>
              <div className="h-row" style={{gridColumn: `1 / span ${days}`, gridTemplateColumns: `repeat(${days}, ${dayWidth}px)`}}>
                {Array.from({length: days}).map((_, i) => {
                  const d = new Date(startDate); d.setDate(d.getDate()+i);
                  const day = d.getDay();
                  const isWk = day === 0 || day === 6;
                  const dn = d.getDate();
                  const wk = ["Dom","Lun","Mar","Mié","Jue","Vie","Sáb"][day];
                  return <div key={i} className={"day-h h " + (isWk?"weekend":"")} style={{height:44}}><div className="tiny">{wk}</div><div className="num">{dn}</div></div>;
                })}
              </div>

              {units.map(u => (
                <div key={u.unit} style={{gridColumn: `1 / span ${days}`, display:"grid", gridTemplateColumns:`repeat(${days}, ${dayWidth}px)`, height: 48, borderBottom: "1px solid var(--ink-100)", position:"relative"}}>
                  {Array.from({length: days}).map((_, i) => {
                    const d = new Date(startDate); d.setDate(d.getDate()+i);
                    const isWk = d.getDay()===0||d.getDay()===6;
                    return <div key={i} className="day" style={{background: isWk ? "rgba(217,119,6,.04)" : "transparent"}}/>;
                  })}
                  {resOn[u.unit].map((r, i) => (
                    <div key={i} className={"res " + r.status} style={{
                      left: r.from*dayWidth + 4,
                      width: r.len*dayWidth - 8
                    }} title={r.who}>
                      {r.status !== "blocked" && <Icon name="user" size={11}/>}
                      <span>{r.who}</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
function Leg({ c, lbl }) {
  return (
    <div className="row" style={{gap:6, fontSize: 11.5, color: "var(--ink-600)"}}>
      <div style={{width:14, height:10, borderRadius:3, background: c}}/>{lbl}
    </div>
  );
}

window.PageReservas = PageReservas;
window.PageCalendar = PageCalendar;
