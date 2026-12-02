<script setup lang="ts">

import VerticalCarousel from '@/components/portfolio/verticalcarousel.vue'
import PortfolioNav from '@/components/portfolio/PortfolioNav.vue'


// Proyectos de la categoría Visuales.
const projects = [
  {
    title: 'La memoria del sonido',
    year: '2025',
    technique: 'Técnica mixta',
    image: '/imagines/visuales/proyecto-prueba.jpg',
    description: 'El proecto explora la ralación entre música, memoria y sensorialidad  A partir de la reinterpretación de Soldadito español de Judeline, incluida en La bola negra, propone una reflexión sobre el sonido como vehículo de memoria histórica y su capacidad para resignificar los relatos del pasado.',
    software: 'TouchDesigner',
    status: 'En desarrollo'
  }
]

</script>

<template>
 <!-- Contenedor principal -->
  <main class="min-h-screen bg-black text-white px-7 md:px-12 py-6">
   
    <!-- Menú principal -->
    <PortfolioNav />

     <!-- Contenido de Visuales -->
    <section class="py-10">

<h1 class="text-4xl md:text-6xl font-extralight tracking-widest">
        VISUALES
      </h1>

      <!-- Carrusel de proyectos -->
      <div class="mt-12">
        <VerticalCarousel :projects="projects" />
      </div>

    </section>

  </main>
</template>

<style scoped>

</style>