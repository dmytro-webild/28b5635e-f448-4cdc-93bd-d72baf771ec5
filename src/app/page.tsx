"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import HeroSplitDualMedia from '@/components/sections/hero/HeroSplitDualMedia';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import PricingCardOne from '@/components/sections/pricing/PricingCardOne';
import ContactFaq from '@/components/sections/contact/ContactFaq';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import TextAbout from '@/components/sections/about/TextAbout';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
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
          brandName="Fried Chicken"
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
          title="¡Bienvenido a Fried Chicken!"
          description="Disfruta del pollo frito más crujiente de Gran Canaria. Combinamos sabor auténtico, ingredientes frescos y precios accesibles en un ambiente cálido y acogedor. Desde hamburguesas hasta bubble tea, tenemos todo lo que amas."
          tag="Restaurante de Comida Rápida"
          tagIcon={Flame}
          tagAnimation="slide-up"
          buttons={[
            { text: "Hacer Reserva", href: "#reservations" },
            { text: "Ver Menú", href: "#menu" }
          ]}
          buttonAnimation="slide-up"
          mediaItems={[
            {
              imageSrc: "http://img.b2bpic.net/free-photo/top-view-fish-chips-with-selection-sauces-cutlery_23-2148784861.jpg",              imageAlt: "Delicioso pollo frito crujiente de Fried Chicken"
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/delicious-matcha-tea-scene_23-2151844282.jpg?_wi=1",              imageAlt: "Colorido bubble tea refrescante"
            }
          ]}
          mediaAnimation="slide-up"
          rating={5}
          ratingText="Amado por nuestros clientes"
          background={{ variant: "plain" }}
        />
      </div>

      <div id="featured" data-section="featured">
        <ProductCardOne
          title="Platos Destacados"
          description="Descubre nuestras especialidades más populares, elaboradas con ingredientes frescos y técnicas culinarias tradicionales."
          tag="Lo Más Popular"
          tagIcon={Star}
          tagAnimation="slide-up"
          products={[
            {
              id: "1",              name: "Combo Familiar Premium",              price: "15,95€",              imageSrc: "http://img.b2bpic.net/free-photo/close-up-hands-holding-drink_23-2148896941.jpg",              imageAlt: "Combo familiar con hamburguesa, wrap y alitas de pollo"
            },
            {
              id: "2",              name: "Alitas Crujientes",              price: "7,95€",              imageSrc: "http://img.b2bpic.net/free-photo/boneless-chicken-corn-arrangement_23-2149973035.jpg",              imageAlt: "8 alitas crujientes con papas y bebida"
            },
            {
              id: "3",              name: "Bubble Tea Especial",              price: "4,50€",              imageSrc: "http://img.b2bpic.net/free-photo/delicious-matcha-tea-scene_23-2151844282.jpg?_wi=2",              imageAlt: "Bubble tea con leche de caramelo y perlas de tapioca"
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
          description="Explora todas nuestras opciones de comida deliciosa. Desde opciones económicas hasta combos familiares, tenemos algo para todos."
          tag="Opciones Variadas"
          tagIcon={UtensilsCrossed}
          tagAnimation="slide-up"
          plans={[
            {
              id: "buffet",              badge: "Mejor Valor",              badgeIcon: Sparkles,
              price: "16,95€",              subtitle: "Adulto - Buffet Libre",              features: [
                "Acceso ilimitado a todos los platos",                "Incluye bebidas",                "Ambiente familiar acogedor",                "Horario completo disponible"
              ]
            },
            {
              id: "combo",              badge: "Popular",              badgeIcon: Zap,
              price: "9,50€",              subtitle: "Menú Combinado",              features: [
                "Hamburguesa o Wrap de pollo",                "Papas fritas crujientes",                "Bebida de lata incluida",                "Preparado en minutos"
              ]
            },
            {
              id: "weight",              badge: "Flexible",              badgeIcon: Scale,
              price: "1,95€/100g",              subtitle: "Comida al Peso",              features: [
                "Elige tu porción exacta",                "Variedad de proteínas",                "Acompañamientos incluidos",                "Perfecta para ensaladas"
              ]
            },
            {
              id: "bubbletea",              badge: "Refrescante",              badgeIcon: Droplets,
              price: "4,50€",              subtitle: "Bubble Tea Premium",              features: [
                "Té con leche clásico",                "Sabores de frutas tropicales",                "Frappés helados",                "Tamaño mediano y grande"
              ]
            }
          ]}
          gridVariant="four-items-2x2-equal-grid"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
        />
      </div>

      <div id="reservations" data-section="reservations">
        <ContactFaq
          ctaTitle="Reserva Tu Mesa"
          ctaDescription="Llama al 928708922 para reservar tu mesa o solicitar más información. ¡Te esperamos!"
          ctaButton={{ text: "Llamar Ahora", href: "tel:928708922" }}
          ctaIcon={Phone}
          faqs={[
            {
              id: "1",              title: "¿Cuáles son vuestros horarios?",              content: "Abiertos de lunes a domingo de 13:00 a 23:30. Puedes visitarnos cuando mejor te convenga. Los fines de semana suelen ser más concurridos, te recomendamos reservar con anticipación."
            },
            {
              id: "2",              title: "¿Realizáis entregas a domicilio?",              content: "Actualmente ofrecemos comida para llevar y comer en el local. Para consultas sobre entregas a domicilio, contáctanos directamente al 928708922."
            },
            {
              id: "3",              title: "¿Hay opciones vegetarianas?",              content: "Ofrecemos aros de cebolla, rollitos de primavera y varios platos con opciones para diferentes preferencias dietéticas. Consulta con nuestro personal sobre opciones personalizadas."
            },
            {
              id: "4",              title: "¿Aceptáis tarjeta de crédito?",              content: "Sí, aceptamos tarjeta de crédito y débito. También aceptamos efectivo. Confirma con nuestro personal al hacer la reserva."
            },
            {
              id: "5",              title: "¿Es apto para familias con niños?",              content: "¡Por supuesto! Somos un restaurante muy familiar. Tenemos opciones especiales para niños con precios reducidos en nuestro buffet (10,95€ para menores hasta 7 años)."
            }
          ]}
          useInvertedBackground={false}
          animationType="slide-up"
          accordionAnimationType="smooth"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardOne
          title="Lo Que Dicen Nuestros Clientes"
          description="Descubre por qué miles de familias y jóvenes eligen Fried Chicken como su restaurante favorito en Vecindario."
          tag="Opiniones Auténticas"
          tagIcon={Heart}
          tagAnimation="slide-up"
          testimonials={[
            {
              id: "1",              name: "María González",              role: "Madre de Familia",              company: "Vecindario",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/portrait-smiley-business-woman_23-2148603029.jpg",              imageAlt: "María González, cliente satisfecha"
            },
            {
              id: "2",              name: "Carlos Rodríguez",              role: "Estudiante",              company: "Gran Canaria",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/young-co-worker-spending-time-office_23-2149328287.jpg",              imageAlt: "Carlos Rodríguez, joven cliente"
            },
            {
              id: "3",              name: "Laura Martínez",              role: "Profesional",              company: "Centro de Negocios",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/closeup-smiling-beautiful-adult-businesswoman_1262-1760.jpg",              imageAlt: "Laura Martínez, cliente profesional"
            },
            {
              id: "4",              name: "Juan Pérez",              role: "Empresario Local",              company: "Comunidad Local",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/smiley-professional-businesswoman-with-glasses-presentation_23-2148824824.jpg",              imageAlt: "Juan Pérez, empresario local"
            },
            {
              id: "5",              name: "Sofia López",              role: "Influencer Gastronómica",              company: "Redes Sociales",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/smiling-brunette-girl-posing-with-coat_23-2148135989.jpg",              imageAlt: "Sofia López, influencer"
            },
            {
              id: "6",              name: "Antonio Díaz",              role: "Chef Aficionado",              company: "Comunidad Culinaria",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-smiling-blonde-businesswoman-formal-dressed-isolated-dark-textured-background_613910-4617.jpg",              imageAlt: "Antonio Díaz, chef aficionado"
            }
          ]}
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
        />
      </div>

      <div id="location" data-section="location">
        <TextAbout
          tag="Visítanos"
          tagIcon={MapPin}
          tagAnimation="slide-up"
          title="Ubicación: Avenida de Canaria 264, 35110 Vecindario, Gran Canaria. Abierto de lunes a domingo de 13:00 a 23:30. Llamarnos al 928708922 para reservar o consultar. ¡Te esperamos con comida deliciosa y servicio cálido!"
          useInvertedBackground={false}
          buttons={[
            { text: "Ver en Google Maps", href: "https://maps.google.com/?q=Fried+Chicken+Vecindario" },
            { text: "Llamar", href: "tel:928708922" }
          ]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoReveal
          logoText="Fried Chicken"
          leftLink={{ text: "Política de Privacidad", href: "#" }}
          rightLink={{ text: "Términos de Servicio", href: "#" }}
        />
      </div>
    </ThemeProvider>
  );
}
