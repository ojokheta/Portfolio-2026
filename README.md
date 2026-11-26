# Ojokay — Personal Portfolio

Personal portfolio of **Ojokheta Donald**, a front-end developer and economics student based in Ibadan, Nigeria. The site showcases selected projects, skills, and a creative approach to building immersive digital experiences.

**Live site:** [ojokay.dev](https://ojokay.dev)

## Tech Stack

- Next.js and React
- React Three Fiber, Three.js, and Rapier physics
- GSAP and ScrollTrigger
- Lenis smooth scrolling
- Custom WebGL fluid simulation and GLSL shaders
- SCSS modules
- Zustand
- Vercel Analytics

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

```bash
npm run dev     # Start the development server
npm run build   # Create a production build and generate the sitemap
npm run start   # Serve the production build
npm run lint    # Run ESLint
```

## Project Structure

- `src/pages` — Routes and page-level composition
- `src/components` — Navigation, footer, animation helpers, canvas scenes, and shared UI
- `src/constants/projects.js` — Portfolio project content, media, links, and color themes
- `src/store.js` — Shared application state
- `src/hooks` — Scroll, responsive, and animation hooks
- `src/styles` — Global styles, theme variables, typography, and layout utilities
- `public` — Images, video, fonts, 3D models, manifests, and SEO assets

## Customization

- Update project entries in `src/constants/projects.js`.
- Replace personal media in `public/giats`, `public/og.png`, and the favicon files.
- Update contact details in `src/components/dom/CustomHead.jsx`, `src/components/dom/Footer.jsx`, `src/components/dom/navbar/Index.jsx`, and `src/components/dom/navbar/components/MenuLinks.jsx`.
- Update social links in `src/components/dom/navbar/constants/footerLinks.js`.

## Contact

- Email: [nifemiojokheta@gmail.com](mailto:nifemiojokheta@gmail.com)
- GitHub: [@ojokheta](https://github.com/ojokheta)
- LinkedIn: [Donald Ojokheta](https://www.linkedin.com/in/donald-ojokheta/)
- Instagram: [@0jokay_](https://www.instagram.com/0jokay_/)
- X: [@NOjokheta55289](https://x.com/NOjokheta55289)

## Attribution

This portfolio is personalized from the original portfolio design and development by **Evangelos Giatsidis** — [giats.me](https://giats.me). The original copyright and MIT permission notice are preserved in `LICENSE`.

## License

MIT. See `LICENSE` for details.
