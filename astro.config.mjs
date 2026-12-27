import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://vulcanobservatory.github.io',
  base: '/ObservatorioDoVulcao/',
  integrations: [starlight({
    title: 'Observatório do Vulcão',
    description: 'Documentação, estado e integração dos módulos do Observatório do Vulcão.',
    defaultLocale: 'root',
    locales: {root: {label: 'Português do Brasil', lang: 'pt-BR'}},
    logo: {src: './src/assets/vulcao.svg', alt: 'Observatório do Vulcão'},
    customCss: ['./src/styles/vulcao.css'],
    social: [{icon:'github',label:'GitHub',href:'https://github.com/VulcanObservatory/ObservatorioDoVulcao'}],
    sidebar: [
      {label:'Visão geral', items:[{label:'Comece aqui',slug:''},{label:'Mapa da arquitetura',slug:'arquitetura'}]},
      {label:'Módulos', items:[{autogenerate:{directory:'modulos'}}]},
      {label:'Participar', items:[{autogenerate:{directory:'participar'}}]},
      {label:'Referência', items:[{autogenerate:{directory:'referencia'}}]},
    ],
  })],
});
