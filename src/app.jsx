/* App shell: sidebar + topbar + router */
const { useState, useEffect, useMemo, useRef, useCallback } = React;

const NAV = [
  { sec: "Operación", items: [
    { id: "home", lbl: "Inicio", ic: "home" },
    { id: "reservas", lbl: "Reservas", ic: "book" },
    { id: "calendario", lbl: "Calendario", ic: "cal" },
    { id: "conversaciones", lbl: "Conversaciones", ic: "chat", badge: 6 },
  ]},
  { sec: "Inventario", items: [
    { id: "habitaciones", lbl: "Habitaciones", ic: "bed" },
    { id: "tarifas", lbl: "Tarifas y disponibilidad", ic: "tag" },
    { id: "actividades", lbl: "Actividades", ic: "activity" },
    { id: "promociones", lbl: "Promociones", ic: "gift" },
  ]},
  { sec: "Crecimiento", items: [
    { id: "huespedes", lbl: "Huéspedes / CRM", ic: "users" },
    { id: "agente", lbl: "Agente IA", ic: "bot" },
    { id: "reportes", lbl: "Reportes", ic: "chart" },
    { id: "integraciones", lbl: "Integraciones", ic: "plug" },
  ]},
  { sec: "Configuración", items: [
    { id: "onboarding", lbl: "Onboarding", ic: "rocket" },
    { id: "configuracion", lbl: "Configuración", ic: "cog" },
    { id: "publico", lbl: "Motor público", ic: "globe" },
    { id: "superadmin", lbl: "Super Admin", ic: "shield" },
  ]},
];

const CRUMB = {
  home:           ["Inicio"],
  reservas:       ["Operación", "Reservas"],
  calendario:     ["Operación", "Calendario de ocupación"],
  conversaciones: ["Operación", "Conversaciones"],
  habitaciones:   ["Inventario", "Habitaciones"],
  tarifas:        ["Inventario", "Tarifas y disponibilidad"],
  actividades:    ["Inventario", "Actividades"],
  promociones:    ["Inventario", "Promociones"],
  huespedes:      ["Crecimiento", "Huéspedes / CRM"],
  agente:         ["Crecimiento", "Agente IA"],
  reportes:       ["Crecimiento", "Reportes y analítica"],
  integraciones:  ["Crecimiento", "Integraciones"],
  onboarding:     ["Configuración", "Onboarding"],
  configuracion:  ["Configuración", "Tenant"],
  publico:        ["Configuración", "Motor público"],
  superadmin:     ["GoodApps", "Super Admin"],
  guest:          ["Vista huésped"],
};

function Sidebar({ route, setRoute, collapsed, setCollapsed }) {
  const T = window.AM_DATA.tenant;
  const U = window.AM_DATA.user;
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="mark"><Brandmark size={20} /></div>
        <div style={{flex:1, minWidth:0}}>
          <div className="name">AlojaMax</div>
          <div className="sub">by GoodApps</div>
        </div>
        <button className="icon-btn" onClick={() => setCollapsed(c=>!c)} style={{color:"#7a8fa8"}}>
          <Icon name="layers" size={16}/>
        </button>
      </div>

      <div className="tenant-switcher">
        <div className="avatar">SS</div>
        <div className="info">
          <div className="t1">{T.name}</div>
          <div className="t2">{T.type}</div>
        </div>
        <Icon name="chev" size={14} className="chev"/>
      </div>

      <div className="nav">
        {NAV.map(group => (
          <React.Fragment key={group.sec}>
            <div className="section-label">{group.sec}</div>
            {group.items.map(it => (
              <button key={it.id} className={"item " + (route===it.id ? "active":"")} onClick={() => setRoute(it.id)}>
                <Icon name={it.ic} size={17} className="ic" />
                <span className="lbl">{it.lbl}</span>
                {it.badge && <span className="badge">{it.badge}</span>}
              </button>
            ))}
          </React.Fragment>
        ))}
      </div>

      <div className="sidebar-foot">
        <div className="av" style={{background:"#b78848"}}>{U.initials}</div>
        <div className="who" style={{flex:1, minWidth:0}}>
          <div style={{color:"#fff", fontSize:12.5, fontWeight:600}}>{U.name}</div>
          <div style={{color:"#7a8fa8", fontSize:11}}>{U.role}</div>
        </div>
        <button className="icon-btn" style={{color:"#7a8fa8"}}><Icon name="cog" size={15}/></button>
      </div>
    </aside>
  );
}

