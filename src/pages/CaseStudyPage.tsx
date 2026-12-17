import { useEffect } from 'react';
import { ArrowLeft, ExternalLink, Github, Info } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Badge } from '@/components/ui/Badge';
import { caseStudies } from '@/data/caseStudies';
import { useTranslation } from '@/context/Transalation/TranslationContext';

export function CaseStudyPage({ slug }: { slug: string }) {
  const { lang } = useTranslation();
  const study = caseStudies[lang][slug];

  useEffect(() => {
    if (!study) return;
    document.title = `${study.title} | Edilson Luciano`;
    document.querySelector<HTMLMetaElement>('meta[name="description"]')?.setAttribute('content', study.summary);
    document.querySelector<HTMLMetaElement>('meta[property="og:title"]')?.setAttribute('content', study.title);
    document.querySelector<HTMLMetaElement>('meta[property="og:description"]')?.setAttribute('content', study.summary);
    document.querySelector<HTMLMetaElement>('meta[property="og:url"]')?.setAttribute('content', window.location.href);
    document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.setAttribute('href', window.location.href);
    window.scrollTo(0, 0);
  }, [study]);

  if (!study) return <div className="min-h-screen bg-bg text-text"><Navbar /><main className="flex min-h-[70vh] items-center justify-center px-4 pt-24 text-center"><div><p className="mb-5 text-2xl font-bold">{lang === 'pt' ? 'Estudo de caso não encontrado' : 'Case study not found'}</p><a href="/#projects" className="text-primary underline">{lang === 'pt' ? 'Voltar aos projetos' : 'Back to projects'}</a></div></main><Footer /></div>;

  return (
    <div className="min-h-screen bg-bg text-text">
      <Navbar />
      <main>
        <header className="relative overflow-hidden border-b border-bg-secondary/30 bg-[#142552] pb-16 pt-32 text-white md:pb-24 md:pt-40">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(234,172,53,0.24),_transparent_40%)]" />
          <Container className="relative">
            <a href="/#projects" className="mb-8 inline-flex items-center gap-2 text-sm text-white/75 transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"><ArrowLeft size={17} />{lang === 'pt' ? 'Voltar aos projetos' : 'Back to projects'}</a>
            <div className="max-w-4xl">
              <div className="mb-5 flex flex-wrap items-center gap-3"><span className="text-sm font-bold uppercase tracking-[0.18em] text-primary">{study.eyebrow}</span><span className="rounded-full border border-white/20 px-3 py-1 text-xs font-semibold">{study.status}</span></div>
              <h1 className="text-balance text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">{study.title}</h1>
              <p className="mt-6 max-w-3xl text-lg leading-relaxed text-white/75 md:text-xl">{study.summary}</p>
              <div className="mt-8 flex flex-wrap gap-2">{study.technologies.map((technology) => <Badge key={technology} className="border-white/20 bg-white/10 text-white">{technology}</Badge>)}</div>
            </div>
          </Container>
        </header>

        <Container className="py-12 md:py-20">
          {study.notice && <aside className="mb-12 flex gap-4 rounded-2xl border border-primary/50 bg-primary/10 p-5 text-text/80"><Info className="mt-0.5 shrink-0 text-primary" aria-hidden="true" /><p className="leading-relaxed">{study.notice}</p></aside>}
          <section aria-labelledby="architecture-title" className="mb-16">
            <p className="mb-2 text-sm font-bold uppercase tracking-wider text-primary">{lang === 'pt' ? 'Visão conceitual' : 'Conceptual view'}</p>
            <h2 id="architecture-title" className="mb-7 text-3xl font-bold">{lang === 'pt' ? 'Arquitetura do fluxo' : 'Flow architecture'}</h2>
            <div className="grid gap-3 md:grid-cols-4">
              {study.architecture.map((node, index) => <div key={node.label} className="relative rounded-2xl border border-bg-secondary/40 bg-bg-secondary/10 p-5 md:min-h-40"><span className="mb-5 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-[#142552]">{index + 1}</span><h3 className="font-bold">{node.label}</h3><p className="mt-2 text-sm leading-relaxed text-text/65">{node.detail}</p>{index < study.architecture.length - 1 && <span className="absolute -right-3 top-1/2 z-10 hidden text-primary md:block" aria-hidden="true">→</span>}</div>)}
            </div>
          </section>
          <div className="grid gap-x-16 gap-y-12 lg:grid-cols-2">
            {study.sections.map((section, index) => <section key={section.title} className="border-t border-bg-secondary/40 pt-6"><span className="text-sm font-bold text-primary">{String(index + 1).padStart(2, '0')}</span><h2 className="mt-2 text-2xl font-bold">{section.title}</h2><p className="mt-4 leading-relaxed text-text/70">{section.body}</p>{section.items && <ul className="mt-5 space-y-2">{section.items.map((item) => <li key={item} className="flex gap-3 text-sm text-text/70"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />{item}</li>)}</ul>}</section>)}
          </div>
          {study.links && <div className="mt-16 flex flex-wrap gap-4 rounded-2xl bg-[#142552] p-6 text-white md:p-8"><div className="mr-auto"><h2 className="text-xl font-bold">{lang === 'pt' ? 'Explorar o projeto' : 'Explore the project'}</h2><p className="mt-1 text-sm text-white/65">{lang === 'pt' ? 'Acesse apenas os recursos públicos autorizados.' : 'Access authorized public resources only.'}</p></div>{study.links.demo && <a href={study.links.demo} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-4 font-semibold text-[#142552] hover:bg-[#d99a2b]">Demo <ExternalLink size={17} /></a>}{study.links.code && <a href={study.links.code} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/30 px-4 font-semibold hover:border-primary hover:text-primary">GitHub <Github size={17} /></a>}</div>}
        </Container>
      </main>
      <Footer />
    </div>
  );
}
