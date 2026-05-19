/* Public booking engine + booking flow + mobile views */

function PublicTopbar({ setRoute, dark }) {
  return (
    <div style={{position: dark ? "absolute" : "sticky", top:0, left:0, right:0, zIndex: 10, background: dark ? "transparent" : "rgba(255,255,255,.95)", backdropFilter:"blur(10px)", borderBottom: dark ? "1px solid rgba(255,255,255,.1)": "1px solid var(--ink-100)"}}>
      <div className="row" style={{maxWidth: 1280, margin:"0 auto", padding:"14px 28px", gap: 18, color: dark ? "#fff" : "var(--ink-900)"}}>
        <div className="row" style={{gap:10}}>
          <Brandmark size={28}/>
          <div>
            <div style={{fontFamily:"var(--font-display)", fontWeight:700, fontSize: 16}}>Hotel Sierras del Sol</div>
            <div style={{fontSize:11, opacity:.7}}>Villa General Belgrano · Córdoba</div>
          </div>
        </div>
        <div style={{flex:1}}/>
        <div className="row" style={{gap: 22, fontSize: 13.5, fontWeight: 500}}>
          <a>Habitaciones</a>
          <a>Actividades</a>
          <a>Servicios</a>
          <a>Galería</a>
          <a>Contacto</a>
        </div>
        <div className="row" style={{gap:8}}>
          <button className="btn ghost sm" style={dark ? {background:"rgba(255,255,255,.15)", border:"1px solid rgba(255,255,255,.25)", color:"#fff"} : {}}><Icon name="globe" size={13}/> ES</button>
          <button className="btn ghost sm" style={dark ? {background:"rgba(255,255,255,.15)", border:"1px solid rgba(255,255,255,.25)", color:"#fff"} : {}}>AR$</button>
          <button className="btn primary" onClick={()=>setRoute && setRoute("booking-flow")}>Reservar ahora</button>
          <button className="btn" style={{background:"#25d366", color:"#fff"}}><Icon name="chat" size={14}/>WhatsApp</button>
        </div>
      </div>
    </div>
  );
}

