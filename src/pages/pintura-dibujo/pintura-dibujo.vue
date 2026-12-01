<script setup lang="ts">
import PortfolioNav from '@/components/portfolio/PortfolioNav.vue'

const projects = [
    {
    title: 'Rana',
    year: '2021',
    technique: 'Puntillismo con estilógrafo sobre papel',
    dimensions: '21 × 29,7 cm',
    description: 'Dibujo realizado mediante puntillismo.',
    image: '/imagines/pintura-dibujo/Rana.jpg'
  },
  {
    title: 'Bodegones en blanco y negro',
    year: '2023',
    technique: 'Carboncillo y tiza sobre cartulina',
    dimensions: '42 × 59,4 cm (cada pieza)',
    description: 'Serie de 4 dibujos.',
    image: '/imagines/pintura-dibujo/bodegones.jpg'
  },
  {
    title: 'Pegatina',
    year: '2024',
    technique: 'Acrílico sobre lienzo',
    dimensions: '73 × 100 cm (F40)',
    description: 'Pintura acrílica sobre lienzo.',
    image: '/imagines/pintura-dibujo/pegatina.jpg'
  },
  {
    title: 'Pose 1',
    year: '2024',
    technique: 'Carboncillo sobre papel kraft',
    dimensions: '59,4 × 84,1 cm (A1)',
    description: 'Serie de 2 dibujos. Modelado al natural mediante una escala de 7 tonos.',
    image: '/imagines/pintura-dibujo/pose 1.jpg'
  },
  {
    title: 'Pose 2',
    year: '2024',
    technique: 'Carboncillo sobre papel kraft',
    dimensions: '59,4 × 84,1 cm (A1)',
    description: 'Serie de 2 dibujos. Modelado al natural mediante una escala de 7 tonos.',
    image: '/imagines/pintura-dibujo/pose 2.jpg'
  },
  {
    title: 'Protecciones',
    year: '2026',
    technique: 'Óleo sobre tela con imprimación vinílica',
    dimensions: '100 × 81 cm',
    description: 'Modelado al natural.',
    image: '/imagines/pintura-dibujo/protecciones.jpg'
  },
  {
    title: 'Nazareno',
    year: '2026',
    technique: 'Pigmento blanco sobre cartón',
    dimensions: '100 × 81 cm (F40)',
    description: 'Modelado al natural.',
    image: '/imagines/pintura-dibujo/nazareno.jpg'
  },

  {
    title: 'Cuadro negro',
    year: '2026',
    technique: 'Óleo sobre cartón, en dos colores',
    dimensions: '100 × 81 cm',
    description: 'Modelado al natural.',
    image: '/imagines/pintura-dibujo/goya.jpg'
  },
  {
    title: 'Abuela',
    year: '2026',
    technique: 'Óleo sobre chapa',
    dimensions: '29,7 × 42 cm (A3)',
    description: 'Retrato.',
    image: '/imagines/pintura-dibujo/abuela.jpg'
  },
   {
    title: 'Paisaje 1',
    year: '2026',
    technique: 'Nogalina sobre papel',
    dimensions: '21 × 29,7 cm (A4)',
    description: 'Serie de 2 dibujos.',
    image: '/imagines/pintura-dibujo/paisaje 1.jpg',
    horizontal: 'true'
  },
  {
    title: 'Paisaje 2',
    year: '2026',
    technique: 'Nogalina sobre papel',
    dimensions: '21 × 29,7 cm (A4)',
    description: 'Serie de 2 dibujos.',
    image: '/imagines/pintura-dibujo/paisaje 2.jpg',
    horizontal: 'true'
  },
]
</script>
<template>
    <div>
  <main class="min-h-screen bg-black text-white px-7 md:px-12 py-6">

    <!-- Menú principal -->
    <PortfolioNav />

    <!-- Contenido de Pintura y dibujo -->
    <section class="py-10">
      <h1 class="text-4xl md:text-6xl font-extralight tracking-widest">
        PINTURA Y DIBUJO

        <p class="mt-6 max-w-2xl text-sm md:text-base text-white/50 leading-relaxed">
        Una selección de trabajos que exploran la imagen, el gesto y la experimentación
        a través de diferentes técnicas y procesos plásticos.
      </p>

      </h1>
    </section>

      <!-- Galería de obras -->
    <section class="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-12">

      <article
        v-for="(project, index) in projects"
        :key="index"
       :class="[
  'flex flex-col gap-4',
  project.horizontal ? 'lg:col-span-2' : '',
]"
      >
        <img
          :src="project.image"
          :alt="project.title"
          :class="[
  'w-full object-contain',
 project.horizontal ? 'w-full' : '',
  project.horizontal ? 'aspect-video' : 'aspect-3/4'
]"
        />

        <div class="space-y-2">
          <div class="flex items-baseline justify-between gap-2">
            <h2 class="text-base font-light tracking-wide">
              {{ project.title }}
            </h2>

            <span class="text-xs text-white/40 shrink-0">
              {{ project.year }}
            </span>
          </div>

          <p class="text-xs text-white/60 leading-relaxed">
            {{ project.description }}
          </p>

          <p class="text-xs text-white/40 leading-relaxed">
            {{ project.technique }}
          </p>

          <p class="text-xs text-white/40">
            {{ project.dimensions }}
          </p>
        </div>
      </article>

    </section>

  </main>
    </div>
</template>

<style scoped>

</style>