# Deployment workflow

Sweets City is deployed on Vercel from this GitHub repository.

## Automatic deployments

The `main` branch is the production source branch. Push changes to `main` to trigger a Vercel production build. Vercel creates a deployment and updates the production domain when the build succeeds.

## Local verification

```bash
npm install
npm run build
```

Review the Vercel deployment status and build logs after each push. A failed build does not replace the last successful production deployment.
