import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SiteHeader } from '@/components/site-header';
const edits = {
 'the-art-of-lace':{number:'01',title:'The Art of Lace',subtitle:'Intricate textures. Unmistakable presence.',intro:'An exploration of lace as both detail and statement. Delicate pattern meets a confident point of view.',details:['Intricate pattern and tactile contrast','Thoughtful balance of reveal and coverage','A modern approach to romantic codes'],tone:'lace'},
 'sculpted-silhouettes':{number:'02',title:'Sculpted Silhouettes',subtitle:'Corsetry and considered construction.',intro:'A study in structure, proportion and line. Designed around the expressive power of silhouette.',details:['Architectural lines and sculptural details','Corsetry-informed design language','Form-led styling with considered finishing'],tone:'sculpted'},
 'after-hours':{number:'03',title:'After Hours',subtitle:'Nightwear with a point of view.',intro:'An invitation to define your own evening uniform, with softness, confidence and a sense of occasion.',details:['Fluid shapes and elegant proportions','An elevated approach to private dressing','Designed for expressive personal style'],tone:'hours'}
} as const;
type EditSlug=keyof typeof edits;
const isEditSlug=(slug:string):slug is EditSlug=>Object.prototype.hasOwnProperty.call(edits,slug);
export function generateStaticParams(){return Object.keys(edits).map(slug=>({slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;if(!isEditSlug(slug))return {title:'Collection not found — LENGTA'};return {title:`${edits[slug].title} — LENGTA`,description:edits[slug].subtitle};}
export default async function CollectionDetail({params}:{params:Promise<{slug:string}>}){const {slug}=await params;if(!isEditSlug(slug))notFound();const edit=edits[slug];return <main>
 <div className="announcement">A different kind of confidence. <span>OWN THE BEAUTY.</span></div><SiteHeader/>
 <section className="edit-detail"><a className="back-link" href="/collections">← All collections</a>
 <div className={`edit-detail-art collection-visual--${edit.tone}`}><span className="collection-number">{edit.number}</span><span className="collection-monogram">L.</span><span className="collection-visual-caption">LENGTA / OWN THE BEAUTY</span></div>
 <div className="edit-detail-copy"><p className="eyebrow">THE LENGTA COLLECTION EDIT / {edit.number}</p><h1>{edit.title}</h1><p className="edit-detail-subtitle">{edit.subtitle}</p><p className="edit-detail-intro">{edit.intro}</p><ul>{edit.details.map(detail=><li key={detail}>{detail}</li>)}</ul><p className="availability-note">Collection development in progress. Final styles, materials, sizing, pricing and availability will be confirmed before release.</p><a className="text-link" href="/collections">Explore other edits <span aria-hidden="true">↗</span></a></div>
 </section><footer className="site-footer"><a className="footer-wordmark" href="/">LENGTA</a><p>OWN THE BEAUTY.</p><small>© {new Date().getFullYear()} LENGTA. ALL RIGHTS RESERVED.</small></footer></main>;}