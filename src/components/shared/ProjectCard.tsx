import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ExternalLink, Github, TimerReset } from 'lucide-react';
import { useTranslation } from '@/context/Transalation/TranslationContext';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { ProjectModal } from '@/components/shared/ProjectModal';
import type { Project } from '@/types';
import { cn } from '@/utils/cn';

interface ProjectCardProps {
  project: Project;
  index: number;
  featured?: boolean;
}

export function ProjectCard({ project, index, featured = false }: ProjectCardProps) {
  const { t } = useTranslation();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const statusLabel = project.status ? t.projectCard[project.status] : null;

  return (
    <>
      <motion.article
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: index * 0.08 }}
        className="h-full"
      >
        <Card className={cn('flex h-full flex-col overflow-hidden border-bg-secondary/30 transition-all hover:-translate-y-1 hover:border-primary/60 hover:shadow-xl', featured && 'border-primary/30')}>
          <div className={cn('relative overflow-hidden bg-[#142552]', featured ? 'aspect-[16/9]' : 'aspect-[16/8]')}>
            {project.image ? (
              <img src={project.image} alt={`Captura de tela do projeto ${project.title}`} loading="lazy" decoding="async" className="h-full w-full object-cover object-top" />
            ) : (
              <div className="flex h-full items-center justify-center bg-[radial-gradient(circle_at_top_right,_rgba(234,172,53,0.35),_transparent_45%)] p-8 text-white">
                <div className="w-full max-w-sm rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-sm">
                  <div className="mb-4 flex items-center gap-3"><TimerReset className="text-primary" /><span className="font-semibold">Já Agendei</span></div>
                  <div className="grid grid-cols-3 gap-2" aria-hidden="true">
                    {['09:00', '09:30', '10:00', '10:30', '11:00', '11:30'].map((time, timeIndex) => <span key={time} className={cn('rounded-lg border px-2 py-2 text-center text-xs', timeIndex === 1 ? 'border-primary bg-primary text-[#142552]' : 'border-white/20')}>{time}</span>)}
                  </div>
                </div>
              </div>
            )}
            {statusLabel && <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-[#142552]/90 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">{statusLabel}</span>}
          </div>

          <div className="flex flex-1 flex-col">
            <CardHeader className="space-y-3">
              <CardTitle className={featured ? 'text-2xl' : undefined}>{project.title}</CardTitle>
              <CardDescription className="leading-relaxed">{project.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 space-y-5">
              {project.challenge && <div className="rounded-xl border-l-4 border-primary bg-primary/10 p-4"><p className="mb-1 text-xs font-bold uppercase tracking-wider text-primary">{t.projectCard.challenge}</p><p className="text-sm leading-relaxed text-text/75">{project.challenge}</p></div>}
              {project.highlights && <ul className="space-y-2 text-sm text-text/70">{project.highlights.map((item) => <li key={item} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />{item}</li>)}</ul>}
              <div className="flex flex-wrap gap-2">{project.tags.map((tag) => <Badge key={tag} variant="outline">{tag}</Badge>)}</div>
            </CardContent>
            <CardFooter className="flex flex-wrap gap-3">
              {project.caseStudyUrl ? <a href={project.caseStudyUrl} className="inline-flex min-h-11 flex-1 items-center justify-center rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-[#142552] transition-colors hover:bg-[#d99a2b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2">{t.projectCard.caseStudy}<ArrowRight size={17} className="ml-2" /></a> : project.details ? <Button size="sm" className="min-h-11 flex-1" onClick={() => setIsModalOpen(true)}>{t.projectCard.viewDetails}</Button> : null}
              {project.demoUrl && <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" aria-label={`${t.projectCard.viewDemo}: ${project.title}`} className="inline-flex min-h-11 items-center justify-center rounded-lg border border-bg-secondary/50 px-3 text-text transition-colors hover:border-primary hover:text-primary"><ExternalLink size={18} /></a>}
              {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`${t.projectCard.viewCode}: ${project.title}`} className="inline-flex min-h-11 items-center justify-center rounded-lg border border-bg-secondary/50 px-3 text-text transition-colors hover:border-primary hover:text-primary"><Github size={18} /></a>}
            </CardFooter>
          </div>
        </Card>
      </motion.article>
      {project.details && !project.caseStudyUrl && <ProjectModal project={project} isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />}
    </>
  );
}
