"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import HeroSplitDualMedia from '@/components/sections/hero/HeroSplitDualMedia';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import PricingCardOne from '@/components/sections/pricing/PricingCardOne';
import ContactFaq from '@/components/sections/contact/ContactFaq';
import TestimonialCardSix from '@/components/sections/testimonial/TestimonialCardSix';
import TextAbout from '@/components/sections/about/TextAbout';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import { Flame, Star, UtensilsCrossed, Sparkles, Zap, Scale, Droplets, Phone, MapPin, Heart } from 'lucide-react';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="bounce-effect"
      defaultTextAnimation="background-highlight"
      borderRadius="pill"
      contentWidth="small"
      sizing="medium"
      background="noise"
      cardStyle="gradient-bordered"
      primaryButtonStyle="radial-glow"
      secondaryButtonStyle="solid"
      headingFontWeight="medium"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleApple
          brandName="Restaurante Chino"
          navItems={[
            { name: "Home", id: "hero" },
            { name: "Platos Destacados", id: "featured" },
            { name: "Menú", id: "menu" },
            { name: "Reservas", id: "reservations" },
            { name: "Ubicación", id: "location" }
          ]}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplitDualMedia
          title="Bienvenido a Nuestro Restaurante Chino"
          description="Experimenta la auténtica cocina china con recetas tradicionales, ingredientes de calidad premium y un ambiente elegante. Cada plato es preparado por nuestros maestros chefs con técnicas milenarias. Desde dim sum hasta pekinés, descubre sabores genuinos de China."
          tag="Auténtica Cocina China"
          tagIcon={Flame}
          tagAnimation="slide-up"
          buttons={[
            { text: "Hacer Reserva", href: "#reservations" },
            { text: "Ver Menú", href: "#menu" }
          ]}
          buttonAnimation="slide-up"
          mediaItems={[
            {
              imageSrc: "http://img.b2bpic.net/free-photo/top-view-fish-chips-with-selection-sauces-cutlery_23-2148784861.jpg",              imageAlt: "Auténtico plato de la cocina china"
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/delicious-matcha-tea-scene_23-2151844282.jpg?_wi=1",              imageAlt: "Té tradicional chino"
            }
          ]}
          mediaAnimation="slide-up"
          rating={5}
          ratingText="Amado por nuestros comensales"
          background={{ variant: "plain" }}
        />
      </div>

      <div id="featured" data-section="featured">
        <ProductCardOne
          title="Platos Destacados"
          description="Descubre nuestras especialidades más refinadas, preparadas con ingredientes importados directamente de China y técnicas culinarias ancestrales."
          tag="Especialidades de la Casa"
          tagIcon={Star}
          tagAnimation="slide-up"
          products={[
            {
              id: "1",              name: "Pato Pekinés con Fideos",              price: "24,95€",              imageSrc: "http://img.b2bpic.net/free-photo/close-up-hands-holding-drink_23-2148896941.jpg",              imageAlt: "Pato pekinés tradicional con fideos"
            },
            {
              id: "2",              name: "Dim Sum Variado",              price: "18,95€",              imageSrc: "http://img.b2bpic.net/free-photo/boneless-chicken-corn-arrangement_23-2149973035.jpg",              imageAlt: "Surtido de dim sum casero"
            },
            {
              id: "3",              name: "Té Oolong Premium",              price: "6,50€",              imageSrc: "http://img.b2bpic.net/free-photo/delicious-matcha-tea-scene_23-2151844282.jpg?_wi=2",              imageAlt: "Té oolong tradicional chino"
            }
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          buttons={[
            { text: "Ver Todo el Menú", href: "#menu" }
          ]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="menu" data-section="menu">
        <PricingCardOne
          title="Nuestro Menú"
          description="Una cuidada selección de platos de la cocina regional china. Cada categoría ofrece opciones desde el nivel iniciado hasta el más exquisito paladar."
          tag="Opciones Refinadas"
          tagIcon={UtensilsCrossed}
          tagAnimation="slide-up"
          plans={[
            {
              id: "dim_sum",              badge: "Tradicional",              badgeIcon: Sparkles,
              price: "18,95€",              subtitle: "Surtido de Dim Sum",              features: [
                "Variedad de dim sum caseros",                "Incluye salsas tradicionales",                "Servido con té",                "Para compartir en familia"
              ]
            },
            {
              id: "arroces",              badge: "Favorito",              badgeIcon: Zap,
              price: "16,50€",              subtitle: "Arroces Chinos",              features: [
                "Arroz frito con camarones",                "Arroz con pollo y vegetales",                "Arroz con cerdo y piña",                "Receta tradicional cantonesa"
              ]
            },
            {
              id: "mariscos",              badge: "Premium",              badgeIcon: Scale,
              price: "28,95€",              subtitle: "Mariscos Frescos",              features: [
                "Camarones al jengibre",                "Calamares salteados",                "Almejas con salsa negra",                "Ingredientes de primera calidad"
              ]
            },
            {
              id: "pato",              badge: "Especialidad",              badgeIcon: Droplets,
              price: "26,50€",              subtitle: "Pato Pekinés",              features: [
                "Pato pekinés crujiente",                "Fideos frescos caseros",                "Salsa hoisin auténtica",                "Plato icónico de Beijing"
              ]
            }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
        />
      </div>

      <div id="reservations" data-section="reservations">
        <ContactFaq
          ctaTitle="Reserva Tu Mesa"
          ctaDescription="Llama al 928708922 para reservar tu mesa o solicitar más información sobre nuestros menús especiales. ¡Te esperamos en un ambiente cálido y acogedor!"
          ctaButton={{ text: "Llamar Ahora", href: "tel:928708922" }}
          ctaIcon={Phone}
          faqs={[
            {
              id: "1",              title: "¿Cuáles son vuestros horarios?",              content: "Abiertos de lunes a domingo de 13:00 a 23:30. Los jueves ofrecemos menú degustación especial. Te recomendamos reservar con anticipación, especialmente los viernes y sábados."
            },
            {
              id: "2",              title: "¿Realizáis entregas a domicilio?",              content: "Actualmente ofrecemos comida para llevar en envases especiales que mantienen el calor. Para entregas a domicilio en área metropolitana, contáctanos directamente al 928708922."
            },
            {
              id: "3",              title: "¿Hay opciones vegetarianas?",              content: "Sí, disponemos de una completa selección de platos vegetarianos. Nuestros maestros chefs pueden preparar platos sin proteína animal manteniendo los sabores auténticos de la cocina china."
            },
            {
              id: "4",              title: "¿Aceptáis tarjeta de crédito?",              content: "Aceptamos todas las tarjetas de crédito, débito y Apple Pay. También aceptamos efectivo. Confirma con nuestro personal al hacer la reserva."
            },
            {
              id: "5",              title: "¿Es apto para familias con niños?",              content: "¡Por supuesto! Tenemos menús adaptados para los más pequeños con precios especiales. Nuestro ambiente es familiar y seguro para disfrutar en compañía."
            }
          ]}
          useInvertedBackground={false}
          animationType="slide-up"
          accordionAnimationType="smooth"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardSix
          title="Lo Que Dicen Nuestros Clientes"
          description="Descubre por qué miles de comensales eligen nuestro restaurante para disfrutar de auténtica cocina china en un ambiente elegante y acogedor."
          tag="Experiencias Auténticas"
          tagIcon={Heart}
          tagAnimation="slide-up"
          testimonials={[
            {
              id: "1",              name: "María González",              handle: "Gran Canaria",              testimonial: "La comida es extraordinaria, la presentación impecable y el servicio excepcional. Es como viajar a China sin salir de la isla. ¡Volveremos seguro!",              imageSrc: "http://img.b2bpic.net/free-photo/portrait-smiley-business-woman_23-2148603029.jpg?_wi=1",              imageAlt: "María González"
            },
            {
              id: "2",              name: "Carlos Rodríguez",              handle: "Chef Profesional",              testimonial: "Como chef, reconozco la calidad de las técnicas culinarias. El pato pekinés es simplemente perfecto. Mis felicitaciones al equipo de cocina.",              imageSrc: "http://img.b2bpic.net/free-photo/young-co-worker-spending-time-office_23-2149328287.jpg?_wi=1",              imageAlt: "Carlos Rodríguez"
            },
            {
              id: "3",              name: "Laura Martínez",              handle: "Crítica Gastronómica",              testimonial: "Un restaurante que respeta la tradición culinaria china. Cada plato cuenta una historia. Recomendado sin reservas para amantes de la auténtica cocina oriental.",              imageSrc: "http://img.b2bpic.net/free-photo/closeup-smiling-beautiful-adult-businesswoman_1262-1760.jpg",              imageAlt: "Laura Martínez"
            },
            {
              id: "4",              name: "Juan Pérez",              handle: "Empresario",              testimonial: "El ambiente es elegante y acogedor. Perfecto tanto para cenas de negocio como para celebraciones familiares. Excelente relación calidad-precio.",              imageSrc: "http://img.b2bpic.net/free-photo/smiley-professional-businesswoman-with-glasses-presentation_23-2148824824.jpg",              imageAlt: "Juan Pérez"
            },
            {
              id: "5",              name: "Sofia López",              handle: "Influencer Gastronómica",              testimonial: "¡Qué experiencia! Los platos son una obra de arte. Las fotos para mi comunidad digital se toman solas. Este lugar merece una visita obligatoria.",              imageSrc: "http://img.b2bpic.net/free-photo/smiling-brunette-girl-posing-with-coat_23-2148135989.jpg",              imageAlt: "Sofia López"
            },
            {
              id: "6",              name: "Antonio Díaz",              handle: "Especialista Culinario",              testimonial: "Un ejemplo de cómo preservar la autenticidad culinaria. Los maestros chefs dominan cada técnica con maestría. Digno de reconocimiento profesional.",              imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-smiling-blonde-businesswoman-formal-dressed-isolated-dark-textured-background_613910-4617.jpg",              imageAlt: "Antonio Díaz"
            },
            {
              id: "7",              name: "Elena Wong",              handle: "Descendiente de Chinos",              testimonial: "Mi familia es originaria de Cantón y este restaurante captura los sabores auténticos que recuerdo de la infancia. ¡Bravo al equipo!",              imageSrc: "http://img.b2bpic.net/free-photo/portrait-smiley-business-woman_23-2148603029.jpg?_wi=2",              imageAlt: "Elena Wong"
            },
            {
              id: "8",              name: "Ricardo Morales",              handle: "Viajero Gastronómico",              testimonial: "He viajado a China tres veces y este restaurante rivaliza con los mejores establecimientos que visité. Simplemente excepcional y muy recomendado.",              imageSrc: "http://img.b2bpic.net/free-photo/young-co-worker-spending-time-office_23-2149328287.jpg?_wi=2",              imageAlt: "Ricardo Morales"
            }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="location" data-section="location">
        <TextAbout
          tag="Visítanos"
          tagIcon={MapPin}
          tagAnimation="slide-up"
          title="Ubicación: Avenida de Canaria 264, 35110 Vecindario, Gran Canaria. Abierto de lunes a domingo de 13:00 a 23:30. Llama al 928708922 para reservar tu mesa. ¡Te esperamos para compartir auténtica cocina china!"
          useInvertedBackground={false}
          buttons={[
            { text: "Ver en Google Maps", href: "https://maps.google.com/?q=Restaurante+Chino+Vecindario" },
            { text: "Llamar", href: "tel:928708922" }
          ]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoEmphasis
          logoText="Restaurante Chino"
          columns={[
            {
              items: [
                { label: "Inicio", href: "hero" },
                { label: "Platos", href: "featured" }
              ]
            },
            {
              items: [
                { label: "Menú", href: "menu" },
                { label: "Reservas", href: "reservations" }
              ]
            },
            {
              items: [
                { label: "Ubicación", href: "location" },
                { label: "Contacto", href: "tel:928708922" }
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}
