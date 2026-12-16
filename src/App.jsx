import { useEffect, useMemo, useState } from 'react'
import { ArrowLeft, ArrowRight, Atom, CalendarDays, ChevronDown, CircleHelp, Clapperboard, Compass, Database, MapPin, Search, Tv, Users } from 'lucide-react'

const API = 'https://rickandmortyapi.com/api'

function useApi(resource, query, requestId) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const queryString = useMemo(() => new URLSearchParams(Object.fromEntries(Object.entries(query).filter(([, value]) => value !== '' && value != null))).toString(), [query])
  useEffect(() => {
    const controller = new AbortController()
    async function load() {
      setLoading(true); setError('')
      try {
        const response = await fetch(`${API}/${resource}?${queryString}`, { signal: controller.signal })
        const json = await response.json()
        if (!response.ok) throw new Error(json.error || `A API respondeu com o código ${response.status}.`)
        setData(json)
      } catch (err) {
        if (err.name !== 'AbortError') { setData(null); setError(err.message || 'Não foi possível carregar. Verifique sua conexão e tente novamente.') }
      } finally { if (!controller.signal.aborted) setLoading(false) }
    }
    load()
    return () => controller.abort()
  }, [resource, queryString, requestId])
  return { data, loading, error }
}

function Header({ page, setPage }) {
  return <header className="topbar">
    <a className="brand" href="#inicio" onClick={(e) => { e.preventDefault(); setPage('characters') }}><span className="brand-mark"><Atom size={21} /></span><span><b>RICK<span className="brand-and">&amp;</span>MORTY</b><small>PORTAL DE EXPLORAÇÃO</small></span></a>
    <nav className="main-nav" aria-label="Navegação principal">
      <button className={page === 'characters' ? 'nav-item active' : 'nav-item'} onClick={() => setPage('characters')}><Users size={16} /> Personagens</button>
      <button className={page === 'episodes' ? 'nav-item active' : 'nav-item'} onClick={() => setPage('episodes')}><Tv size={16} /> Episódios</button>
    </nav><div className="api-status"><span className="live-dot" /> API ONLINE</div>
  </header>
}

function Intro({ page, count }) {
  const chars = page === 'characters'
  return <section className="intro"><div className="intro-copy"><div className="eyebrow"><i /> ARQUIVO MULTIVERSAL <i /></div>
    <h1>{chars ? <>Personagens<br /><em>do multiverso.</em></> : <>Episódios<br /><em>da aventura.</em></>}</h1>
    <p>{chars ? 'Um catálogo interdimensional dos seres mais extraordinários.' : 'Acompanhe cada parada na jornada de Rick e Morty.'}</p>
  </div><div className="intro-stats"><Atom size={19} className="stat-icon" /><strong>{count?.toLocaleString('pt-BR') ?? '—'}</strong><span>{chars ? 'PERSONAGENS NO ARQUIVO' : 'EPISÓDIOS NO ARQUIVO'}</span><hr /><div className="stat-foot"><span className="live-dot" /> DADOS EM TEMPO REAL</div></div><div className="intro-orbit" /></section>
}

