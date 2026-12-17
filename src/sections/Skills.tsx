import { motion } from 'framer-motion';
import { Braces, Database, Layers3, Server } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { SectionTitle } from '@/components/shared/SectionTitle';
import { skillGroups } from '@/data/skills';
import { useTranslation } from '@/context/Transalation/TranslationContext';

const icons = {
  frontend: Braces,
  backend: Server,
  data: Database,
  engineering: Layers3,
};

export function Skills() {
  const { t, lang } = useTranslation();
  const englishLabels: Record<string, string> = {
    'Autenticação': 'Authentication',
    'Autorização': 'Authorization',
    'Idempotência': 'Idempotency',
    'Filas': 'Queues',
    'Testes': 'Testing',
    'Integração entre serviços': 'Service integration',
    'Portfólio': 'Portfolio',
    'Plataforma Educacional': 'Educational Platform',
  };
  const translateLabel = (label: string) => lang === 'en' ? englishLabels[label] ?? label : label;

  return (
    <section id="skills" className="section-container">
      <Container>
        <SectionTitle title={t.skills.title} subtitle={t.skills.subtitle} />
        <div className="grid gap-6 md:grid-cols-2">
          {skillGroups.map((group, index) => {
            const Icon = icons[group.id];
            return (
              <motion.article
                key={group.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="rounded-2xl border border-bg-secondary/30 bg-bg p-6 shadow-sm transition-colors hover:border-primary/60"
              >
                <div className="mb-5 flex items-center gap-3">
                  <span className="rounded-xl bg-primary/15 p-3 text-primary"><Icon aria-hidden="true" size={24} /></span>
                  <h3 className="text-xl font-bold text-text">{t.skills.categories[group.id]}</h3>
                </div>
                <ul className="flex flex-wrap gap-2" aria-label={t.skills.categories[group.id]}>
                  {group.items.map((item) => <li key={item} className="rounded-full bg-bg-secondary/20 px-3 py-2 text-sm font-medium text-text/80">{translateLabel(item)}</li>)}
                </ul>
                <p className="mt-5 border-t border-bg-secondary/30 pt-4 text-sm text-text/60">
                  <strong className="text-text/75">{t.skills.appliedIn}:</strong> {group.projects.map(translateLabel).join(' · ')}
                </p>
              </motion.article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