function Topbar({ route, setRoute }) {
  const crumbs = CRUMB[route] || [route];
  return (
    <header className="topbar">
      <div className="crumbs">
        {crumbs.map((c, i) => (
          <React.Fragment key={i}>
            <span>{c}</span>
            {i < crumbs.length - 1 && <Icon name="chev" size={12} style={{transform:"rotate(-90deg)"}}/>}
          </React.Fragment>
        ))}
      </div>

      <div className="search">
        <Icon name="search" size={15} />
        <input placeholder="Buscar reservas, huéspedes, habitaciones…" />
        <span className="k">⌘K</span>
      </div>

      <span className="pill"><span className="dot"></span>Agente IA activo</span>
      <span className="pill"><Icon name="globe" size={13}/> ES</span>
      <button className="icon-btn"><Icon name="bell" size={17}/><span className="dotn"></span></button>
      <button className="btn ghost" onClick={()=>setRoute("publico")} style={{padding:"6px 10px"}}>
        <Icon name="eye" size={14}/> Vista huésped
      </button>
      <button className="btn primary" onClick={()=>{ window.AM_openNewRes && window.AM_openNewRes(); }}>
        <Icon name="plus" size={14}/> Nueva reserva
      </button>
    </header>
  );
}

function App() {
  const [route, setRoute] = useState(() => {
    const h = (window.location.hash || "").replace("#","");
    return h || "home";
  });
  const [collapsed, setCollapsed] = useState(false);
  useEffect(() => { window.location.hash = route; }, [route]);
  useEffect(() => {
    const h = () => setRoute((window.location.hash||"").replace("#","") || "home");
    window.addEventListener("hashchange", h); return () => window.removeEventListener("hashchange", h);
  }, []);

  const isPublic = route === "publico" || route === "guest" || route === "booking-flow";

  const view = useMemo(() => {
    switch (route) {
      case "home": return <PageHome setRoute={setRoute} />;
      case "reservas": return <PageReservas setRoute={setRoute} />;
      case "calendario": return <PageCalendar />;
      case "conversaciones": return <PageConversations />;
      case "habitaciones": return <PageRooms />;
      case "tarifas": return <PageRates />;
      case "actividades": return <PageActivities />;
      case "promociones": return <PagePromotions />;
      case "huespedes": return <PageGuests />;
      case "agente": return <PageAgent />;
      case "reportes": return <PageReports />;
      case "integraciones": return <PageIntegrations />;
      case "onboarding": return <PageOnboarding />;
      case "configuracion": return <PageSettings />;
      case "publico": return <PagePublic setRoute={setRoute}/>;
      case "booking-flow": return <PageBookingFlow setRoute={setRoute} />;
      case "superadmin": return <PageSuperAdmin />;
      default: return <PageHome setRoute={setRoute}/>;
    }
  }, [route]);

  if (isPublic) {
    return <div style={{height:"100vh", overflow:"auto", background:"#fff"}}>{view}</div>;
  }

  return (
    <div className={"app " + (collapsed ? "collapsed":"")}>
      <Sidebar route={route} setRoute={setRoute} collapsed={collapsed} setCollapsed={setCollapsed} />
      <Topbar route={route} setRoute={setRoute} />
      <main className="main">{view}</main>
    </div>
  );
}

window.AM_App = App;
