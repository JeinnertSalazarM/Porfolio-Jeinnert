# Portafolio de Jeinnert Salazar

Portafolio web personal, en español (`/es`) e inglés (`/en`), hecho con [Astro](https://astro.build) y [Tailwind CSS](https://tailwindcss.com).

## Desarrollo

```sh
npm install
npm run dev      # servidor local en http://localhost:4321
npm run build    # genera el sitio en dist/
npm run preview  # previsualiza el sitio generado
```

## Dónde editar el contenido

| Contenido | Archivo |
| :-- | :-- |
| Correo, WhatsApp y ruta del CV | `src/data.ts` |
| Textos generales y descripción | `src/i18n/ui.ts` |
| Proyectos | `src/components/Projects.astro` |
| Experiencia | `src/components/Experience.astro` |
| Tecnologías | `src/components/Skills.astro` |
| Formación y certificaciones | `src/components/Education.astro` |
| Capturas de proyectos | `public/projects/` |
| CV en PDF | `public/cv/` |

Los textos tienen versión `es` y `en`: al cambiar uno, actualiza también el otro.
