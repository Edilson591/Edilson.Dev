import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Send, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { Button } from "@/components/ui/Button";
import { cn } from "@/utils/cn";
import emailjs from "@emailjs/browser";
import { useTranslation } from "@/context/Transalation/TranslationContext";
import { Toast } from "@/components/ui/Toast";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { t, lang } = useTranslation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const fields = new FormData(e.currentTarget as HTMLFormElement);
    const name = String(fields.get('name') ?? '');
    const email = String(fields.get('email') ?? '');
    const message = String(fields.get('message') ?? '');
    setIsSubmitting(true);

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      Toast.error(lang === 'pt' ? "Formulário temporariamente indisponível" : "Form temporarily unavailable");
      setIsSubmitting(false);
      return;
    }

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          name,
          from_name: name,
          email,
          reply_to: email,
          message,
        },
        { publicKey },
      );

      Toast.success(lang === 'pt' ? "Mensagem enviada com sucesso!" : "Message sent successfully!");
      setIsSubmitted(true);
      setFormData({ name: "", email: "", message: "" });

      // Reset success message after 5 seconds
      setTimeout(() => setIsSubmitted(false), 5000);
    } catch (error) {
      console.error("Error sending email:", error);
      const emailJsError = error as { status?: number; text?: string };
      if (emailJsError.status === 412) {
        Toast.error(lang === 'pt'
          ? "Serviço de e-mail desconectado. Reconecte a conta no EmailJS."
          : "Email service disconnected. Reconnect the account in EmailJS.");
        setIsSubmitted(false);
        return;
      }
      const details = emailJsError.text ? `: ${emailJsError.text}` : emailJsError.status ? ` (${emailJsError.status})` : '';
      Toast.error(`${lang === 'pt' ? "Erro ao enviar mensagem" : "Error sending message"}${details}`);
      setIsSubmitted(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "edilson591@gmail.com",
      href: "mailto:edilson591@gmail.com",
    },
    {
      icon: Phone,
      label: t.contact.phone,
      value: "+55 (82) 99622-7970",
      href: "tel:+5582996227970",
    },
    {
      icon: MapPin,
      label: t.contact.location,
      value: "Brasil",
      href: "#",
    },
  ];

  // const socialLinks = [
  //   {
  //     icon: Github,
  //     label: "GitHub",
  //     href: "https://github.com",
  //     color: "hover:bg-gray-800",
  //   },
  //   {
  //     icon: Linkedin,
  //     label: "LinkedIn",
  //     href: "https://linkedin.com",
  //     color: "hover:bg-blue-600",
  //   },
  // ];

  return (
    <section id="contact" className="section-container bg-bg-secondary/10">
      <Container>
        <SectionTitle title={t.contact.title} subtitle={t.contact.subtitle} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-bold text-text mb-4">
                {t.contact.heading}
              </h3>
              <p className="text-text/70 leading-relaxed">
                {t.contact.description}
              </p>
            </div>

            {/* Contact Details */}
            <div className="space-y-4">
              {contactInfo.map((item, index) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ x: 5 }}
                  onClick={(e) => {
                    if (item.href === "#") {
                      e.preventDefault();
                    }
                  }}
                  className="flex items-center gap-4 p-4 rounded-xl bg-bg-secondary/20 border border-bg-secondary/30 hover:border-primary/50 transition-all"
                >
                  <div className="p-3 bg-primary/10 rounded-lg text-primary">
                    <item.icon size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-text/60">{item.label}</p>
                    <p className="font-medium text-text">{item.value}</p>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Social Links */}
            {/* <div>
              <h4 className="text-lg font-semibold text-text mb-4">
                Redes Sociais
              </h4>
              <div className="flex gap-4">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -5, scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className={cn(
                      "p-4 rounded-xl bg-bg-secondary/30 text-text transition-all",
                      "hover:text-white",
                      social.color,
                    )}
                    aria-label={social.label}
                  >
                    <social.icon size={24} />
                  </motion.a>
                ))}
              </div>
            </div> */}
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form
              onSubmit={handleSubmit}
              {...{ toolname: 'enviar_mensagem', tooldescription: 'Envia uma mensagem de contato para Edilson Luciano com nome, e-mail e mensagem.' }}
              className="p-8 rounded-2xl bg-bg-secondary/20 border border-bg-secondary/30"
            >
              <div className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-text mb-2"
                  >
                    {t.contact.form.name}
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className={cn(
                      "w-full px-4 py-3 rounded-lg bg-bg border border-bg-secondary/50",
                      "text-text placeholder:text-text/40",
                      "focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20",
                      "transition-all",
                    )}
                    placeholder={t.contact.form.namePlaceholder}
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-text mb-2"
                  >
                    {t.contact.form.email}
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className={cn(
                      "w-full px-4 py-3 rounded-lg bg-bg border border-bg-secondary/50",
                      "text-text placeholder:text-text/40",
                      "focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20",
                      "transition-all",
                    )}
                    placeholder={t.contact.form.emailPlaceholder}
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-text mb-2"
                  >
                    {t.contact.form.message}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className={cn(
                      "w-full px-4 py-3 rounded-lg bg-bg border border-bg-secondary/50",
                      "text-text placeholder:text-text/40 resize-none",
                      "focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20",
                      "transition-all",
                    )}
                    placeholder={t.contact.form.messagePlaceholder}
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full"
                  isLoading={isSubmitting}
                  disabled={isSubmitted}
                >
                  {isSubmitted ? (
                    <>{t.contact.form.submitted}</>
                  ) : (
                    <>
                      <Send size={18} className="mr-2" />
                      {t.contact.form.submit}
                    </>
                  )}
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
