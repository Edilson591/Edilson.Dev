import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { useTranslation } from "@/context/Transalation/TranslationContext";

export function About() {
  const { t } = useTranslation();

  return (
    <section id="about" className="section-container bg-bg-secondary/10">
      <Container>
        <SectionTitle
          title={t.about.title}
          subtitle={t.about.subtitle}
        />

        <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-12 items-center">
          {/* Image/Visual */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] max-w-sm mx-auto lg:mx-0">
              {/* Decorative elements */}
              <div className="absolute -top-4 -left-4 w-full h-full bg-primary/20 rounded-2xl" />
              <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-primary rounded-2xl" />

              {/* Main content */}
              <div className="relative h-full overflow-hidden rounded-2xl bg-bg-secondary/30">
                <img src="/Imagens/profile-photo.webp" alt="Edilson Luciano" loading="lazy" className="h-full w-full object-cover" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#142552] to-transparent p-6 pt-20 text-white">
                  <h3 className="text-2xl font-bold">Edilson Luciano</h3>
                  <p className="font-medium text-primary">{t.about.role}</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-7"
          >
            <div className="max-w-none space-y-5 text-lg">
              <p className="text-text/80 leading-relaxed">
                {t.about.bio1}
              </p>

              <p className="text-text/80 leading-relaxed">
                {t.about.bio2}
              </p>

              <p className="text-text/80 leading-relaxed">
                {t.about.bio3}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {[
                "React",
                "TypeScript",
                "Node.js",
                "Laravel",
                "PostgreSQL",
                "Tailwind CSS",
              ].map((tech) => (
                <motion.span
                  key={tech}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.1 }}
                  className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium"
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>

      </Container>
    </section>
  );
}