function SearchBar({ filters, setFilters, page }) {
  const change = (key, value) => setFilters(old => ({ ...old, [key]: value, page: 1 }))
  if (page === 'episodes') return <div className="filter-bar"><label className="search-box"><Search size={17} /><input aria-label="Buscar episódio por nome ou código" placeholder="Buscar por nome ou código (S01E01)..." value={filters.episode || filters.name} onChange={e => { const value = e.target.value; const key = /^s\d*e\d*$/i.test(value) ? 'episode' : 'name'; setFilters(old => ({ ...old, name: key === 'name' ? value : '', episode: key === 'episode' ? value : '', page: 1 })) }} /></label><button className="filter-reset" onClick={() => setFilters({ name: '', episode: '', page: 1 })}>LIMPAR FILTROS</button></div>
  return <div className="filter-bar character-filters"><label className="search-box"><Search size={17} /><input aria-label="Buscar personagem por nome" placeholder="Buscar personagem..." value={filters.name} onChange={e => change('name', e.target.value)} /></label>
    <label className="select-wrap"><select aria-label="Filtrar por status" value={filters.status} onChange={e => change('status', e.target.value)}><option value="">Todos os status</option><option value="alive">Vivo</option><option value="dead">Morto</option><option value="unknown">Desconhecido</option></select><ChevronDown size={14} /></label>
    <label className="select-wrap"><select aria-label="Filtrar por espécie" value={filters.species} onChange={e => change('species', e.target.value)}><option value="">Todas as espécies</option><option>Human</option><option>Alien</option><option>Robot</option><option>Animal</option><option>Humanoid</option><option>Mythological Creature</option></select><ChevronDown size={14} /></label>
    <label className="select-wrap"><select aria-label="Filtrar por gênero" value={filters.gender} onChange={e => change('gender', e.target.value)}><option value="">Todos os gêneros</option><option>Female</option><option>Male</option><option>Genderless</option><option>unknown</option></select><ChevronDown size={14} /></label></div>
}

function ErrorState({ message, retry }) { return <div className="state-panel"><div className="state-icon"><CircleHelp size={22} /></div><h3>O portal perdeu o sinal.</h3><p>{message}</p><button className="button-primary" onClick={retry}>TENTAR NOVAMENTE <ArrowRight size={15} /></button></div> }
function EmptyState({ page }) { return <div className="state-panel"><div className="state-icon"><Search size={22} /></div><h3>Nenhum resultado encontrado.</h3><p>Tente mudar os filtros para explorar outros {page === 'characters' ? 'personagens' : 'episódios'}.</p></div> }

function CharacterCard({ character: c }) {
  const status = c.status.toLowerCase()
  const statusName = { alive: 'Vivo', dead: 'Morto', unknown: 'Desconhecido' }[status] || c.status
  const gender = { Male: 'Masculino', Female: 'Feminino', Genderless: 'Sem gênero', unknown: 'Desconhecido' }[c.gender] || c.gender
  return <article className="character-card"><div className="portrait-wrap"><img className="portrait" src={c.image} alt={`Retrato de ${c.name}`} loading="lazy" /><span className={`status-pill ${status}`}><i />{statusName}</span><span className="record-id">#{String(c.id).padStart(3, '0')}</span></div>
    <div className="character-info"><div className="character-heading"><div><span className="card-kicker">REGISTRO DE ENTIDADE</span><h3 title={c.name}>{c.name}</h3></div><span className="species-symbol"><Atom size={15} /></span></div>
      <div className="character-facts"><div><span>ESPÉCIE</span><strong>{c.species}</strong></div><div><span>GÊNERO</span><strong>{gender}</strong></div></div>
      <div className="location-line"><MapPin size={14} /><div><span>LOCALIZAÇÃO ATUAL</span><strong title={c.location.name}>{c.location.name}</strong></div></div><div className="origin-line">ORIGEM <span title={c.origin.name}>{c.origin.name}</span></div>
    </div></article>
}

function EpisodeCard({ episode: ep }) {
  const [, season, number] = ep.episode.match(/^S(\d+)E(\d+)$/) || []
  return <article className="episode-card"><div className="episode-art"><div className="episode-orbit" /><div className="episode-number">{ep.episode}</div><Clapperboard size={23} /><span>ARQUIVO DE TRANSMISSÃO</span></div>
    <div className="episode-info"><div className="episode-topline"><span className="card-kicker">TEMPORADA {season || '—'} · EPISÓDIO {number || '—'}</span><span className="episode-tag">#{String(ep.id).padStart(2, '0')}</span></div><h3>{ep.name}</h3><div className="episode-date"><CalendarDays size={15} /><span>EXIBIDO EM</span><strong>{ep.air_date}</strong></div><div className="episode-bottom"><span><Users size={14} /> {ep.characters.length} personagens</span><span className="episode-code">{ep.episode}</span></div></div>
  </article>
}

