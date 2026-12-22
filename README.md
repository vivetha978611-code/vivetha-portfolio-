# Vivetha V. — Software Developer Portfolio

A modern, animated, responsive developer portfolio built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Quick Setup

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Personalization Checklist

All configurable values live in [`src/data/portfolioData.js`](src/data/portfolioData.js):

1. **Profile Image**: Add your portrait image to `public/profile.jpg` and set `portfolioConfig.profileImage = '/profile.jpg'`.
2. **Resume PDF**: Place your resume file at `public/Vivetha_V_Resume.pdf` (or update `portfolioConfig.resumeUrl` and `portfolioConfig.resumeFileName`). Until the real PDF is added, clicking View/Download displays a helpful setup prompt instead of a broken link.
3. **Contact Details & Social Links**: Update `personalInfo.email`, `personalInfo.linkedin`, and `personalInfo.github`, and set their corresponding `is*Placeholder` flags to `false`.
4. **Contact Form Delivery**: Create a free form endpoint on [Formspree](https://formspree.io/) or [Web3Forms](https://web3forms.com/) and paste it into `portfolioConfig.contactFormEndpoint`.
5. **Project Screenshots**: Optionally add screenshots into `public/projects/` and set each project's `image` property.
6. **Experience Duration**: Note that the profile highlight uses `10 Months` and the Experience section card uses `9 Months` — both are easy to align in `src/data/portfolioData.js`.

## Deployment (GitHub + Netlify)

This repository includes `netlify.toml` preconfigured for Vite (`npm run build`, publish directory `dist`, SPA redirect rule).

1. Push the project to a GitHub repository.
2. In Netlify, choose **Add new site → Import an existing project** and select the repo.
3. Netlify will automatically use `netlify.toml` and deploy the site.