function PagePublic({ setRoute }) {
  return (
    <div className="public-page">
      <PublicTopbar setRoute={setRoute} dark/>

      <div className="public-hero">
        <div className="img">
          <div className="ph-lbl">Foto hero — vista panorámica del hotel</div>
          <div className="info-overlay">
            <div style={{maxWidth:1280, margin:"0 auto"}}>
              <div className="row" style={{gap:8, marginBottom:10}}>
                <span style={{background:"rgba(255,255,255,.18)", border:"1px solid rgba(255,255,255,.3)", padding:"3px 10px", borderRadius:999, fontSize:12, color:"#fff"}}><Icon name="star" size={11}/> 9,2 · 487 reseñas</span>
                <span style={{background:"rgba(255,255,255,.18)", border:"1px solid rgba(255,255,255,.3)", padding:"3px 10px", borderRadius:999, fontSize:12, color:"#fff"}}><Icon name="pin" size={11}/> Villa Gral. Belgrano</span>
                <span style={{background:"rgba(39,194,121,.95)", padding:"3px 10px", borderRadius:999, fontSize:12, color:"#fff", fontWeight:600}}>✦ Mejor precio reservando directo</span>
              </div>
              <h1 style={{fontFamily:"var(--font-display)", color:"#fff", fontSize: 56, fontWeight:700, letterSpacing:"-.02em", margin:"6px 0", maxWidth: 720, textWrap:"balance", lineHeight: 1.05}}>Vivir las sierras de Córdoba como nunca antes</h1>
              <div style={{color:"rgba(255,255,255,.92)", fontSize: 17, maxWidth: 560, marginBottom:18}}>Hotel boutique con 18 unidades, pileta climatizada, restaurante regional y experiencias para reconectar.</div>
            </div>
          </div>
        </div>
        <div style={{maxWidth: 1080, margin: "-50px auto 0", padding: "0 28px", position: "relative", zIndex: 5}}>
          <div className="card" style={{padding:0, borderRadius: 20, boxShadow:"var(--shadow-lg)"}}>
            <SearchBar setRoute={setRoute}/>
          </div>
        </div>
      </div>

      <div style={{maxWidth: 1280, margin: "60px auto", padding: "0 28px"}}>
        <div className="row" style={{justifyContent:"space-between", marginBottom: 20}}>
          <div>
            <div className="tiny" style={{color:"var(--brand-mid)", fontWeight:700, letterSpacing:".08em", textTransform:"uppercase"}}>Habitaciones</div>
            <h2 style={{fontFamily:"var(--font-display)", fontSize: 32, margin:"4px 0 0", letterSpacing:"-.015em"}}>5 opciones para todos los viajes</h2>
          </div>
          <div className="row" style={{gap:6}}>
            <span className="chip on">Todas</span>
            <span className="chip">Doble</span>
            <span className="chip">Familiar</span>
            <span className="chip">Cabañas</span>
            <span className="chip">Aparts</span>
          </div>
        </div>
        <div className="grid" style={{gridTemplateColumns:"repeat(auto-fill, minmax(280px, 1fr))", gap: 20}}>
          {window.AM_DATA.rooms.map((r,i) => (
            <PublicRoomCard key={r.id} r={r} setRoute={setRoute} feature={i===1}/>
          ))}
        </div>
      </div>

      <div style={{background:"var(--ink-50)", padding: "60px 0"}}>
        <div style={{maxWidth: 1280, margin: "0 auto", padding: "0 28px"}}>
          <div className="row" style={{justifyContent:"space-between", marginBottom: 20}}>
            <div>
              <div className="tiny" style={{color:"var(--brand-mid)", fontWeight:700, letterSpacing:".08em", textTransform:"uppercase"}}>Experiencias</div>
              <h2 style={{fontFamily:"var(--font-display)", fontSize: 32, margin:"4px 0 0", letterSpacing:"-.015em"}}>Actividades para sumar a tu estadía</h2>
            </div>
          </div>
          <div className="grid" style={{gridTemplateColumns:"repeat(auto-fill, minmax(220px, 1fr))", gap: 16}}>
            {window.AM_DATA.activities.slice(0,4).map(a => (
              <div key={a.id} className="card" style={{padding:0, overflow:"hidden"}}>
                <div className="ph-img" style={{height:160}}><div className="lbl">{a.img}</div></div>
                <div style={{padding:14}}>
                  <span className="badge brand">{a.category}</span>
                  <div style={{fontWeight:700, fontSize:14.5, marginTop: 8}}>{a.name}</div>
                  <div className="row" style={{justifyContent:"space-between", marginTop:8}}>
                    <span className="tiny muted">{a.duration}</span>
                    <div style={{fontWeight:700}}>{fmtMoney(a.price)}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{maxWidth: 1280, margin: "60px auto", padding: "0 28px"}}>
        <div className="grid grid-3" style={{gap: 16}}>
          {[
            {ic:"shield", t:"Pago 100% seguro", d:"Procesado por Mercado Pago y Stripe. Datos cifrados extremo a extremo."},
            {ic:"check", t:"Confirmación inmediata", d:"Recibís tu voucher por email y WhatsApp en segundos."},
            {ic:"gift", t:"Mejor precio directo", d:"Garantizado: si encontrás un precio menor en otro lado, lo igualamos."}
          ].map(b => (
            <div key={b.t} style={{padding: 22, background:"var(--paper)", borderRadius: 16, border:"1px solid var(--ink-200)"}}>
              <div style={{width:48, height:48, borderRadius: 12, background:"var(--brand-grad-soft)", color:"var(--brand-mid)", display:"flex", alignItems:"center", justifyContent:"center", marginBottom: 12}}>
                <Icon name={b.ic} size={22}/>
              </div>
              <div style={{fontWeight:700, fontSize: 16, marginBottom: 4}}>{b.t}</div>
              <div className="muted" style={{fontSize: 13.5}}>{b.d}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{background:"var(--ink-900)", color:"#fff", padding: "60px 28px 30px"}}>
        <div style={{maxWidth:1280, margin:"0 auto"}} className="grid" style={{gridTemplateColumns:"2fr 1fr 1fr 1fr", gap:30}}>
          <div>
            <Brandmark size={32}/>
            <div style={{fontFamily:"var(--font-display)", fontSize:18, fontWeight:700, marginTop:8}}>Hotel Sierras del Sol</div>
            <div className="tiny muted" style={{color:"var(--ink-400)"}}>Av. de las Sierras 1184, Villa Gral. Belgrano · Córdoba</div>
          </div>
          <div>
            <div style={{fontSize:12, fontWeight:700, marginBottom:10, color:"var(--ink-300)", textTransform:"uppercase", letterSpacing:".08em"}}>Hotel</div>
            <div className="col tiny" style={{color:"var(--ink-300)", gap:6}}>
              <a>Habitaciones</a><a>Actividades</a><a>Servicios</a><a>Galería</a>
            </div>
          </div>
          <div>
            <div style={{fontSize:12, fontWeight:700, marginBottom:10, color:"var(--ink-300)", textTransform:"uppercase", letterSpacing:".08em"}}>Contacto</div>
            <div className="col tiny" style={{color:"var(--ink-300)", gap:6}}>
              <a>+54 3546 461-2840</a><a>reservas@sierrasdelsol.com.ar</a><a>WhatsApp</a>
            </div>
          </div>
          <div style={{padding:16, background:"rgba(255,255,255,.05)", borderRadius:14}}>
            <div style={{fontSize:12, fontWeight:700, marginBottom:8, color:"var(--ink-300)"}}>HECHO CON</div>
            <div className="row" style={{gap:10}}>
              <Brandmark size={24}/>
              <div>
                <div style={{fontFamily:"var(--font-display)", fontWeight:700, fontSize:14}}>AlojaMax</div>
                <div className="tiny" style={{color:"var(--ink-400)"}}>by GoodApps</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SearchBar({ setRoute }) {
  return (
    <div className="row" style={{padding: 6}}>
      <SearchField lbl="Check-in" v="Sáb, 23 may"/>
      <SearchField lbl="Check-out" v="Lun, 25 may"/>
      <SearchField lbl="Huéspedes" v="2 adultos · 1 niño"/>
      <SearchField lbl="Habitaciones" v="1"/>
      <SearchField lbl="Código promocional" v="" placeholder="¿Tenés código?"/>
      <button className="btn primary" style={{margin:6, padding:"14px 22px"}} onClick={()=>setRoute && setRoute("booking-flow")}>
        <Icon name="search" size={14}/>Buscar disponibilidad
      </button>
    </div>
  );
}
function SearchField({lbl, v, placeholder}) {
  return (
    <div style={{flex:1, padding:"10px 14px", borderRight:"1px solid var(--ink-100)"}}>
      <div className="tiny" style={{fontWeight:700, color:"var(--ink-700)", textTransform:"uppercase", letterSpacing:".06em"}}>{lbl}</div>
      <div style={{fontSize:14, marginTop:2, color: v ? "var(--ink-900)" : "var(--ink-400)", fontWeight: v ? 600 : 400}}>{v || placeholder}</div>
    </div>
  );
}

function PublicRoomCard({r, setRoute, feature}) {
  return (
    <div className="card" style={{padding:0, overflow:"hidden", border: feature ? "2px solid var(--brand-teal)" : "1px solid var(--ink-200)", position:"relative"}}>
      {feature && <div style={{position:"absolute", top:14, left:14, zIndex: 2}}><span style={{background:"#fff", padding:"4px 10px", borderRadius:999, fontSize:11, fontWeight:700, color:"var(--brand-mid)"}}>★ El más elegido</span></div>}
      <div className="ph-img" style={{height:200, borderRadius:"16px 16px 0 0"}}><div className="lbl">{r.name}</div></div>
      <div style={{padding:18}}>
        <div className="row" style={{justifyContent:"space-between", marginBottom: 4}}>
          <div style={{fontFamily:"var(--font-display)", fontSize:18, fontWeight:700}}>{r.name}</div>
        </div>
        <div className="tiny muted">{r.type} · cap. {r.capacity} huéspedes</div>
        <div className="row" style={{flexWrap:"wrap", gap:6, margin:"12px 0"}}>
          {["WiFi","Aire acond.","Vista sierras","Desayuno"].map(a => <span key={a} className="badge muted">{a}</span>)}
        </div>
        <div className="row" style={{justifyContent:"space-between", alignItems:"flex-end", marginTop:10}}>
          <div>
            <div className="tiny muted">Desde</div>
            <div style={{fontFamily:"var(--font-display)", fontSize:22, fontWeight:700, color:"var(--ink-900)"}}>{fmtMoney(r.base)}<span style={{fontSize:12, color:"var(--ink-500)", fontWeight:500}}>/noche</span></div>
          </div>
          <button className="btn primary" onClick={()=>setRoute && setRoute("booking-flow")}>Reservar</button>
        </div>
      </div>
    </div>
  );
}

/* BOOKING FLOW */
function PageBookingFlow({ setRoute }) {
  const [step, setStep] = React.useState(1);
  const [room, setRoom] = React.useState("DBP");
  const [plan, setPlan] = React.useState("Con desayuno");
  const [extras, setExtras] = React.useState(new Set(["A2"]));
  const D = window.AM_DATA;
  const selectedRoom = D.rooms.find(r => r.id === room);
  const planPrices = { "Flexible": 0, "No reembolsable": -0.12, "Con desayuno": 0.08, "Media pensión": 0.22 };
  const nights = 2;
  const baseTotal = Math.round(selectedRoom.base * nights * (1 + planPrices[plan]));
  const extrasTotal = [...extras].reduce((a, id) => a + (D.activities.find(act => act.id === id)?.price || 0), 0);
  const tax = Math.round(baseTotal * 0.21);
  const total = baseTotal + extrasTotal + tax;
  const senia = Math.round(total * 0.3);

  return (
    <div className="public-page">
      <PublicTopbar setRoute={setRoute}/>

      <div style={{maxWidth: 1180, margin: "30px auto", padding: "0 28px"}}>
        <div className="step-rail">
          {["Buscar","Habitación","Tarifa y extras","Tus datos","Pago","Confirmación"].map((s, i) => (
            <div key={s} className={"step " + (step > i+1 ? "done" : "") + (step === i+1 ? "active" : "")}>
              <div className="num">{step > i+1 ? "✓" : i+1}</div>
              <div>
                <div className="lbl">{s}</div>
                <div className="sub">{i===1?"Doble Superior":i===2?plan:i===0?"23–25 may":""}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid" style={{gridTemplateColumns: step < 6 ? "1fr 360px" : "1fr", gap: 24}}>
          <div>
            {step === 1 && <BookingResults setStep={setStep} setRoom={setRoom} room={room}/>}
            {step === 2 && <BookingExtras plan={plan} setPlan={setPlan} extras={extras} setExtras={setExtras} selectedRoom={selectedRoom}/>}
            {step === 3 && <BookingData/>}
            {step === 4 && <BookingPayment senia={senia} total={total}/>}
            {step === 5 && <BookingConfirm setRoute={setRoute}/>}
          </div>
          {step < 5 && (
            <div>
              <div className="card" style={{position:"sticky", top:80}}>
                <div className="card-head"><div className="title">Resumen de la reserva</div></div>
                <div className="card-body col" style={{gap:14}}>
                  <div className="ph-img" style={{height:120}}><div className="lbl">{selectedRoom.name}</div></div>
                  <div>
                    <div style={{fontWeight:700, fontSize:14}}>{selectedRoom.name}</div>
                    <div className="tiny muted">Sáb 23 may → Lun 25 may · {nights} noches</div>
                    <div className="tiny muted">2 adultos · 1 niña · 1 mascota</div>
                  </div>
                  <div style={{borderTop:"1px dashed var(--ink-200)", paddingTop:14}}>
                    <SumRow lbl={`${nights} noches · ${plan}`} v={fmtMoney(baseTotal)}/>
                    {[...extras].map(id => {
                      const a = D.activities.find(act => act.id === id);
                      return <SumRow key={id} lbl={a.name} v={fmtMoney(a.price)}/>
                    })}
                    <SumRow lbl="Impuestos (21%)" v={fmtMoney(tax)} muted/>
                  </div>
                  <div style={{borderTop:"1px solid var(--ink-200)", paddingTop:14}}>
                    <SumRow lbl="Total" v={fmtMoney(total)} big/>
                    <SumRow lbl="Seña requerida (30%)" v={fmtMoney(senia)} brand/>
                    <SumRow lbl="Saldo al check-in" v={fmtMoney(total - senia)} muted/>
                  </div>
                  <div className="row" style={{padding:10, background:"#e3f7ed", borderRadius:10, fontSize: 12, gap:8}}>
                    <Icon name="shield" size={14} style={{color:"var(--ok)"}}/> Cancelación gratis hasta el 21/05
                  </div>
                  <button className="btn primary" style={{padding:"12px 14px"}} onClick={()=>setStep(s=>Math.min(5, s+1))}>
                    {step === 4 ? "Confirmar y pagar" : "Continuar"} <Icon name="arrow" size={13}/>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function SumRow({lbl, v, muted, big, brand}) {
  return (
    <div className="row" style={{justifyContent:"space-between", fontSize: big ? 16 : 13, color: muted ? "var(--ink-500)" : "var(--ink-900)", fontWeight: big ? 700 : (brand ? 700 : 500), marginBottom: 6}}>
      <div>{lbl}</div>
      <div style={{color: brand ? "var(--brand-mid)" : null}}>{v}</div>
    </div>
  );
}

function BookingResults({setStep, setRoom, room}) {
  const D = window.AM_DATA;
  return (
    <div className="col" style={{gap:14}}>
      <div className="row" style={{gap:10, marginBottom: 4}}>
        <h2 style={{fontFamily:"var(--font-display)", fontSize: 24, margin: 0}}>Habitaciones disponibles</h2>
        <span className="badge teal">5 opciones · 23–25 may</span>
      </div>
      {D.rooms.map(r => (
        <div key={r.id} className="card" style={{padding:0, overflow:"hidden", border: room===r.id ? "2px solid var(--brand-mid)" : "1px solid var(--ink-200)", display:"grid", gridTemplateColumns:"220px 1fr 200px"}}>
          <div className="ph-img" style={{borderRadius: 0}}><div className="lbl">{r.name}</div></div>
          <div style={{padding:18}}>
            <div style={{fontFamily:"var(--font-display)", fontSize: 17, fontWeight:700}}>{r.name}</div>
            <div className="tiny muted">{r.type} · {r.capacity} huéspedes</div>
            <div className="row" style={{flexWrap:"wrap", gap:6, marginTop:8}}>
              {["WiFi","AC","Calefacción","Frigobar","Vista","Smart TV"].map(a => <span key={a} className="badge muted">{a}</span>)}
            </div>
            <div className="row" style={{gap: 8, marginTop: 10, fontSize: 12, color:"var(--brand-green)"}}>
              <Icon name="check" size={12}/>Cancelación gratis hasta 48hs antes
            </div>
          </div>
          <div style={{padding:18, borderLeft:"1px solid var(--ink-100)", display:"flex", flexDirection:"column", justifyContent:"space-between", alignItems:"flex-end"}}>
            <div style={{textAlign:"right"}}>
              <div className="tiny muted">2 noches desde</div>
              <div style={{fontFamily:"var(--font-display)", fontSize: 24, fontWeight: 700}}>{fmtMoney(r.base*2)}</div>
              <div className="tiny muted">Imp. incluidos</div>
            </div>
            <button className="btn primary" onClick={()=>{ setRoom(r.id); setStep(2); }}>
              {room===r.id ? "Continuar" : "Elegir"} <Icon name="arrow" size={13}/>
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

function BookingExtras({ plan, setPlan, extras, setExtras, selectedRoom }) {
  const D = window.AM_DATA;
  return (
    <div className="col" style={{gap: 16}}>
      <div className="card">
        <div className="card-head"><div className="title">Elegí la tarifa</div></div>
        <div className="card-body col" style={{gap:8}}>
          {[
            ["Flexible", "Cancelación gratis hasta 48hs antes", "+0%", "Tarifa base"],
            ["No reembolsable", "Pago inmediato · sin reembolso", "−12%", "Ahorrá ya"],
            ["Con desayuno", "Buffet completo de 7:30 a 10:30", "+8%", "Más elegida"],
            ["Media pensión", "Desayuno + cena", "+22%", "Pack completo"],
          ].map(([n, d, m, t]) => (
            <div key={n} className="row" onClick={()=>setPlan(n)} style={{padding:14, border: plan===n ? "2px solid var(--brand-mid)" : "1px solid var(--ink-200)", borderRadius: 12, gap: 12, cursor:"pointer", background: plan===n ? "rgba(27,111,168,.05)" : "var(--paper)"}}>
              <div style={{width:20, height:20, borderRadius:50, border:"2px solid "+(plan===n?"var(--brand-mid)":"var(--ink-300)"), display:"flex", alignItems:"center", justifyContent:"center"}}>
                {plan===n && <div style={{width:10, height:10, borderRadius:50, background:"var(--brand-mid)"}}/>}
              </div>
              <div style={{flex:1}}>
                <div className="row" style={{gap:8}}>
                  <div style={{fontWeight:700}}>{n}</div>
                  <span className="badge teal">{t}</span>
                </div>
                <div className="tiny muted">{d}</div>
              </div>
              <div style={{fontWeight:700, color:"var(--brand-mid)"}}>{m}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <div className="card-head"><div className="title">Sumá experiencias a tu estadía</div><span className="badge teal"><Icon name="sparkle" size={11}/>Sugerido para vos</span></div>
        <div className="card-body grid grid-2" style={{gap: 10}}>
          {D.activities.map(a => {
            const on = extras.has(a.id);
            return (
              <div key={a.id} className="row" onClick={()=>{const n = new Set(extras); n.has(a.id) ? n.delete(a.id) : n.add(a.id); setExtras(n);}} style={{padding:10, border: on ? "2px solid var(--brand-green)" : "1px solid var(--ink-200)", borderRadius:12, gap:10, cursor:"pointer", background: on ? "rgba(39,194,121,.05)" : "var(--paper)"}}>
                <div className="ph-img" style={{width:60, height:60, flexShrink:0}}><div className="lbl" style={{fontSize:9}}>{a.category}</div></div>
                <div style={{flex:1, minWidth:0}}>
                  <div style={{fontWeight:600, fontSize:13}}>{a.name}</div>
                  <div className="tiny muted">{a.duration}</div>
                  <div style={{fontWeight:700, marginTop:2}}>{fmtMoney(a.price)}</div>
                </div>
                <div style={{width:22, height:22, borderRadius:6, border:"2px solid "+(on?"var(--brand-green)":"var(--ink-300)"), background: on ? "var(--brand-green)":"transparent", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0}}>
                  {on && <Icon name="check" size={14} stroke={3} style={{color:"#fff"}}/>}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function BookingData() {
  return (
    <div className="card">
      <div className="card-head"><div className="title">Tus datos</div></div>
      <div className="card-body col" style={{gap:14}}>
        <div className="grid grid-2" style={{gap:14}}>
          <div className="field"><label>Nombre *</label><input className="input" defaultValue="Romina"/></div>
          <div className="field"><label>Apellido *</label><input className="input" defaultValue="Aguirre"/></div>
        </div>
        <div className="grid grid-2" style={{gap:14}}>
          <div className="field"><label>Email *</label><input className="input" defaultValue="romina@gmail.com"/></div>
          <div className="field"><label>WhatsApp *</label><input className="input" defaultValue="+54 9 351 555-8821"/></div>
        </div>
        <div className="grid grid-3" style={{gap:14}}>
          <div className="field"><label>País *</label><select className="select"><option>Argentina</option></select></div>
          <div className="field"><label>Documento *</label><input className="input" defaultValue="DNI 32.184.502"/></div>
          <div className="field"><label>Hora estimada de llegada</label><select className="select"><option>14:00</option><option>15:00</option><option>16:00</option></select></div>
        </div>
        <div className="field"><label>Comentarios o pedidos especiales</label><textarea className="textarea" placeholder="Ej: viaja con bebé, necesita cuna; alergia a frutos secos..." defaultValue="Viajamos con perra pequeña (8 kg). Si es posible, cuna para bebé."/></div>
        <div className="row" style={{padding:14, background:"var(--brand-grad-soft)", borderRadius:12, border:"1px solid #cfe5d8", gap:10}}>
          <input type="checkbox" defaultChecked/>
          <div style={{fontSize:12.5}}>Acepto la política de cancelación y los términos del hotel. Recibiré la confirmación por email y WhatsApp.</div>
        </div>
      </div>
    </div>
  );
}

function BookingPayment({senia, total}) {
  const [method, setMethod] = React.useState("MP");
  return (
    <div className="col" style={{gap: 16}}>
      <div className="card">
        <div className="card-head"><div className="title">Elegí cómo pagar la seña</div><span className="badge brand">Seña: {fmtMoney(senia)} (30%)</span></div>
        <div className="card-body col" style={{gap: 10}}>
          {[
            ["MP", "Mercado Pago", "Tarjetas, cuenta MP, Pago Fácil", "🇦🇷"],
            ["CARD", "Tarjeta internacional", "Visa, Mastercard, AmEx", "💳"],
            ["TRANSFER", "Transferencia bancaria", "Manual · 24hs para acreditar", "🏦"],
            ["IN_PERSON", "Pagar al check-in", "Sin seña previa · solo huéspedes recurrentes", "🏨"],
          ].map(([k, n, d, e]) => (
            <div key={k} onClick={()=>setMethod(k)} className="row" style={{padding: 14, border: method===k ? "2px solid var(--brand-mid)":"1px solid var(--ink-200)", borderRadius:12, gap:14, cursor:"pointer", background: method===k ? "rgba(27,111,168,.05)":"var(--paper)"}}>
              <div style={{fontSize:24, width: 38}}>{e}</div>
              <div style={{flex:1}}>
                <div style={{fontWeight:700}}>{n}</div>
                <div className="tiny muted">{d}</div>
              </div>
              <div style={{width:20, height:20, borderRadius:50, border:"2px solid "+(method===k?"var(--brand-mid)":"var(--ink-300)"), display:"flex", alignItems:"center", justifyContent:"center"}}>
                {method===k && <div style={{width:10, height:10, borderRadius:50, background:"var(--brand-mid)"}}/>}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <div className="card-head"><div className="title">Datos de la tarjeta</div><span className="badge success"><Icon name="shield" size={11}/>Pago seguro · cifrado</span></div>
        <div className="card-body col" style={{gap:14}}>
          <div className="field"><label>Número de tarjeta</label><input className="input mono" placeholder="•••• •••• •••• ••••" defaultValue="4509 9532 1844 2812"/></div>
          <div className="grid grid-3" style={{gap:14}}>
            <div className="field"><label>Vencimiento</label><input className="input mono" defaultValue="12/28"/></div>
            <div className="field"><label>CVV</label><input className="input mono" defaultValue="•••"/></div>
            <div className="field"><label>Nombre en la tarjeta</label><input className="input" defaultValue="ROMINA AGUIRRE"/></div>
          </div>
          <div className="row" style={{gap:10}}>
            <input type="checkbox" defaultChecked/>
            <div className="tiny">Guardar esta tarjeta para próximas reservas</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function BookingConfirm({setRoute}) {
  return (
    <div className="card" style={{textAlign:"center", padding: 40}}>
      <div style={{width:80, height:80, borderRadius:"50%", background:"linear-gradient(135deg, #16a364, #27c279)", color:"#fff", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 18px", boxShadow: "0 12px 32px rgba(39,194,121,.35)"}}>
        <Icon name="check" size={42} stroke={2.5}/>
      </div>
      <h2 style={{fontFamily:"var(--font-display)", fontSize: 30, margin:"0 0 8px"}}>¡Reserva confirmada!</h2>
      <div className="muted" style={{maxWidth: 480, margin:"0 auto 24px"}}>Tu reserva <b>R-2842</b> fue procesada con éxito. Te enviamos los detalles por email y WhatsApp en este momento.</div>

      <div className="grid grid-3" style={{maxWidth: 720, margin:"0 auto 24px", gap:14}}>
        <div style={{padding:14, background:"var(--paper)", border:"1px solid var(--ink-200)", borderRadius:12}}>
          <div className="tiny muted">N° de reserva</div>
          <div className="mono" style={{fontWeight:800, fontSize:18, marginTop: 4}}>R-2842</div>
        </div>
        <div style={{padding:14, background:"var(--paper)", border:"1px solid var(--ink-200)", borderRadius:12}}>
          <div className="tiny muted">Check-in</div>
          <div style={{fontWeight:700, fontSize:14, marginTop: 4}}>Sáb 23 may · 14:00</div>
        </div>
        <div style={{padding:14, background:"var(--paper)", border:"1px solid var(--ink-200)", borderRadius:12}}>
          <div className="tiny muted">Total pagado (seña)</div>
          <div style={{fontWeight:700, fontSize:14, marginTop: 4, color:"var(--brand-green)"}}>{fmtMoney(48420)}</div>
        </div>
      </div>

      <div className="row" style={{justifyContent:"center", gap:10}}>
        <button className="btn ghost"><Icon name="download" size={14}/>Descargar voucher PDF</button>
        <button className="btn dark"><Icon name="chat" size={14}/>Abrir en WhatsApp</button>
        <button className="btn primary" onClick={()=>setRoute && setRoute("publico")}>Volver al hotel</button>
      </div>

      <div style={{marginTop:30, padding:18, background:"var(--brand-grad-soft)", borderRadius:14, border:"1px solid #cfe5d8", maxWidth: 720, margin:"30px auto 0"}}>
        <div style={{fontWeight:700, marginBottom:6}}>📱 Antes de tu llegada, vas a recibir:</div>
        <div className="tiny" style={{textAlign:"left"}}>
          • Confirmación por email y WhatsApp en los próximos minutos<br/>
          • 24 hs antes: recordatorio + datos para llegar al hotel<br/>
          • Día del check-in: instrucciones y contacto directo con recepción<br/>
          • Post-estadía: pedido de reseña (opcional)
        </div>
      </div>
    </div>
  );
}

window.PagePublic = PagePublic;
window.PageBookingFlow = PageBookingFlow;
