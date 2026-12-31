# Portfolio de David Canle

Mi portfolio personal: experiencia, formación, habilidades y proyectos en una sola página.

![Portada del portfolio](docs/portada.jpg)

## Tecnologías

- [Astro 4](https://astro.build), con salida estática
- [Tailwind CSS 3](https://tailwindcss.com) y [daisyUI 4](https://daisyui.com)
- TypeScript

## Características

- Modo claro y oscuro: sigue la preferencia del sistema y recuerda la elección
- Diseño adaptado a móvil, tableta y escritorio
- Estilos solo con utilidades de Tailwind
- Sin framework de interfaz: el único JavaScript es el del cambio de tema

## Puesta en marcha

```sh
npm install
npm run dev
```

La web queda disponible en `http://localhost:4321`.

| Comando           | Acción                                                 |
| :---------------- | :----------------------------------------------------- |
| `npm run dev`     | Inicia el servidor de desarrollo                       |
| `npm run build`   | Comprueba los tipos y genera la web en `dist/`         |
| `npm run preview` | Sirve en local la versión generada                     |

## Estructura

```text
public/          Foto, CV, favicon y script del tema
src/
├── components/  Secciones y piezas; cada sección guarda sus datos
├── layouts/     Estructura HTML común
└── pages/       index.astro, la única página
```

## Contacto

[LinkedIn](https://www.linkedin.com/in/davidcanle/) · [GitHub](https://github.com/davidcanle)
