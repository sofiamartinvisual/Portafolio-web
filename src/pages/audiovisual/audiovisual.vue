<script setup lang="ts">
import verticalCarousel from '@/components/portfolio/verticalcarousel.vue'
import PortfolioNav from '@/components/portfolio/PortfolioNav.vue'

// Proyectos de experimentación y nuevos lenguajes
const experimentalProjects = [
  {
    title: 'Dulces sueños',
    year: '—',
    technique: 'Stop motion',
    image: '/imagines/audiovisual/dulces-suenos.jpg'
  },
  {
    title: 'Yo, según ellos',
    year: '—',
    technique: 'Stop motion',
    image: '/imagines/audiovisual/yo-segun-ellos.jpg'
  },
  {
    title: 'Sócrates pero en 360º',
    year: '—',
    technique: 'Vídeo 360º',
    image: '/imagines/audiovisual/socrates-360.jpg'
  },
  {
    title: 'Paseo movidito',
    year: '—',
    technique: 'Pixilación',
    image: '/imagines/audiovisual/paseo-movidito.jpg'
  },
  {
    title: 'Más allá de la cima',
    year: '—',
    technique: 'Diaporama con dibujos',
    image: '/imagines/audiovisual/mas-alla-de-la-cima.jpg'
  },
  {
    title: 'RDR Roleplay Trailer de personaje nativo',
    year: '—',
    technique: 'Tráiler · Videojuegos',
    image: '/imagines/audiovisual/rdr-trailer.jpg'
  },
  {
    title: 'Roleplay Conan Exiles Tráiler',
    year: '—',
    technique: 'Tráiler · Videojuegos',
    image: '/imagines/audiovisual/conan-exiles.jpg'
  }
]

// Producción audiovisual
const productionProjects = [
  {
    title: 'Café, Kaffee, Coffee',
    year: '—',
    technique: 'Cortometraje',
    image: '/imagines/audiovisual/cafe-kaffee-coffee.jpg'
  },
  {
    title: 'POR TU BIEN',
    year: '—',
    technique: 'Cortometraje universitario',
    image: '/imagines/audiovisual/por-tu-bien.jpg'
  },
  {
    title: 'Despertar Mortal',
    year: '—',
    technique: 'Cortometraje',
    image: '/imagines/audiovisual/despertar-mortal.jpg'
  },
  {
    title: 'Noticia La Tira Nora Padilla y Sofía Martín',
    year: '—',
    technique: 'Cobertura audiovisual',
    image: '/imagines/audiovisual/noticia-la-tira.jpg'
  },
  {
    title: 'El golpe',
    year: '—',
    technique: 'Montaje de clips cinematográficos',
    image: '/imagines/audiovisual/el-golpe.jpg'
  }
]

// Experiencia y proyectos
const experience = [
  {
    place: 'Fotoeventi Lanzarote',
    role: 'Fotografía turística',
    date: 'Junio 2026 — Septiembre 2026',
    description: 'Sesiones fotográficas, gestión de equipo y atención al cliente.'
  },
 {
    place: 'Poliwood UPV',
    role: 'Producción audiovisual y apoyo técnico',
    date: 'Octubre 2025 — Actualidad',
    description: 'Cobertura de eventos, captación de audio y coordinación de producción audiovisual.'
  },
  {
    place: 'Proyectos académicos',
    role: 'Universitat Politècnica de València',
    date: 'Abril — Mayo 2026',
    description: 'Grabación, montaje técnico, iluminación y postproducción de audio.'
  }
]

</script>

