import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { 
  Phone, Calendar, MessageSquare, Star, 
  Wrench, Disc, Droplets, MapPin, Clock, ShieldCheck
} from "lucide-react";
import { motion } from "framer-motion";

import Header from "@/components/Header";
import ChatWidget from "@/components/ChatWidget";
import ServiceCard from "@/components/ServiceCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form, FormControl, FormField, FormItem, FormLabel, FormMessage
} from "@/components/ui/form";
import { insertLeadSchema } from "@shared/schema";
import { useCreateLead } from "@/hooks/use-leads";

// Import images
import droneHero from "@assets/Screenshot_2026-01-18_161026_1768782630408.png";
import serviceImg from "@assets/image_1768782652805.png";
import referenceImg from "@assets/image_(3)_1768782683217.png";

// Extend schema for form validation
const formSchema = insertLeadSchema.extend({
  phone: z.string().min(10, "Numéro de téléphone invalide"),
  name: z.string().min(2, "Nom trop court"),
  message: z.string().optional(),
});

export default function Home() {
  const createLead = useCreateLead();
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      phone: "",
      message: "",
      type: "contact"
    },
  });

  const onSubmit = (data: z.infer<typeof formSchema>) => {
    createLead.mutate(data, {
      onSuccess: () => form.reset(),
    });
  };

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 overflow-x-hidden">
      <Header />

      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background Image with Parallax-like effect */}
        <div className="absolute inset-0 z-0">
          <img 
            src={droneHero} 
            alt="Garage Multimarques Vue Drone" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/60 to-slate-900/90" />
        </div>

        {/* Hero Content */}
        <div className="container relative z-10 px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className="text-accent font-bold tracking-widest uppercase text-sm md:text-base mb-4">
              Garage Multimarques Port-de-Bouc
            </h2>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-6 leading-tight font-display tracking-tight text-shadow-lg">
              ENTRETIEN & MÉCANIQUE <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-300">
                AUTO TOUTES MARQUES
              </span>
            </h1>
            <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-10 font-medium leading-relaxed">
              Diagnostic précis, réparations durables et garantie constructeur préservée. 
              Votre véhicule entre de bonnes mains.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button 
                size="lg" 
                className="bg-accent hover:bg-accent/90 text-white font-bold px-8 py-6 text-lg rounded-full shadow-lg shadow-accent/25 w-full sm:w-auto transition-transform hover:-translate-y-1"
                onClick={scrollToContact}
              >
                <Calendar className="mr-2 h-5 w-5" />
                PRENDRE RDV
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-slate-900 font-bold px-8 py-6 text-lg rounded-full w-full sm:w-auto backdrop-blur-sm"
                asChild
              >
                <a href="#services">
                  <Wrench className="mr-2 h-5 w-5" />
                  NOS SERVICES
                </a>
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Decorative Bottom Wave/Curve could go here */}
      </section>

      {/* Services Grid */}
      <section id="services" className="py-24 bg-white relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-display">NOS FORFAITS</h2>
            <div className="w-24 h-1.5 bg-accent mx-auto rounded-full" />
            <p className="mt-4 text-slate-500 font-medium">Transparence totale sur les prix et les prestations.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <ServiceCard 
              title="PNEUMATIQUES" 
              price="15€"
              description="Montage, équilibrage et valvage. Large choix de marques premium et budget."
              icon={<Disc className="w-10 h-10" />}
              delay={0.1}
            />
            <ServiceCard 
              title="VIDANGE" 
              price="49€"
              description="Huile haute performance, remplacement filtre à huile et points de contrôle sécurité."
              icon={<Droplets className="w-10 h-10" />}
              featured={true}
              delay={0.2}
            />
            <ServiceCard 
              title="MÉCANIQUE GÉNÉRALE" 
              description="Distribution, embrayage, freinage, amortisseurs. Diagnostic électronique complet."
              icon={<Wrench className="w-10 h-10" />}
              delay={0.3}
            />
          </div>
        </div>

        {/* Floating Image Decoration */}
        <div className="hidden lg:block absolute -right-20 top-40 w-64 opacity-20 pointer-events-none">
           <img src={serviceImg} alt="Decoration" className="rounded-full" />
        </div>
      </section>

      {/* Trust/Guarantee Section */}
      <section className="py-20 bg-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-black mb-6 font-display leading-tight">
                GARANTIE CONSTRUCTEUR <span className="text-accent">PRÉSERVÉE</span>
              </h2>
              <p className="text-lg text-slate-300 mb-8 leading-relaxed">
                Chez Centre Auto Okay, nous respectons scrupuleusement le carnet d'entretien de votre véhicule. 
                Utilisation de pièces d'origine ou équivalentes pour maintenir votre garantie active.
              </p>
              <ul className="space-y-4">
                {[
                  "Devis gratuit et immédiat",
                  "Pièces garanties 1 an minimum",
                  "Véhicule de courtoisie disponible",
                  "Paiement en 3x ou 4x sans frais"
                ].map((item, i) => (
                  <li key={i} className="flex items-center text-lg font-medium">
                    <ShieldCheck className="w-6 h-6 text-accent mr-3 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-accent rounded-2xl transform rotate-3 opacity-20 translate-x-4 translate-y-4"></div>
              <img 
                src={referenceImg} 
                alt="Atelier mécanique propre" 
                className="rounded-2xl shadow-2xl border-4 border-white/10 relative z-10 w-full object-cover h-[400px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-display">AVIS CLIENTS</h2>
            <div className="flex justify-center gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <p className="font-medium text-slate-600">Note moyenne 4.8/5 sur Google</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              { text: "Service rapide et honnête. J'ai économisé 150€ par rapport au devis de la concession !", author: "Marc D." },
              { text: "Prix corrects pour la région. L'équipe explique bien les réparations à faire sans pousser à la consommation.", author: "Sophie L." },
              { text: "Montage de pneus fait en 30 minutes chrono. Accueil sympa et café offert. Je recommande.", author: "Karim B." }
            ].map((review, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 relative"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-slate-700 mb-6 italic leading-relaxed">"{review.text}"</p>
                <div className="font-bold text-primary font-display">{review.author}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-white relative">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-2 font-display">PRENDRE RDV</h2>
              <p className="text-slate-500 mb-8">Remplissez ce formulaire, nous vous rappelons dans l'heure.</p>
              
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Nom complet</FormLabel>
                          <FormControl>
                            <Input placeholder="Votre nom" {...field} className="bg-slate-50 border-slate-200 h-12" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Téléphone</FormLabel>
                          <FormControl>
                            <Input placeholder="06 12 34 56 78" {...field} className="bg-slate-50 border-slate-200 h-12" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Message (Marque, Modèle, Problème...)</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Bonjour, je voudrais un devis pour..." 
                            {...field} 
                            className="bg-slate-50 border-slate-200 min-h-[120px]"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button 
                    type="submit" 
                    className="w-full h-12 text-lg font-bold bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20"
                    disabled={createLead.isPending}
                  >
                    {createLead.isPending ? "Envoi en cours..." : "ENVOYER LA DEMANDE"}
                  </Button>
                </form>
              </Form>
            </div>

            {/* Info & Map */}
            <div className="flex flex-col h-full">
              <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 h-full">
                <h3 className="text-2xl font-bold mb-8 font-display">Informations</h3>
                
                <div className="space-y-6 mb-8">
                  <div className="flex items-start">
                    <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center mr-4 shrink-0">
                      <MapPin className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">Adresse</p>
                      <p className="text-slate-600">RN 568 - Quartier Milan Sud<br/>13110 Port-de-Bouc</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center mr-4 shrink-0">
                      <Phone className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">Téléphone</p>
                      <a href="tel:0442064060" className="text-slate-600 hover:text-accent font-medium text-lg">04 42 06 40 60</a>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center mr-4 shrink-0">
                      <Clock className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">Horaires</p>
                      <p className="text-slate-600">Lun - Ven: 8h30 - 12h00 / 14h00 - 18h30</p>
                      <p className="text-slate-600">Sam: 9h00 - 12h00</p>
                    </div>
                  </div>
                </div>

                {/* Map */}
                <div className="w-full h-[250px] rounded-2xl overflow-hidden shadow-inner border border-slate-200">
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2903.957545645318!2d4.9806433!3d43.4077309!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12b6276854e42701%3A0x4468f7035d8b870e!2sPort-de-Bouc!5e0!3m2!1sen!2sfr!4v1642589000000!5m2!1sen!2sfr" 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen 
                    loading="lazy"
                  ></iframe>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl font-black text-white font-display mb-2">CENTRE AUTO OKAY</h2>
          <p className="text-sm opacity-60 mb-8">Votre expert mécanique à Port-de-Bouc</p>
          <div className="flex justify-center gap-6 text-sm font-medium">
            <a href="#" className="hover:text-white transition-colors">Mentions Légales</a>
            <a href="#" className="hover:text-white transition-colors">Politique de Confidentialité</a>
            <a href="#" className="hover:text-white transition-colors">Plan du site</a>
          </div>
          <p className="mt-8 text-xs opacity-40">© {new Date().getFullYear()} Centre Auto Okay. Tous droits réservés.</p>
        </div>
      </footer>

      {/* Mobile Sticky Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 p-3 flex gap-3 z-40 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
        <Button className="flex-1 bg-primary hover:bg-primary/90 font-bold" asChild>
          <a href="tel:0442064060">
            <Phone className="w-4 h-4 mr-2" />
            APPELER
          </a>
        </Button>
        <Button 
          className="flex-1 bg-accent hover:bg-accent/90 font-bold"
          onClick={scrollToContact}
        >
          <MessageSquare className="w-4 h-4 mr-2" />
          DEVIS
        </Button>
      </div>

      <ChatWidget />
    </div>
  );
}
