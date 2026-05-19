/* Habitaciones, Tarifas, Actividades, Promociones, Huéspedes */
function PageRooms() {
  const D = window.AM_DATA;
  const [active, setActive] = React.useState(D.rooms[1].id);
  const room = D.rooms.find(r => r.id === active);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Habitaciones y unidades</h1>
          <div className="lede">{D.rooms.length} tipos · {D.rooms.reduce((a,r)=>a+r.units,0)} unidades en total</div>
        </div>
        <div className="actions">
          <button className="btn ghost"><Icon name="upload" size={14}/>Importar</button>
          <button className="btn primary"><Icon name="plus" size={14}/>Nuevo tipo</button>
        </div>
      </div>

      <div className="grid" style={{gridTemplateColumns:"320px 1fr", gap:16}}>
        <div className="col" style={{gap:10}}>
          {D.rooms.map(r => (
            <div key={r.id} onClick={()=>setActive(r.id)} className="card" style={{cursor:"pointer", border: active===r.id ? "2px solid var(--brand-mid)" : "1px solid var(--ink-200)", padding:0}}>
              <div className="ph-img" style={{height:120, borderRadius: "16px 16px 0 0"}}>
                <div className="lbl">Foto — {r.name}</div>
              </div>
              <div style={{padding: 12}}>
                <div className="row" style={{justifyContent:"space-between", marginBottom: 4}}>
                  <div style={{fontWeight:700, fontSize:14}}>{r.name}</div>
                  <span className="badge muted">{r.units}u</span>
                </div>
                <div className="tiny muted" style={{marginBottom:8}}>{r.type} · cap. {r.capacity} · {fmtMoney(r.base)} base</div>
                <div className="row" style={{gap: 8}}>
                  <div className="prog" style={{flex:1}}><span style={{width: r.occ + "%"}}/></div>
                  <span className="tiny mono" style={{fontWeight:600, color:"var(--ink-700)"}}>{r.occ}%</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="card">
          <div className="card-head">
            <div>
              <div className="title">{room.name}</div>
              <div className="sub">Código {room.id} · {room.units} unidades activas</div>
            </div>
            <div className="row" style={{gap:8}}>
              <button className="btn ghost sm"><Icon name="eye" size={13}/>Vista pública</button>
              <button className="btn primary sm"><Icon name="edit" size={13}/>Editar</button>
            </div>
          </div>
          <div className="card-body">
            <div className="grid" style={{gridTemplateColumns:"2fr 3fr", gap: 14}}>
              <div className="ph-img" style={{height: 240}}><div className="lbl">Foto principal — {room.name}</div></div>
              <div className="grid" style={{gridTemplateColumns:"1fr 1fr", gap:10}}>
                <div className="ph-img" style={{height: 115}}><div className="lbl">Detalle baño</div></div>
                <div className="ph-img" style={{height: 115}}><div className="lbl">Vista</div></div>
                <div className="ph-img" style={{height: 115}}><div className="lbl">Estar</div></div>
                <div className="ph-img" style={{height: 115}}><div className="lbl">Cama</div></div>
              </div>
            </div>

            <div className="grid grid-4" style={{marginTop: 16, gap:10}}>
              <Mini lbl="Capacidad" val={room.capacity + " huéspedes"}/>
              <Mini lbl="Camas" val="1 king + 1 sofá"/>
              <Mini lbl="Metros" val="32 m²"/>
              <Mini lbl="Vista" val="Sierras"/>
              <Mini lbl="Stock" val={room.units + " unidades"}/>
              <Mini lbl="Tarifa base" val={fmtMoney(room.base)} green/>
              <Mini lbl="Adultos máx." val="2"/>
              <Mini lbl="Niños máx." val="1"/>
            </div>

            <div style={{marginTop:18}}>
              <div className="title" style={{fontSize:13, fontWeight:700, marginBottom: 8}}>Amenities incluidos</div>
              <div className="row" style={{flexWrap:"wrap", gap:8}}>
                {["WiFi gratuito","Aire acondicionado","Calefacción","Frigobar","Caja fuerte","TV","Smart TV","Vista a montaña","Desayuno incluido","Baño privado","Toallas"].map(a => (
                  <span key={a} className="amenity-pill on"><Icon name="check" size={13} className="check"/>{a}</span>
                ))}
              </div>
            </div>

            <div className="grid grid-3" style={{marginTop:18, gap:10}}>
              <Toggle lbl="Admite mascotas" on={false}/>
              <Toggle lbl="Accesible" on={true}/>
              <Toggle lbl="Apto fumadores" on={false}/>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
function Mini({lbl, val, green}) {
  return (
    <div style={{padding:"10px 12px", border:"1px solid var(--ink-200)", borderRadius:10, background:"var(--paper)"}}>
      <div className="tiny muted">{lbl}</div>
      <div style={{fontSize:14, fontWeight:700, color: green ? "var(--brand-green)" : "var(--ink-900)"}}>{val}</div>
    </div>
  );
}
function Toggle({lbl, on: initial}) {
  const [on, setOn] = React.useState(initial);
  return (
    <div className="row" style={{padding:10, background:"var(--paper)", border:"1px solid var(--ink-200)", borderRadius: 10, gap:10}}>
      <div className={"switch " + (on?"on":"")} onClick={()=>setOn(!on)}/>
      <div style={{fontSize:13, fontWeight:500}}>{lbl}</div>
    </div>
  );
}

/* TARIFAS */
function PageRates() {
  const D = window.AM_DATA;
  const days = ["18","19","20","21","22","23","24","25","26","27","28","29","30","31"];
  const baseByDay = [28900,28900,28900,28900,32400,38600,38600,32400,28900,28900,28900,32400,38600,38600];
  const channels = [
    { name: "Directo", color: "#27c279", mul: 1.00 },
    { name: "Booking.com", color: "#0e3a6c", mul: 1.18 },
    { name: "Airbnb", color: "#1aa6a8", mul: 1.15 },
    { name: "Expedia", color: "#a04ac9", mul: 1.20 },
  ];

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Tarifas y disponibilidad</h1>
          <div className="lede">Vista mensual · ajustes en lote · sugerencias de revenue IA</div>
        </div>
        <div className="actions">
          <button className="btn ghost"><Icon name="sparkles" size={14}/>Sugerencias IA</button>
          <button className="btn primary"><Icon name="plus" size={14}/>Nuevo plan tarifario</button>
        </div>
      </div>

      <div className="grid grid-3" style={{marginBottom: 16}}>
        <div className="card kpi">
          <div className="lbl">ADR proyectado mayo</div>
          <div className="val">{fmtMoney(36720)}</div>
          <div className="delta up">▲ 4,1%</div>
        </div>
        <div className="card kpi">
          <div className="lbl">Ahorro estimado en comisiones</div>
          <div className="val" style={{color:"var(--brand-green)"}}>{fmtMoney(528400)}</div>
          <div className="delta up">▲ 22%</div>
        </div>
        <div className="card kpi">
          <div className="lbl">Sugerencias IA pendientes</div>
          <div className="val">7</div>
          <div className="delta" style={{color:"var(--ink-600)"}}>3 aceptadas hoy</div>
        </div>
      </div>

      <div className="card" style={{marginBottom: 16}}>
        <div className="card-head">
          <div>
            <div className="title">Doble Superior — tarifa diaria · Mayo</div>
            <div className="sub">Editá un valor para aplicar a todos los canales en cascada</div>
          </div>
          <div className="row" style={{gap: 6}}>
            <button className="chip on">Tarifa</button>
            <button className="chip">Disponibilidad</button>
            <button className="chip">Mín. noches</button>
            <button className="chip">Restricciones</button>
          </div>
        </div>
        <div style={{overflowX:"auto"}}>
          <table className="tbl">
            <thead>
              <tr>
                <th style={{minWidth:160}}>Canal</th>
                {days.map((d,i) => {
                  const date = new Date(2026,4,18+i);
                  const isWk = date.getDay() === 0 || date.getDay() === 6;
                  return <th key={d} style={{textAlign:"center", background: isWk ? "#fdf6e9":"var(--ink-50)"}}>{d}</th>;
                })}
              </tr>
            </thead>
            <tbody>
              {channels.map(ch => (
                <tr key={ch.name}>
                  <td>
                    <div className="row">
                      <div style={{width:8,height:8,borderRadius:2,background:ch.color}}/>
                      <div style={{fontWeight:600}}>{ch.name}</div>
                    </div>
                  </td>
                  {baseByDay.map((b, i) => {
                    const val = Math.round(b * ch.mul / 100) * 100;
                    return (
                      <td key={i} style={{textAlign:"center", padding:"6px 4px"}}>
                        <div style={{padding:"6px 4px", borderRadius: 6, fontSize: 11.5, fontWeight: 600, color:"var(--ink-800)", border:"1px solid transparent"}}>
                          {(val/1000).toFixed(1)}k
                        </div>
                      </td>
                    );
                  })}
                </tr>
              ))}
              <tr style={{background:"#fafcfe"}}>
                <td><span className="badge teal"><Icon name="sparkle" size={11}/>IA sugiere</span></td>
                {baseByDay.map((b,i)=> {
                  const sugg = i >= 3 && i <= 5;
                  return <td key={i} style={{textAlign:"center", color:"var(--brand-mid)", fontWeight:700, fontSize:11.5}}>{sugg ? "+9%": "—"}</td>;
                })}
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid" style={{gridTemplateColumns: "1fr 1fr", gap:16}}>
        <div className="card">
          <div className="card-head"><div className="title">Planes tarifarios</div><button className="btn ghost sm"><Icon name="plus" size={12}/>Agregar</button></div>
          <div className="card-body col" style={{gap: 10}}>
            {[
              {n: "Flexible", d:"Cancelación gratis hasta 48hs", m:"+0%", on:true},
              {n: "No reembolsable", d:"Sin reembolso · pago inmediato", m:"-12%", on:true},
              {n: "Con desayuno", d:"Incluye desayuno buffet", m:"+8%", on:true},
              {n: "Media pensión", d:"Desayuno + cena", m:"+22%", on:true},
              {n: "Estadía larga", d:"Mínimo 5 noches", m:"-15%", on:false},
            ].map(p => (
              <div key={p.n} className="row" style={{padding: 12, border:"1px solid var(--ink-200)", borderRadius: 10, background: "var(--paper)"}}>
                <div style={{flex:1}}>
                  <div style={{fontWeight:600, fontSize:13.5}}>{p.n}</div>
                  <div className="tiny muted">{p.d}</div>
                </div>
                <span className="badge brand">{p.m}</span>
                <div className={"switch " + (p.on?"on":"")}/>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="card-head"><div className="title">Promociones activas</div><button className="btn ghost sm"><Icon name="plus" size={12}/>Crear</button></div>
          <div className="card-body col" style={{gap: 10}}>
            {[
              {n:"Reserva anticipada 30+", d:"15% off reservando con 30+ días", code:"EARLY15", uses: 184, on:true, color:"#27c279"},
              {n:"Última semana de mayo", d:"Última hora · -12%", code:"MAYO12", uses: 38, on:true, color:"#d97706"},
              {n:"Pack Cabaña + Spa", d:"Estadía 3+ noches + día de spa", code:"SPA3N", uses: 22, on:true, color:"#1aa6a8"},
              {n:"Familias con niños", d:"Cabalgata gratis para chicos", code:"FAMKIDS", uses: 11, on:false, color:"#a04ac9"},
            ].map(p => (
              <div key={p.code} className="row" style={{padding: 12, border:"1px solid var(--ink-200)", borderRadius: 10, background:"var(--paper)"}}>
                <div style={{width: 8, alignSelf:"stretch", borderRadius: 4, background: p.color}}/>
                <div style={{flex:1}}>
                  <div style={{fontWeight:600, fontSize:13.5}}>{p.n}</div>
                  <div className="tiny muted">{p.d}</div>
                </div>
                <div className="col" style={{gap:2, alignItems:"flex-end"}}>
                  <span className="mono tiny" style={{color:"var(--ink-700)", fontWeight:700}}>{p.code}</span>
                  <span className="tiny muted">{p.uses} usos</span>
                </div>
                <div className={"switch " + (p.on?"on":"")}/>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ACTIVIDADES */
function PageActivities() {
  const D = window.AM_DATA;
  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Actividades adicionales</h1>
          <div className="lede">Vendé experiencias como extras de la reserva — propias o de terceros</div>
        </div>
        <div className="actions">
          <button className="btn ghost"><Icon name="globe" size={14}/>Importar de Córdoba Turismo</button>
          <button className="btn primary"><Icon name="plus" size={14}/>Nueva actividad</button>
        </div>
      </div>

      <div className="grid grid-3" style={{marginBottom: 16}}>
        <div className="card kpi">
          <div className="lbl">Actividades vendidas mes</div>
          <div className="val">412</div>
          <div className="delta up">▲ 29% vs. abril</div>
        </div>
        <div className="card kpi">
          <div className="lbl">Ingreso por actividades</div>
          <div className="val">{fmtMoney(1284600)}</div>
          <div className="delta up">▲ 31%</div>
        </div>
        <div className="card kpi">
          <div className="lbl">Tasa de upselling</div>
          <div className="val">38%</div>
          <div className="delta" style={{color:"var(--ink-600)"}}>de reservas activan extras</div>
        </div>
      </div>

      <div className="grid" style={{gridTemplateColumns:"repeat(auto-fill, minmax(260px,1fr))", gap:14}}>
        {D.activities.map(a => (
          <div key={a.id} className="card" style={{padding:0, overflow:"hidden"}}>
            <div className="ph-img" style={{height: 140, borderRadius: "16px 16px 0 0"}}><div className="lbl">{a.img}</div></div>
            <div style={{padding:14}}>
              <div className="row" style={{justifyContent:"space-between", marginBottom: 6}}>
                <span className="badge brand">{a.category}</span>
                <span className="tiny muted">{a.duration}</span>
              </div>
              <div style={{fontWeight: 700, fontSize: 14.5, marginBottom:6}}>{a.name}</div>
              <div className="row" style={{justifyContent:"space-between"}}>
                <div>
                  <div className="tiny muted">desde</div>
                  <div style={{fontWeight: 700, fontSize: 16}}>{fmtMoney(a.price)}</div>
                </div>
                <div className="col" style={{alignItems:"flex-end", gap:4}}>
                  <span className="tiny muted">{a.sold} vendidas</span>
                  <div className={"switch on"}/>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* PROMOCIONES — reuse list (handled within Tarifas), simple landing */
function PagePromotions() {
  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Promociones</h1>
          <div className="lede">Códigos, descuentos por canal y campañas estacionales</div>
        </div>
        <div className="actions">
          <button className="btn primary"><Icon name="plus" size={14}/>Crear promoción</button>
        </div>
      </div>
      <div className="grid grid-2" style={{gap:16}}>
        {[
          {t:"Pre-temporada invierno", d:"Junio: -18% para reservas hechas antes del 31/05", reach:"Directo + Booking", res:48, color:"#0e3a6c"},
          {t:"Última hora — fin de semana", d:"Reservas dentro de 72hs con -10%", reach:"Directo + WhatsApp", res:23, color:"#d97706"},
          {t:"Pack Spa 3 noches", d:"3+ noches en cabaña: día de spa incluido", reach:"Directo", res:14, color:"#1aa6a8"},
          {t:"Niños gratis", d:"Hasta 2 niños sin cargo con 2 adultos", reach:"Directo + OTA", res:9, color:"#27c279"},
        ].map((p,i)=>(
          <div key={i} className="card" style={{padding:0, overflow:"hidden"}}>
            <div style={{height:8, background: p.color}}/>
            <div style={{padding: 18}}>
              <div className="row" style={{justifyContent:"space-between", marginBottom: 8}}>
                <span className="badge brand">{p.reach}</span>
                <span className="tiny muted">{p.res} reservas atribuidas</span>
              </div>
              <div style={{fontFamily:"var(--font-display)", fontSize: 20, fontWeight: 700, marginBottom:6}}>{p.t}</div>
              <div className="muted" style={{fontSize: 13}}>{p.d}</div>
              <div className="row" style={{marginTop:14, gap:6}}>
                <button className="btn subtle sm">Editar</button>
                <button className="btn ghost sm">Pausar</button>
                <button className="btn ghost sm" style={{marginLeft:"auto"}}>Ver desempeño <Icon name="arrow" size={12}/></button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

window.PageRooms = PageRooms;
window.PageRates = PageRates;
window.PageActivities = PageActivities;
window.PagePromotions = PagePromotions;
