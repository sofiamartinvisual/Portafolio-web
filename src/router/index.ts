import Home from "@/pages/home/Home.vue";
import Visuales from "@/pages/visuales/visuales.vue";
import Audiovisual from "@/pages/audiovisual/audiovisual.vue";
import Escultura from "@/pages/escultura/escultura.vue";
import PinturaDibujo from "@/pages/pintura-dibujo/pintura-dibujo.vue";
import SobreMi from "@/pages/sobre-mi/sobre-mi.vue";
import Contacto from "@/pages/contacto/contacto.vue";
import { createRouter, createWebHashHistory } from "vue-router";
import Experimentacion from "@/pages/audiovisual/experimentacion.vue";
import Produccion from "@/pages/audiovisual/produccion.vue";

export const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home
    },
    {
      path: '/visuales',
      name: 'visuales',
      component: Visuales
    },
    {
      path: '/audiovisual',
      name: 'audiovisual',
      component: Audiovisual
    },
    {
      path: '/escultura',
      name: 'escultura',
      component: Escultura
    },
    {
      path: '/pintura-dibujo',
      name: 'pintura-dibujo',
      component: PinturaDibujo
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/'
    },
    {
    path: '/sobre-mi',
    name: 'sobre-mi',
    component: SobreMi
    },
    {
      path: '/contacto',
      name: 'contacto',
      component: Contacto
    },
    {
      path: '/audiovisual/experimentacion',
      name: 'experimentacion',
      component: Experimentacion
    },
    {
      path: '/audiovisual/produccion',
      name: 'produccion',
      component: Produccion
    }


  ]
});