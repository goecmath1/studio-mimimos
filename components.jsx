// Componentes do catálogo Studio MiMimos

const WHATSAPP_NUMBER = "5585997327204";
const INSTAGRAM = "studiomimimos";

function Logo() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      <img
        src="assets/logo.jpg"
        alt="Studio MiMimos"
        style={{ width: 40, height: 40, borderRadius: 8, objectFit: "cover" }}
      />
      <div style={{ lineHeight: 1.1 }}>
        <div className="brand-title">Studio MiMimos</div>
        <div className="brand-sub">Atelier de lembrancinhas · Fortaleza/CE</div>
      </div>
    </div>
  );
}

// Placeholder sóbrio: imagem com textura neutra + etiqueta monospace
function ProductImage({ product }) {
  return (
    <div className="product-image">
      <div className="product-image-bg" />
      <div className="product-placeholder-label">foto · {product.placeholder}</div>
    </div>
  );
}

function ProductCard({ product }) {
  const waMsg = encodeURIComponent(
    `Oi! Vi no catálogo o "${product.name}" e queria saber mais. Dá pra fechar?`
  );
  const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${waMsg}`;
  const priceStr = product.price.toFixed(2).replace(".", ",");

  return (
    <article className="card">
      <ProductImage product={product} />
      <div className="card-body">
        <h3 className="card-title">{product.name}</h3>
        <div className="card-price-row">
          <span className="price">R$ {priceStr}</span>
          <span className="price-unit">/ {product.unit}</span>
        </div>
        <div className="card-actions">
          <a href={waHref} target="_blank" rel="noopener" className="btn btn-primary">
            Pedir no WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
}

function Sidebar({ categories, activeId, onSelect }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-title">Categorias</div>
      <ul className="category-list">
        {categories.map((c) => (
          <li key={c.id}>
            <button
              className={`category-item ${activeId === c.id ? "active" : ""}`}
              onClick={() => onSelect(c.id)}
            >
              <span className="cat-name">{c.name}</span>
              <span className="cat-count">{c.count}</span>
            </button>
          </li>
        ))}
      </ul>

      <div className="sidebar-note">
        <div className="sidebar-note-title">Pedidos sob encomenda</div>
        <p>
          Trabalho com prazo de 7 a 15 dias, dependendo da quantidade. Para datas apertadas,
          me chama no WhatsApp antes de fechar.
        </p>
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}`}
          target="_blank"
          rel="noopener"
          className="sidebar-note-link"
        >
          Falar comigo →
        </a>
      </div>
    </aside>
  );
}

function Header({ search, setSearch, sort, setSort }) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Logo />
        <div className="search-wrap">
          <svg className="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>
          </svg>
          <input
            className="search-input"
            placeholder="Buscar no catálogo"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="header-actions">
          <a className="header-link" href={`https://instagram.com/${INSTAGRAM}`} target="_blank" rel="noopener">
            @{INSTAGRAM}
          </a>
          <a className="header-link header-link-wa" href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener">
            (85) 99732-7204
          </a>
        </div>
      </div>
    </header>
  );
}

function Toolbar({ activeCategory, count, search, sort, setSort }) {
  return (
    <div className="toolbar">
      <div className="toolbar-left">
        <h1 className="page-title">{activeCategory.name}</h1>
        <div className="page-meta">
          {count} {count === 1 ? "item" : "itens"}
          {search && <> · busca: "{search}"</>}
        </div>
      </div>
      <div className="sort-wrap">
        <label>Ordenar</label>
        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="relevancia">Padrão</option>
          <option value="menor">Menor preço</option>
          <option value="maior">Maior preço</option>
          <option value="nome">Nome (A–Z)</option>
        </select>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <strong>Studio MiMimos</strong> · Atelier de lembrancinhas e presentes personalizados.
        </div>
        <div className="footer-contacts">
          <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener">(85) 99732-7204</a>
          <span className="sep">·</span>
          <a href={`https://instagram.com/${INSTAGRAM}`} target="_blank" rel="noopener">@{INSTAGRAM}</a>
        </div>
      </div>
    </footer>
  );
}

function TweaksPanel({ tweaks, setTweaks, open, setOpen }) {
  if (!open) return null;
  return (
    <div className="tweaks-panel">
      <div className="tweaks-header">
        <span>Tweaks</span>
        <button className="tweaks-close" onClick={() => setOpen(false)}>×</button>
      </div>
      <div className="tweaks-body">
        <div className="tweak-group">
          <label className="tweak-label">Estilo</label>
          <div className="tweak-options">
            {[
              { id: "clean", name: "Clean" },
              { id: "papel", name: "Papel" },
              { id: "contraste", name: "Contraste" },
            ].map((opt) => (
              <button
                key={opt.id}
                className={`tweak-chip ${tweaks.vibe === opt.id ? "active" : ""}`}
                onClick={() => setTweaks({ ...tweaks, vibe: opt.id })}
              >
                {opt.name}
              </button>
            ))}
          </div>
        </div>
        <div className="tweak-group">
          <label className="tweak-label">Colunas</label>
          <div className="tweak-options">
            {[3, 4, 5].map((n) => (
              <button
                key={n}
                className={`tweak-chip ${tweaks.cols === n ? "active" : ""}`}
                onClick={() => setTweaks({ ...tweaks, cols: n })}
              >
                {n}
              </button>
            ))}
          </div>
        </div>
        <div className="tweak-group">
          <label className="tweak-label">Densidade</label>
          <div className="tweak-options">
            {[
              { id: "confortavel", name: "Confortável" },
              { id: "compacto", name: "Compacto" },
            ].map((opt) => (
              <button
                key={opt.id}
                className={`tweak-chip ${tweaks.density === opt.id ? "active" : ""}`}
                onClick={() => setTweaks({ ...tweaks, density: opt.id })}
              >
                {opt.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, {
  Logo, ProductImage, ProductCard, Sidebar, Header, Toolbar, Footer, TweaksPanel,
  WHATSAPP_NUMBER, INSTAGRAM,
});
