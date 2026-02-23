# GoeSIM Portal.

## Tech stack (Frontend)

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-blue?logo=typescript&logoColor=white)
![Ant Design](https://img.shields.io/badge/Ant%20Design-5-0170FE?logo=antdesign&logoColor=white)
![React Router](https://img.shields.io/badge/React%20Router%20DOM-v7-CA4245?logo=reactrouter&logoColor=white)
![React Query](<https://img.shields.io/badge/React%20Query-(TanStack)-FF4154?logo=reactquery&logoColor=white>)
![Styled Components](https://img.shields.io/badge/Styled%20Components-DB7093?logo=styledcomponents&logoColor=white)
![i18next](https://img.shields.io/badge/i18next-26A69A?logo=i18next&logoColor=white)
![Axios](https://img.shields.io/badge/Axios-671DDF?logo=axios&logoColor=white)
![Day.js](https://img.shields.io/badge/Day.js-FF5F5F?logo=dayjs&logoColor=white)
![CryptoJS](https://img.shields.io/badge/CryptoJS-FFB300?logo=cryptpad&logoColor=white)
![js-cookie](https://img.shields.io/badge/js--cookie-1572B6?logo=cookiecutter&logoColor=white)

## Folder Structure

```
src/
├── apis/ # API service definitions
├── assets/ # Images, icons, fonts...
├── components/ # Reusable UI components
├── configs/ # Project configurations (axios, theme, env)
├── constants/ # Constants, enums
├── context/ # React context
├── hooks/ # Custom hooks
├── i18n/ # Internationalization config
├── layout/ # Layout components (header, footer, sidebar...)
├── pages/ # Main pages
├── routers/ # Route definitions
├── types/ # TypeScript types/interfaces
├── utils/ # Utility functions
├── App.tsx # Root component
├── main.tsx # Entry point
└── provider.tsx # Provider configuration (React Query, i18n...)
```

## Installation & Running the Project

### Clone the repository

```bash
git clone <repository_url>
cd goesim-portal
```

### Install dependencies

The project uses pnpm (you can replace it with npm/yarn if preferred):

```bash
pnpm install
```

### Configure environment variables

Copy `.env.example` to `.env` and update the values:

```bash
cp .env.example .env
```

- Change variables in .env file

```bash
  - VITE_BASE_URL=<domain_api>
  - VITE_CRYPTO_KEY=<key>
```

## Development

Run the project in development mode:

```bash
pnpm dev
```

The app will be running at:
**http://localhost:5173**

## Build for Production

```bash
pnpm build
```

The build output will be in the `dist/` folder.

## Deployment

### Deploy to Vercel

1. Push your code to GitHub/GitLab.
2. Go to [Vercel](https://vercel.com), click **New Project** → **Import** repository.
3. In **Settings → Environment Variables**, add the variables from `.env`:
   - `VITE_BASE_URL`
   - `VITE_CRYPTO_KEY`
4. Click **Deploy**.

Vercel will automatically build and deploy whenever you push to the connected branch (default: `main`).

### Deploy to AWS Amplify

1. **Push code to repository**  
   Push your project to GitHub, GitLab, or Bitbucket.

2. **Open AWS Amplify Console**  
   Go to [AWS Amplify Console](https://console.aws.amazon.com/amplify/) and select: Create new app

3. **Connect repository**  
   Link your repository and select the branch you want to deploy.

4. **Configure build settings**  
   In the **Build settings** step, either:

- Create an `amplify.yml` file in the project root, **or**
- Edit build settings directly in the Amplify Console.

  Example `amplify.yml`:

  ```yaml
  version: 1
  frontend:
    phases:
      preBuild:
        commands:
          - corepack enable
          - pnpm install
      build:
        commands:
          - pnpm run build
    artifacts:
      baseDirectory: dist
      files:
        - '**/*'
    cache:
      paths:
        - node_modules/**
        - .pnpm-store/**

  env:
    variables:
      VITE_BASE_URL:
      VITE_CRYPTO_KEY:
  ```

5. **Deploy**
   Click Save and deploy. Amplify will automatically rebuild and redeploy when the connected branch is updated.