function LoadingGrid({ page }) { return <div className={`content-grid ${page === 'episodes' ? 'episode-grid' : ''}`} aria-label="Carregando resultados">{Array.from({ length: page === 'episodes' ? 6 : 9 }, (_, i) => <div className={`skeleton ${page === 'episodes' ? 'episode-skeleton' : ''}`} key={i}><div className="skeleton-image" /><div className="skeleton-lines"><i /><i /><i /></div></div>)}</div> }
function Pagination({ data, page, onPage }) { if (!data) return null; const info = data.info; return <div className="pagination"><span>PÁGINA <b>{page}</b> DE <b>{info.pages}</b> <i>·</i> {info.count.toLocaleString('pt-BR')} REGISTROS</span><div className="page-actions"><button disabled={!info.prev} onClick={() => onPage(page - 1)} aria-label="Página anterior"><ArrowLeft size={16} /></button><button disabled={!info.next} onClick={() => onPage(page + 1)} aria-label="Próxima página"><ArrowRight size={16} /></button></div></div> }

export default function App() {
  const [page, setPage] = useState('characters')
  const [charFilters, setCharFilters] = useState({ name: '', status: '', species: '', gender: '', page: 1 })
  const [epFilters, setEpFilters] = useState({ name: '', episode: '', page: 1 })
  const [retry, setRetry] = useState(0)
  const filters = page === 'characters' ? charFilters : epFilters
  const query = { ...filters, page: String(filters.page), retry: String(retry) }
  delete query.retry
  const { data, loading, error } = useApi(page === 'characters' ? 'character' : 'episode', query, retry)
  const setPageNum = n => page === 'characters' ? setCharFilters(old => ({ ...old, page: n })) : setEpFilters(old => ({ ...old, page: n }))
  const switchPage = next => { setPage(next); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  return <div className="app-shell"><Header page={page} setPage={switchPage} /><main>
    <Intro page={page} count={data?.info?.count} />
    <section className="catalog-section"><div className="section-heading"><div><span className="section-index">01 / EXPLORAR</span><h2>{page === 'characters' ? 'Banco de personagens' : 'Guia de episódios'}</h2></div><div className="section-note"><Database size={15} /> CONECTADO À API OFICIAL</div></div>
      <SearchBar page={page} filters={filters} setFilters={page === 'characters' ? setCharFilters : setEpFilters} />
      {loading ? <LoadingGrid page={page} /> : error ? <ErrorState message={error} retry={() => setRetry(n => n + 1)} /> : !data?.results?.length ? <EmptyState page={page} /> : <div className={`content-grid ${page === 'episodes' ? 'episode-grid' : ''}`}>{data.results.map(item => page === 'characters' ? <CharacterCard key={item.id} character={item} /> : <EpisodeCard key={item.id} episode={item} />)}</div>}
      {!loading && !error && data?.results?.length > 0 && <Pagination data={data} page={filters.page} onPage={setPageNum} />}
    </section>
    <section className="about-strip"><div className="about-icon"><Compass size={20} /></div><div><span>SEU GUIA PELO MULTIVERSO</span><p>Dados consultados em tempo real na Rick and Morty API.</p></div><a href="https://rickandmortyapi.com/documentation" target="_blank" rel="noreferrer">DOCUMENTAÇÃO DA API <ArrowRight size={14} /></a></section>
  </main><footer><a className="footer-brand" href="#inicio" onClick={e => e.preventDefault()}>R&amp;M <span>/</span> PORTAL</a><span>UMA EXPERIÊNCIA INTERDIMENSIONAL</span><span>API RICK AND MORTY <i>·</i> 2026</span></footer></div>
}
