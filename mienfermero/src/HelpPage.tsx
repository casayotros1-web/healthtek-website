import SiteBrand from './SiteBrand'
import { useState } from 'react';
import { HELP_CATEGORIES, HELP_SCREENSHOTS, searchHelp } from './lib/help-content';
import AppearanceSelector from './AppearanceSelector';
import './HelpPage.css';

const helpScreenshotBase = import.meta.env.BASE_URL + 'help/screenshots/';

export default function HelpPage() {
 const [query,setQuery] = useState(''); const [category,setCategory] = useState('');
 const articles=searchHelp(query,category);
 return <><a className="skip" href="#help-content">Ir al contenido</a><header className="header"><div className="container nav"><SiteBrand/><AppearanceSelector /></div></header><main id="help-content" className="container help-page" tabIndex={-1}><p className="pill">GUÍA DE LA APP · PRELANZAMIENTO</p><h1>Centro de ayuda</h1><p>Preguntas frecuentes sobre los flujos locales de MiEnfermero. Las funciones pendientes siguen identificadas; esta página no registra cuentas, consentimientos ni solicitudes.</p><label htmlFor="help-search">Buscar ayuda</label><input id="help-search" type="search" value={query} onChange={event=>setQuery(event.target.value)} placeholder="Buscar preguntas frecuentes…" /><label htmlFor="help-category">Categoría</label><select id="help-category" value={category} onChange={event=>setCategory(event.target.value)}><option value="">Todas</option>{HELP_CATEGORIES.map(item=><option key={item}>{item}</option>)}</select><p role="status">{articles.length} {articles.length === 1 ? 'artículo' : 'artículos'}</p>{articles.map(article=><details key={article.id} id={article.id}><summary>{article.title}</summary><p className="help-category">{article.category}</p><ol>{article.steps.map(text=><li key={text}>{text}</li>)}</ol>{article.screenshots?.map(id=>{const image=HELP_SCREENSHOTS[id];return image ? <figure className={image.width>900 ? 'help-shot help-shot-wide' : 'help-shot'} key={id}><div><img className="help-shot-light" src={helpScreenshotBase + image.files.light} width={image.width} height={image.height} alt={image.alt} loading="lazy" /><img className="help-shot-dark" src={helpScreenshotBase + image.files.dark} width={image.width} height={image.height} alt={image.alt} loading="lazy" /></div><figcaption>{image.caption}<span>Captura real de la versión web de la app · datos de demostración.</span></figcaption></figure> : null;})}</details>)}<p>En la app, abre Ayuda para ver el tutorial de nuevo o acceder a los canales de soporte.</p><a href="/mienfermero/">Volver a MiEnfermero</a></main></>;
}
