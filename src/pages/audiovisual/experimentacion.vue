<script setup lang="ts">
import PortfolioNav from '@/components/portfolio/PortfolioNav.vue'

const projects = [
  {
    title: 'Dulces sueños',
    year: '2026',
    technique: 'Stop motion',
    videoUrl: 'https://www.youtube.com/watch?v=teYs_i_j_kU&list=PLR7oEVwOJBVWAlZAWPAbDCMBBIF8SLHR7&index=2'
  },
  {
    title: 'Yo, según ellos',
    year: '2025',
    technique: 'Stop motion',
    videoUrl: 'https://www.youtube.com/watch?v=IlNNScQ2__M&list=PLR7oEVwOJBVWAlZAWPAbDCMBBIF8SLHR7&index=5'
  },
  {
    title: 'Sócrates pero en 360º',
    year: '2026',
    technique: 'Vídeo 360º',
    videoUrl: 'https://www.youtube.com/watch?v=Pq040C0FVlw&list=PLR7oEVwOJBVWAlZAWPAbDCMBBIF8SLHR7&index=4'
  },
  {
    title: 'Paseo movidito',
    year: '2026',
    technique: 'Pixilación',
    videoUrl: 'https://www.youtube.com/watch?v=FCA-zHZnGxc&list=PLR7oEVwOJBVWAlZAWPAbDCMBBIF8SLHR7&index=6'
  },
  {
    title: 'Más allá de la cima',
    year: '2025',
    technique: 'Diaporama con dibujos',
    videoUrl   : 'https://www.youtube.com/watch?v=DVuiCY6UeUA&list=PLR7oEVwOJBVWAlZAWPAbDCMBBIF8SLHR7&index=12'
  },
  {
    title: 'RDR Roleplay Trailer de personaje nativo',
    year: '2021',
    technique: 'Tráiler · Videojuegos',
    videoUrl: 'https://www.youtube.com/watch?v=YBBBhorOlK8&list=PLR7oEVwOJBVWAlZAWPAbDCMBBIF8SLHR7&index=10'
  },
  {
    title: 'Roleplay Conan Exiles',
    year: '2021',
    technique: 'Tráiler · Videojuegos',
    videoUrl: 'https://www.youtube.com/watch?v=c9gHa5SOAdo&list=PLR7oEVwOJBVWAlZAWPAbDCMBBIF8SLHR7&index=11'
  }
]
</script>

<template>
  <main class="min-h-screen bg-black text-white px-7 md:px-12 py-6">

        <PortfolioNav />

         <section class="py-10">
      <p class="text-xs tracking-[0.3em] text-white/40 mb-5">
        AUDIOVISUAL / 01
      </p>

      <h1 class="text-4xl md:text-6xl font-extralight tracking-widest">
        EXPERIMENTACIÓN
      </h1>

      <p class="max-w-2xl text-sm leading-7 text-white/60 mt-6">
         Proyectos que exploran distintas posibilidades del lenguaje
        audiovisual, desde técnicas de animación hasta propuestas
        experimentales y piezas vinculadas al entorno digital.
      </p>
    </section>

      <section class="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16 mt-12">

      <article
        v-for="(project, index) in projects"
        :key="project.title"
        class="flex flex-col gap-5"
      >
        <div class="aspect-video w-full bg-white/5">
          <iframe
            v-if="project.videoUrl"
            class="w-full h-full"
            :src="`https://www.youtube.com/embed/${project.videoUrl}`"
            :title="project.title"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerpolicy="strict-origin-when-cross-origin"
            allowfullscreen
          ></iframe>

            <div
            v-else
            class="w-full h-full flex items-center justify-center text-white/30 text-xs tracking-widest"
          >
            VÍDEO PENDIENTE
          </div>
        </div>

        <div class="space-y-2">
          <div class="flex items-baseline justify-between gap-4">
            <h2 class="text-lg font-light">
              {{ project.title }}
            </h2>

            <span class="text-xs text-white/40 shrink-0">
              {{ project.year }}
            </span>
          </div>

          <p class="text-xs tracking-widest text-white/40">
            {{ project.technique }}
          </p>
        </div>
      </article>

    </section>

  </main>
</template>