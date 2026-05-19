/* Onboarding wizard */

const ONB_STEPS = [
  { id:1, t:"Datos básicos", ic:"house" },
  { id:2, t:"Marca y presencia", ic:"img" },
  { id:3, t:"Habitaciones", ic:"bed" },
  { id:4, t:"Amenities", ic:"star" },
  { id:5, t:"Políticas", ic:"shield" },
  { id:6, t:"Tarifas y temporadas", ic:"tag" },
  { id:7, t:"Actividades", ic:"activity" },
  { id:8, t:"Base de conocimiento IA", ic:"bot" },
  { id:9, t:"Integraciones", ic:"plug" },
  { id:10, t:"Equipo y permisos", ic:"users" },
];

function PageOnboarding() {
  const [step, setStep] = React.useState(4);
  const progress = Math.round((step-1) / (ONB_STEPS.length-1) * 100);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Onboarding del establecimiento</h1>
          <div className="lede">Cargá la información una sola vez — el motor, el agente IA y los reportes la usan siempre</div>
        </div>
        <div className="row" style={{gap:14}}>
          <div>
            <div className="row" style={{gap:8}}>
              <div className="prog" style={{width: 180}}><span style={{width: progress+"%"}}/></div>
              <div className="mono" style={{fontWeight:700, color:"var(--brand-mid)"}}>{progress}%</div>
            </div>
            <div className="tiny muted" style={{marginTop:4}}>Autoguardado · última vez hace 12 seg</div>
          </div>
          <button className="btn ghost"><Icon name="play" size={13}/>Vista previa</button>
        </div>
      </div>

      <div className="onb-shell">
        <div className="onb-side col" style={{gap: 6}}>
          {ONB_STEPS.map(s => (
            <div key={s.id} className={"item " + (step===s.id ? "active" : "") + " " + (step > s.id ? "done":"")} onClick={()=>setStep(s.id)}>
              <div className="bullet">
                {step > s.id ? <Icon name="check" size={11}/> : s.id}
              </div>
              <div style={{flex:1}}>
                <div style={{fontSize: 13, fontWeight: 600, color: step===s.id ? "var(--ink-900)" : "var(--ink-700)"}}>{s.t}</div>
                <div className="tiny muted">Paso {s.id} de {ONB_STEPS.length}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="card">
          {step === 1 && <OBStep1/>}
          {step === 2 && <OBStep2/>}
          {step === 3 && <OBStep3/>}
          {step === 4 && <OBStep4/>}
          {step === 5 && <OBStep5/>}
          {step === 6 && <OBStep6/>}
          {step === 7 && <OBStep7/>}
          {step === 8 && <OBStep8/>}
          {step === 9 && <OBStep9/>}
          {step === 10 && <OBStep10/>}

          <div className="row" style={{padding:"14px 20px", borderTop: "1px solid var(--ink-200)", justifyContent:"space-between"}}>
            <button className="btn ghost" disabled={step===1} onClick={()=>setStep(s=>s-1)}><Icon name="chev" size={13} style={{transform:"rotate(90deg)"}}/>Anterior</button>
            <div className="row" style={{gap:10}}>
              <button className="btn ghost">Guardar borrador</button>
              <button className="btn primary" onClick={()=>setStep(s=>Math.min(ONB_STEPS.length, s+1))}>
                {step === ONB_STEPS.length ? "Finalizar onboarding" : "Continuar"} <Icon name="arrow" size={13}/>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function OBHeader({n, t, why}) {
  return (
    <div style={{padding: 22, borderBottom: "1px solid var(--ink-200)"}}>
      <div className="tiny" style={{color:"var(--brand-mid)", fontWeight: 700, letterSpacing: ".08em", textTransform:"uppercase"}}>Paso {n}</div>
      <h2 style={{margin: "4px 0 6px", fontFamily:"var(--font-display)", fontSize: 22}}>{t}</h2>
      <div className="muted" style={{fontSize:13}}>{why}</div>
    </div>
  );
}

function OBStep1() {
  return (
    <>
      <OBHeader n="1" t="Datos básicos del establecimiento" why="Estos datos aparecen en el motor de reservas, en las confirmaciones y en las respuestas del agente IA."/>
      <div style={{padding:22}} className="col" >
        <div className="grid grid-2" style={{gap:14, marginBottom:14}}>
          <div className="field"><label>Nombre comercial *</label><input className="input" defaultValue="Hotel Sierras del Sol"/></div>
          <div className="field"><label>Razón social</label><input className="input" defaultValue="Sierras del Sol SAS"/></div>
        </div>
        <div className="grid grid-3" style={{gap:14, marginBottom:14}}>
          <div className="field"><label>CUIT / Identificación fiscal *</label><input className="input" defaultValue="30-71284956-2"/></div>
          <div className="field"><label>Tipo de alojamiento *</label><select className="select"><option>Hotel boutique</option><option>Cabañas</option><option>Apart hotel</option><option>Hostería</option><option>Posada</option><option>Casa de campo</option><option>Estancia turística</option><option>Departamento temporario</option></select></div>
          <div className="field"><label>Categoría</label><select className="select"><option>4 estrellas</option><option>3 estrellas</option><option>Sin categoría</option></select></div>
        </div>
        <div className="field" style={{marginBottom:14}}><label>Descripción corta (160 caracteres) *</label><input className="input" defaultValue="Hotel boutique con 18 unidades en Villa General Belgrano, sierras de Córdoba."/></div>
        <div className="field" style={{marginBottom:14}}><label>Descripción larga *</label><textarea className="textarea" rows="4" defaultValue="Hotel boutique enclavado en las sierras de Córdoba, a pasos del centro de Villa General Belgrano. 18 unidades con vista panorámica, pileta climatizada, restaurante de cocina regional y un programa de actividades para conectar con la naturaleza."/></div>
        <div className="grid grid-3" style={{gap:14, marginBottom:14}}>
          <div className="field"><label>País *</label><select className="select"><option>Argentina</option><option>Brasil</option><option>Chile</option></select></div>
          <div className="field"><label>Provincia *</label><select className="select"><option>Córdoba</option></select></div>
          <div className="field"><label>Ciudad *</label><select className="select"><option>Villa General Belgrano</option></select></div>
        </div>
        <div className="grid grid-2" style={{gap:14, marginBottom:14}}>
          <div className="field"><label>Dirección *</label><input className="input" defaultValue="Av. de las Sierras 1184"/></div>
          <div className="field"><label>Geolocalización</label><input className="input" defaultValue="-31.9852, -64.5510"/></div>
        </div>
        <div className="grid grid-3" style={{gap:14}}>
          <div className="field"><label>Teléfono *</label><input className="input" defaultValue="+54 3546 461-2840"/></div>
          <div className="field"><label>WhatsApp *</label><input className="input" defaultValue="+54 9 351 555-7700"/></div>
          <div className="field"><label>Email *</label><input className="input" defaultValue="reservas@sierrasdelsol.com.ar"/></div>
        </div>
      </div>
    </>
  );
}

function OBStep2() {
  return (
    <>
      <OBHeader n="2" t="Marca y presencia digital" why="Tu marca personaliza el motor de reservas, los emails y la conversación del agente IA."/>
      <div style={{padding:22}}>
        <div className="grid grid-2" style={{gap:14, marginBottom:18}}>
          <div className="field">
            <label>Logo *</label>
            <div className="row" style={{padding:18, border:"2px dashed var(--ink-200)", borderRadius:12, gap: 12}}>
              <div className="ph-img" style={{width: 64, height: 64, borderRadius: 14}}><div className="lbl" style={{fontSize:9}}>Logo</div></div>
              <div style={{flex:1}}>
                <div style={{fontSize:13, fontWeight:600}}>Arrastrá tu logo</div>
                <div className="tiny muted">PNG o SVG · transparente · mín. 512×512</div>
              </div>
              <button className="btn ghost sm"><Icon name="upload" size={13}/>Subir</button>
            </div>
          </div>
          <div className="field">
            <label>Color principal</label>
            <div className="row" style={{gap:8, flexWrap:"wrap"}}>
              {["#0e3a6c","#1b6fa8","#1aa6a8","#27c279","#b78848","#a04ac9","#d97706","#16a364","#0b1a2b"].map(c => (
                <div key={c} style={{width:34, height:34, borderRadius:10, background: c, cursor:"pointer", border: c==="#1aa6a8" ? "3px solid var(--ink-900)" : "1px solid var(--ink-200)"}}/>
              ))}
            </div>
          </div>
        </div>

        <div className="field" style={{marginBottom:14}}>
          <label>Fotos del establecimiento *</label>
          <div className="grid" style={{gridTemplateColumns:"repeat(4, 1fr)", gap:10}}>
            {["Fachada","Pileta","Lobby","Restaurante","Sierras","Spa","Habitación","+ Subir"].map((p,i) => (
              <div key={p} className="ph-img" style={{height: 110, border: i===7 ? "2px dashed var(--ink-300)":"none", background: i===7 ? "var(--ink-50)" : null, display:"flex", alignItems:"center", justifyContent:"center"}}>
                {i!==7 && <div className="lbl">{p}</div>}
                {i===7 && <div style={{color:"var(--ink-500)", fontSize:12, textAlign:"center"}}><Icon name="upload" size={20}/><div>Subir</div></div>}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-2" style={{gap:14}}>
          <div className="field"><label>URL pública del motor</label><div className="row" style={{gap:6}}><input className="input" defaultValue="sierras-del-sol"/><div style={{padding:"9px 12px", background:"var(--ink-100)", borderRadius:9, fontSize:13, color:"var(--ink-700)"}}>.alojamax.com</div></div></div>
          <div className="field"><label>Frase comercial destacada</label><input className="input" defaultValue="Mejor precio reservando directo"/></div>
        </div>
      </div>
    </>
  );
}

function OBStep3() {
  const D = window.AM_DATA;
  return (
    <>
      <OBHeader n="3" t="Habitaciones y unidades" why="Cada tipo de habitación va a aparecer en el motor con su tarifa, fotos y amenities."/>
      <div style={{padding:22}}>
        <div className="grid" style={{gridTemplateColumns:"repeat(auto-fill, minmax(220px, 1fr))", gap:12}}>
          {D.rooms.map(r => (
            <div key={r.id} className="card" style={{padding:0, overflow:"hidden", border:"1px solid var(--ink-200)"}}>
              <div className="ph-img" style={{height:100, borderRadius: "12px 12px 0 0"}}><div className="lbl">{r.name}</div></div>
              <div style={{padding:12}}>
                <div style={{fontWeight: 700, fontSize: 13.5}}>{r.name}</div>
                <div className="tiny muted">{r.units} unidades · cap. {r.capacity}</div>
                <div className="row" style={{gap:4, marginTop:8, flexWrap:"wrap"}}>
                  <span className="badge muted">{r.type}</span>
                  <span className="badge success">{fmtMoney(r.base)}</span>
                </div>
              </div>
            </div>
          ))}
          <div className="card" style={{padding:24, border:"2px dashed var(--ink-300)", background:"var(--paper)", display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", textAlign:"center"}}>
            <div>
              <div style={{width: 40, height: 40, borderRadius: 12, background: "var(--brand-grad-soft)", color: "var(--brand-mid)", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 8px"}}><Icon name="plus" size={20}/></div>
              <div style={{fontSize:13, fontWeight:600}}>Agregar tipo de habitación</div>
              <div className="tiny muted">o importar desde CSV</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function OBStep4() {
  const [selected, setSelected] = React.useState(new Set([
    "WiFi gratuito","Desayuno incluido","Restaurante","Bar","Pileta climatizada","Spa","Estacionamiento gratuito","Cochera cubierta","Calefacción","Aire acondicionado","Parrilla","Recepción 24 hs","Vista a montaña","Apto familias","Apto parejas","Admite mascotas","Lavandería","Microondas","Heladera","Alquiler de bicicletas"
  ]));
  const D = window.AM_DATA;
  const groups = {
    "Esenciales": ["WiFi gratuito","Aire acondicionado","Calefacción","Recepción 24 hs","Seguridad 24 hs","Accesibilidad","Ascensor","Microondas","Heladera"],
    "Gastronomía": ["Desayuno incluido","Desayuno opcional","Media pensión","Pensión completa","Restaurante","Bar","Room service","Parrilla","Quincho","Cocina compartida"],
    "Relax y bienestar": ["Pileta descubierta","Pileta climatizada","Solarium","Spa","Sauna","Gimnasio","Sala de juegos","Juegos para niños"],
    "Estacionamiento": ["Estacionamiento gratuito","Cochera cubierta","Cargador para autos eléctricos"],
    "Servicios": ["Lavandería","Guardaequipaje","Cambio de ropa blanca","Alquiler de bicicletas","Traslados"],
    "Vista y entorno": ["Vista a montaña","Vista al lago","Vista al mar","Cercanía a centro","Cercanía a playa"],
    "Apto para": ["Admite mascotas","Apto familias","Apto parejas","Apto adultos mayores","Espacios libres de humo"],
  };
  const toggle = a => setSelected(s => { const n = new Set(s); n.has(a) ? n.delete(a) : n.add(a); return n; });

  return (
    <>
      <OBHeader n="4" t="Amenities y servicios" why="Cuanto más detalle, mejor responde el agente IA y más confianza genera tu motor."/>
      <div style={{padding:22}}>
        <div className="row" style={{padding:"10px 14px", background:"var(--brand-grad-soft)", borderRadius:12, marginBottom: 18, border:"1px solid #cfe5d8"}}>
          <Icon name="sparkle" size={16} style={{color:"var(--brand-teal)"}}/>
          <div style={{fontSize:13, flex:1}}><b>{selected.size}</b> amenities seleccionados · El agente IA podrá responder consultas sobre cada uno automáticamente.</div>
          <button className="btn subtle sm">Sugerir según mi tipo de alojamiento</button>
        </div>
        {Object.entries(groups).map(([g, items]) => (
          <div key={g} style={{marginBottom: 16}}>
            <div style={{fontSize:13, fontWeight:700, marginBottom:8, color:"var(--ink-800)"}}>{g}</div>
            <div className="row" style={{flexWrap:"wrap", gap:8}}>
              {items.map(a => (
                <button key={a} className={"amenity-pill " + (selected.has(a)?"on":"")} onClick={()=>toggle(a)}>
                  <Icon name={selected.has(a) ? "check" : "plus"} size={13} className="check"/>
                  {a}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

function OBStep5() {
  return (
    <>
      <OBHeader n="5" t="Políticas comerciales" why="Definen cómo se cobran las reservas, las cancelaciones y las reglas para los huéspedes."/>
      <div style={{padding:22}}>
        <div className="grid grid-2" style={{gap:14, marginBottom: 16}}>
          <div className="field"><label>Check-in desde *</label><input className="input" defaultValue="14:00"/></div>
          <div className="field"><label>Check-out hasta *</label><input className="input" defaultValue="11:00"/></div>
        </div>
        <div className="grid grid-2" style={{gap:14, marginBottom: 16}}>
          <div className="field">
            <label>Política de cancelación *</label>
            <div className="col" style={{gap:6}}>
              {[
                ["Flexible","Cancelación gratis hasta 48 hs antes",true],
                ["Moderada","Cancelación gratis hasta 7 días antes",false],
                ["No reembolsable","Sin reembolso desde la reserva",false]
              ].map(([n, d, on]) => (
                <div key={n} className="row" style={{padding:10, border: on ? "2px solid var(--brand-mid)" : "1px solid var(--ink-200)", borderRadius:10, gap:10, cursor:"pointer", background:"var(--paper)"}}>
                  <div style={{width:18, height:18, borderRadius:50, border:"2px solid " + (on?"var(--brand-mid)":"var(--ink-300)"), display:"flex", alignItems:"center", justifyContent:"center"}}>
                    {on && <div style={{width:8, height:8, borderRadius:50, background:"var(--brand-mid)"}}/>}
                  </div>
                  <div>
                    <div style={{fontWeight:600, fontSize:13}}>{n}</div>
                    <div className="tiny muted">{d}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="field">
            <label>Política de seña *</label>
            <select className="select" defaultValue="30"><option>10%</option><option>20%</option><option value="30">30% al confirmar</option><option>50%</option><option>100%</option></select>
            <div className="tiny muted" style={{marginTop:4}}>El saldo restante se cobra al check-in.</div>
          </div>
        </div>
        <div className="grid grid-3" style={{gap:14, marginBottom:16}}>
          <div className="field"><label>Early check-in</label><input className="input" defaultValue="$8.000"/></div>
          <div className="field"><label>Late check-out</label><input className="input" defaultValue="$8.000"/></div>
          <div className="field"><label>Política no show</label><select className="select"><option>Cobra noche completa</option><option>Sin cargo</option></select></div>
        </div>
        <div className="field" style={{marginBottom:16}}>
          <label>Reglas internas (visibles para el huésped)</label>
          <textarea className="textarea" rows="3" defaultValue="• No se permiten fiestas o eventos sin coordinación previa&#10;• Horario de silencio: 22:00 a 08:00&#10;• Mascotas pequeñas con suplemento de $2.500/noche, previa coordinación"/>
        </div>
      </div>
    </>
  );
}

function OBStep6() {
  return (
    <>
      <OBHeader n="6" t="Tarifas y temporadas" why="Cargá tarifas base por habitación y temporada. Las reglas se aplican automáticamente."/>
      <div style={{padding:22}}>
        <table className="tbl" style={{border: "1px solid var(--ink-200)", borderRadius:12, overflow:"hidden"}}>
          <thead>
            <tr><th>Habitación</th><th>Tarifa base</th><th>Baja</th><th>Media</th><th>Alta</th><th>Finde</th><th>Feriados</th></tr>
          </thead>
          <tbody>
            {window.AM_DATA.rooms.map(r => (
              <tr key={r.id}>
                <td style={{fontWeight:600}}>{r.name}</td>
                <td><input className="input mono" style={{width:120, padding:"5px 8px"}} defaultValue={r.base}/></td>
                <td><input className="input mono" style={{width:110, padding:"5px 8px"}} defaultValue={Math.round(r.base*0.85)}/></td>
                <td><input className="input mono" style={{width:110, padding:"5px 8px"}} defaultValue={r.base}/></td>
                <td><input className="input mono" style={{width:110, padding:"5px 8px"}} defaultValue={Math.round(r.base*1.25)}/></td>
                <td><input className="input mono" style={{width:110, padding:"5px 8px"}} defaultValue={Math.round(r.base*1.18)}/></td>
                <td><input className="input mono" style={{width:110, padding:"5px 8px"}} defaultValue={Math.round(r.base*1.4)}/></td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="row" style={{marginTop:16, padding:14, background:"var(--brand-grad-soft)", borderRadius:12, border:"1px solid #cfe5d8", gap:12}}>
          <Icon name="sparkle" size={20} style={{color:"var(--brand-teal)"}}/>
          <div style={{flex:1, fontSize:13}}>El agente de revenue de AlojaMax detectó que hoteles similares en Villa Gral. Belgrano cobran <b>+12%</b> en alta. ¿Querés que lo aplique automáticamente?</div>
          <button className="btn subtle sm">Aplicar sugerencia</button>
        </div>
      </div>
    </>
  );
}

function OBStep7() {
  return (
    <>
      <OBHeader n="7" t="Actividades adicionales" why="Vendé experiencias como extras de la reserva — propias o de terceros."/>
      <div style={{padding:22}}>
        <div className="grid" style={{gridTemplateColumns:"repeat(auto-fill, minmax(200px, 1fr))", gap:12}}>
          {window.AM_DATA.activities.map(a => (
            <div key={a.id} className="card" style={{padding:0, overflow:"hidden"}}>
              <div className="ph-img" style={{height: 90, borderRadius:"12px 12px 0 0"}}><div className="lbl" style={{fontSize:9}}>{a.img}</div></div>
              <div style={{padding: 10}}>
                <div style={{fontWeight:700, fontSize: 12.5}}>{a.name}</div>
                <div className="tiny muted">{a.category} · {a.duration}</div>
                <div className="row" style={{justifyContent:"space-between", marginTop:6}}>
                  <div style={{fontWeight:700, fontSize:13}}>{fmtMoney(a.price)}</div>
                  <div className="switch on" style={{transform:"scale(.85)"}}/>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="row" style={{marginTop:14}}>
          <button className="btn ghost"><Icon name="plus" size={13}/>Agregar actividad propia</button>
          <button className="btn ghost" style={{marginLeft:8}}><Icon name="globe" size={13}/>Importar de Córdoba Turismo</button>
        </div>
      </div>
    </>
  );
}

function OBStep8() {
  return (
    <>
      <OBHeader n="8" t="Base de conocimiento del agente IA" why="Toda la información que cargaste alimenta al agente automáticamente. Acá podés afinar el tono y agregar respuestas específicas."/>
      <div style={{padding:22}}>
        <div className="grid grid-2" style={{gap:14, marginBottom:14}}>
          <div className="card" style={{padding:14, border:"1px solid #cfe5d8", background:"#f6fbf8"}}>
            <div className="row" style={{gap:10}}>
              <Icon name="check" size={18} style={{color: "var(--brand-green)"}}/>
              <div>
                <div style={{fontWeight:700, fontSize:14}}>168 artículos generados automáticamente</div>
                <div className="tiny muted">Información tomada de los pasos 1 al 7</div>
              </div>
            </div>
          </div>
          <div className="card" style={{padding:14, border:"1px solid var(--ink-200)"}}>
            <div className="row" style={{gap:10}}>
              <Icon name="bot" size={18} style={{color:"var(--brand-mid)"}}/>
              <div>
                <div style={{fontWeight:700, fontSize:14}}>Probá el agente</div>
                <div className="tiny muted">Hacele preguntas como si fueras un huésped</div>
              </div>
            </div>
          </div>
        </div>

        <div className="field" style={{marginBottom:14}}>
          <label>Tono del agente</label>
          <div className="row" style={{gap:6}}>
            {["Cálido y cercano","Profesional","Informal","Boutique","Familiar"].map((t,i) => (
              <span key={t} className={"chip " + (i===0?"on":"")}>{t}</span>
            ))}
          </div>
        </div>

        <div className="field" style={{marginBottom:14}}>
          <label>Idiomas activos del agente</label>
          <div className="row" style={{gap:6}}>
            <span className="chip on">🇦🇷 Español</span>
            <span className="chip on">🇺🇸 Inglés</span>
            <span className="chip on">🇧🇷 Portugués</span>
            <span className="chip">+ Agregar</span>
          </div>
        </div>

        <div className="field">
          <label>Preguntas frecuentes a destacar</label>
          <div className="col" style={{gap:8}}>
            {[
              "¿Tienen pileta climatizada?",
              "¿Aceptan mascotas?",
              "¿Cuál es el horario del check-in?",
              "¿Se incluye desayuno?",
              "¿Cómo llego desde Córdoba capital?",
              "¿Tienen cochera?",
            ].map((q, i) => (
              <div key={i} className="row" style={{padding:8, border:"1px solid var(--ink-200)", borderRadius:8, background:"var(--paper)"}}>
                <Icon name="drag" size={13} style={{color:"var(--ink-300)"}}/>
                <input className="input" defaultValue={q} style={{border:"none", padding:0, background:"transparent"}}/>
                <button className="btn subtle sm"><Icon name="x" size={12}/></button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

function OBStep9() {
  return (
    <>
      <OBHeader n="9" t="Integraciones" why="Conectá las OTAs y el medio de pago. La sincronización es automática."/>
      <div style={{padding:22}}>
        <div className="grid grid-2" style={{gap:12}}>
          {window.AM_DATA.integrations.slice(0,8).map(i => (
            <div key={i.id} className="row" style={{padding:14, border:"1px solid var(--ink-200)", borderRadius:12, gap:14, background:"var(--paper)"}}>
              <div style={{width:42, height:42, borderRadius:10, background: i.color+"15", color: i.color, display:"flex", alignItems:"center", justifyContent:"center", fontWeight:800, fontSize:16}}>{i.name[0]}</div>
              <div style={{flex:1}}>
                <div style={{fontWeight:700}}>{i.name}</div>
                <div className="tiny muted">{i.cat}</div>
              </div>
              {i.on ? (
                <span className="badge success"><span className="dot"/>Conectado</span>
              ) : (
                <button className="btn subtle sm">Conectar</button>
              )}
            </div>
          ))}
        </div>
        <div style={{marginTop:14, padding: 12, background:"#fef6e9", borderRadius:10, border:"1px solid #f3d59a", fontSize: 13}}>
          💡 Podés saltear este paso y conectar OTAs más adelante. El motor directo ya está funcionando.
        </div>
      </div>
    </>
  );
}

function OBStep10() {
  return (
    <>
      <OBHeader n="10" t="Equipo y permisos" why="Invitá a tu equipo y asigná roles. Cada uno verá solo lo que necesita."/>
      <div style={{padding:22}}>
        <div className="col" style={{gap:10, marginBottom:16}}>
          {[
            { e:"luciana@sierrasdelsol.com.ar", r:"Administradora", c:"#b78848"},
            { e:"federico@sierrasdelsol.com.ar", r:"Gerente", c:"#1aa6a8"},
            { e:"recepcion@sierrasdelsol.com.ar", r:"Recepción", c:"#1b6fa8"},
          ].map(u => (
            <div key={u.e} className="row" style={{padding:10, border:"1px solid var(--ink-200)", borderRadius:10, background:"var(--paper)"}}>
              <div className="av" style={{background: u.c}}>{u.e[0].toUpperCase()}</div>
              <div style={{flex:1, fontSize:13, fontWeight:600}}>{u.e}</div>
              <select className="select" style={{width: 180}} defaultValue={u.r}>
                <option>Administradora</option><option>Gerente</option><option>Operador de reservas</option><option>Recepción</option><option>Encargado de actividades</option><option>Revenue manager</option><option>Solo lectura</option>
              </select>
              <button className="btn subtle sm"><Icon name="x" size={12}/></button>
            </div>
          ))}
        </div>
        <button className="btn ghost"><Icon name="plus" size={13}/>Invitar usuario</button>

        <div style={{marginTop:24, padding:18, borderRadius: 14, background: "linear-gradient(135deg, #0e3a6c, #1aa6a8, #27c279)", color:"#fff", textAlign:"center"}}>
          <Icon name="sparkles" size={28} style={{margin:"0 auto"}}/>
          <h3 style={{margin:"8px 0 4px", fontFamily:"var(--font-display)"}}>¡Listo para activar tu hotel!</h3>
          <div style={{fontSize:13, opacity:.9, marginBottom: 14}}>Tu motor de reservas, agente IA y panel quedan operativos en menos de 60 segundos.</div>
          <button className="btn" style={{background:"#fff", color:"var(--ink-900)"}}>Activar AlojaMax <Icon name="arrow" size={13}/></button>
        </div>
      </div>
    </>
  );
}

window.PageOnboarding = PageOnboarding;
