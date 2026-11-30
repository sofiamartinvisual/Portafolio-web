
<script setup lang="ts">
import PortfolioNav from '@/components/portfolio/PortfolioNav.vue'

const projects = [
  {
    title: 'Café, Kaffee, Coffee',
    year: '2026',
    technique: 'Cortometraje',
    videoId: 'https://www.youtube.com/watch?v=nlI1niJiYSY&list=PLR7oEVwOJBVWAlZAWPAbDCMBBIF8SLHR7&index=1'
  },
  {
    title: 'POR TU BIEN',
    year: '2026',
    technique: 'Cortometraje universitario',
    videoId: 'https://www.youtube.com/watch?v=QBx1IeGguTQ&list=PLR7oEVwOJBVWAlZAWPAbDCMBBIF8SLHR7&index=3'
  },
  {
    title: 'Despertar Mortal',
    year: '2025',
    technique: 'Cortometraje',
    videoId: 'https://www.youtube.com/watch?v=gFvj3KMMGbc&list=PLR7oEVwOJBVWAlZAWPAbDCMBBIF8SLHR7&index=7'
  },
  {
    title: 'El golpe',
    year: '2025',
    technique: 'Encargo para orquesta',
    videoId: 'https://www.youtube.com/watch?v=J_uTw8yKBnI&list=PLR7oEVwOJBVWAlZAWPAbDCMBBIF8SLHR7&index=8'
  },
  {
    title: 'Noticia La Tira Nora Padilla y Sofía Martín',
    year: '2026',
    technique: 'Cobertura audiovisual',
    videoId: 'https://www.youtube.com/watch?v=mGDfoYs1oGQ&list=PLR7oEVwOJBVWAlZAWPAbDCMBBIF8SLHR7&index=9'
  }
]
</script>

<template>
  <main class="min-h-screen bg-black text-white px-7 md:px-12 py-6">

    <PortfolioNav />

    <section class="py-10">
      <p class="text-xs tracking-[0.3em] text-white/40 mb-5">
        AUDIOVISUAL / 02
      </p>

      <h1 class="text-4xl md:text-6xl font-extralight tracking-widest">
        PRODUCCIÓN
      </h1>

      <p class="max-w-2xl text-sm leading-7 text-white/60 mt-6">
        Proyectos desarrollados en contextos académicos y colaborativos,
        centrados en la producción audiovisual, la narración cinematográfica,
        el montaje y la documentación de eventos.
      </p>
    </section>

    <section class="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16 mt-12">

      <article
        v-for="project in projects"
        :key="project.title"
        class="flex flex-col gap-5"
      >
        <div class="aspect-video w-full bg-white/5">
          <iframe
            v-if="project.videoId"
            class="w-full h-full"
            :src="`https://www.youtube.com/embed/${project.videoId}`"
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
