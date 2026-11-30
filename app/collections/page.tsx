import type { Metadata } from 'next';
import { SiteHeader } from '@/components/site-header';
export const metadata: Metadata = { title: 'Collections — LENGTA', description: 'Explore the LENGTA intimate-fashion universe: lace, sculpted silhouettes and after-hours dressing.' };
const edits = [
 { slug:'the-art-of-lace',number:'01',title:'The Art of Lace',subtitle:'Intricate textures. Unmistakable presence.',description:'A celebration of delicate pattern, considered transparency and the expressive beauty of lace.',tone:'lace' },
 { slug:'sculpted-silhouettes',number:'02',title:'Sculpted Silhouettes',subtitle:'Corsetry and considered construction.',description:'A study of line, structure and form—where the silhouette is designed with intention.',tone:'sculpted' },
 { slug:'after-hours',number:'03',title:'After Hours',subtitle:'Nightwear with a point of view.',description:'A softer expression of confidence, created for the hours that belong entirely to you.',tone:'hours' },
];
export default function CollectionsPage() { return <main>
 <div className="announcement">A different kind of confidence. <span>OWN THE BEAUTY.</span></div><SiteHeader />
 <section className="collection-intro"><p className="eyebrow">THE LENGTA UNIVERSE / 001—003</p><h1>Collections<br/><em>with conviction.</em></h1><p>Distinct expressions. One uncompromising point of view. Discover the design languages shaping LENGTA.</p></section>
 <section className="collection-list" aria-label="LENGTA collection edits">{edits.map(edit=><article className="collection-feature" key={edit.slug}>
  <a className={`collection-visual collection-visual--${edit.tone}`} href={`/collections/${edit.slug}`} aria-label={`Explore ${edit.title}`}><span className="collection-number">{edit.number}</span><span className="collection-monogram">L.</span><span className="collection-visual-caption">LENGTA / OWN THE BEAUTY</span></a>
  <div className="collection-feature-copy"><p className="eyebrow">THE COLLECTION EDIT / {edit.number}</p><h2>{edit.title}</h2><p className="collection-subtitle">{edit.subtitle}</p><p className="collection-description">{edit.description}</p><a className="text-link" href={`/collections/${edit.slug}`}>Discover the edit <span aria-hidden="true">↗</span></a></div>
 </article>)}</section>
 <section className="collection-note"><p className="eyebrow">A NOTE ON THE COLLECTIONS</p><p>These pages introduce the LENGTA design direction. Product specifications, availability and pricing will be published only after final product and commercial validation.</p></section>
 <footer className="site-footer"><a className="footer-wordmark" href="/">LENGTA</a><p>OWN THE BEAUTY.</p><small>© {new Date().getFullYear()} LENGTA. ALL RIGHTS RESERVED.</small></footer>
 </main>; }