<template>
   <main class="min-h-screen bg-black text-white">

        <!-- MENÚ PRINCIPAL DE LA WEB -->
    <div class="px-7 md:px-12 pt-5 pb-0">
      <PortfolioNav />
    </div>

       <!-- Presentación -->
    <section class="grid grid-cols-1 lg:grid-cols-2 gap-10 px-8 md:px-12 py-16">

      <div class="flex flex-col justify-center">
        <h1 class="text-4xl md:text-6xl font-extralight tracking-widest">
          AUDIOVISUAL
        </h1>

        <p class="mt-5 text-xs tracking-[0.25em] text-white/50">
          FOTOGRAFÍA · VÍDEO · PRODUCCIÓN · SONIDO
        </p>
      </div>

      <div class="border-l border-white/30 pl-8 flex flex-col justify-center">
        <h2 class="text-sm tracking-widest mb-5">
          EXPERIENCIA Y PRÁCTICA AUDIOVISUAL
        </h2>
        <p class="text-sm leading-7 text-white/65">
          Mi experiencia en el ámbito audiovisual combina la fotografía,
          la grabación y el apoyo técnico en producciones y eventos.
          He trabajado en sesiones fotográficas en entornos turísticos
          y participado en proyectos de producción audiovisual,
          desarrollando competencias en captación de imagen y sonido,
          montaje técnico, iluminación y postproducción de audio.
        </p>
      </div>
    </section>
  <div class="mx-8 md:mx-12 border-t border-white/20"></div>

 <!-- Experiencia -->

<!-- Experiencia y proyectos audiovisuales -->
<section class="grid grid-cols-1 lg:grid-cols-[0.8fr_2fr] gap-12 px-8 md:px-12 py-12">

  <!-- Columna izquierda: Experiencia -->
  <div>
    <h2 class="text-xs tracking-[0.3em] mb-10">
      EXPERIENCIA LABORAL Y PRÁCTICA
    </h2>

    <div
      v-for="item in experience"
      :key="item.place"
      class="pb-7 mb-7 border-b border-white/20"
    >
      <h3 class="text-lg font-light">
        {{ item.place }}
      </h3>

      <p class="text-[10px] tracking-widest text-white/50 mt-2">
        {{ item.role }}
      </p>

      <p class="text-[10px] tracking-widest text-white/40 mt-2">
        {{ item.date }}
      </p>

      <p class="text-sm leading-6 text-white/65 mt-4">
        {{ item.description }}
      </p>
    </div>
  </div>

 
<!-- Columna derecha: Categorías audiovisuales -->
<div class="grid grid-cols-1 md:grid-cols-2 gap-6">

  <!-- 01. Experimentación -->
  <RouterLink
    to="/audiovisual/experimentacion"
    class="group border border-white/20 hover:border-white/60 transition-colors"
  >
    <div class="overflow-hidden">
      <img
        :src="experimentalProjects[0].image"
        alt="Experimentación audiovisual"
        class="w-full aspect-video object-cover opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
      />
    </div>

    <div class="p-5">
      <p class="text-xs tracking-[0.3em] text-white/40 mb-3">
        01 / EXPERIMENTACIÓN
      </p>

      <h2 class="text-lg font-light tracking-widest">
        NUEVOS LENGUAJES
      </h2>

      <p class="text-sm text-white/60 leading-6 mt-3">
        Stop motion, pixilación, vídeo 360º y otras exploraciones audiovisuales.
      </p>

      <p class="text-xs tracking-widest mt-6 text-white/50 group-hover:text-white transition-colors">
        EXPLORAR PROYECTOS ↗
      </p>
    </div>
  </RouterLink>

  <!-- 02. Producción -->
  <RouterLink
    to="/audiovisual/produccion"
    class="group border border-white/20 hover:border-white/60 transition-colors"
  >
    <div class="overflow-hidden">
      <img
        :src="productionProjects[0].image"
        alt="Producción audiovisual"
        class="w-full aspect-video object-cover opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
      />
    </div>

    <div class="p-5">
      <p class="text-xs tracking-[0.3em] text-white/40 mb-3">
        02 / PRODUCCIÓN
      </p>

      <h2 class="text-lg font-light tracking-widest">
        PRODUCCIÓN AUDIOVISUAL
      </h2>

      <p class="text-sm text-white/60 leading-6 mt-3">
        Cortometrajes, proyectos colaborativos, montaje y cobertura de eventos.
      </p>

      <p class="text-xs tracking-widest mt-6 text-white/50 group-hover:text-white transition-colors">
        EXPLORAR PROYECTOS ↗
      </p>
    </div>
  </RouterLink>

</div>


</section>

   </main>
</template>
