# Deploying to Firebase Hosting

This guide will walk you through deploying the Wellness App to Firebase Hosting.

## Prerequisites

1. **Firebase Account**: You need a Firebase account and a Firebase project set up
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Create a new project or use an existing one (current project: `wellness-app-a00a6`)

2. **Firebase CLI**: Install the Firebase CLI globally
   ```bash
   npm install -g firebase-tools
   ```

3. **Node.js**: Ensure Node.js (v16 or higher) is installed

4. **Build Tools**: Ensure all project dependencies are installed
   ```bash
   npm install
   ```

## Initial Setup (First Time Only)

If you haven't initialized Firebase in this project yet:

1. **Login to Firebase**:
   ```bash
   firebase login
   ```
   This will open a browser window for authentication.

2. **Initialize Firebase Hosting** (if not already done):
   ```bash
   firebase init hosting
   ```
   - Select your Firebase project (`wellness-app-a00a6`)
   - Set public directory: `dist`
   - Configure as single-page app: `Yes`
   - Set up automatic builds and deploys with GitHub: `No` (or `Yes` if you want CI/CD)

The project already has `firebase.json` and `.firebaserc` configured, so you may skip this step if these files exist.

## Deployment Steps

### 1. Build the Application

Before deploying, build the production version of your app:

```bash
npm run build
```

This command:
- Compiles your React application
- Optimizes assets
- Creates a production-ready build in the `dist/` directory
- The build output is configured to be served by Firebase Hosting

### 2. Preview Locally (Optional)

Test your production build locally before deploying:

```bash
npm run preview
```

Or use Firebase's local hosting emulator:

```bash
firebase serve
```

This will serve your app at `http://localhost:5000` (or another port if 5000 is occupied).

### 3. Deploy to Firebase

Deploy your application to Firebase Hosting:

```bash
firebase deploy --only hosting
```

This command will:
- Upload the contents of the `dist/` directory to Firebase Hosting
- Provide you with a hosting URL (e.g., `https://wellness-app-a00a6.web.app`)
- Show deployment progress and completion status

### 4. Verify Deployment

After deployment completes, Firebase will provide you with:
- **Hosting URL**: `https://wellness-app-a00a6.web.app`
- **Custom Domain URL**: If you've configured a custom domain

Visit the URL to verify your application is live.

## Firebase Configuration

The project is configured with the following settings in `firebase.json`:

```json
{
  "hosting": {
    "public": "dist",
    "ignore": [
      "firebase.json",
      "**/.*",
      "**/node_modules/**"
    ],
    "rewrites": [
      {
        "source": "**",
        "destination": "/index.html"
      }
    ]
  }
}
```

**Key Configuration Details:**
- **Public Directory**: `dist` - This is where Vite outputs the production build
- **Rewrites**: All routes are rewritten to `/index.html` to support React Router's client-side routing
- **Ignore Patterns**: Excludes unnecessary files from deployment

## Deployment Workflow

For regular deployments, follow this workflow:

```bash
# 1. Ensure you're on the correct branch
git checkout main  # or your production branch

# 2. Pull latest changes
git pull origin main

# 3. Install/update dependencies (if needed)
npm install

# 4. Build the application
npm run build

# 5. Deploy to Firebase
firebase deploy --only hosting
```

## Advanced Deployment Options

### Deploy to a Specific Project

If you have multiple Firebase projects:

```bash
firebase use <project-id>
firebase deploy --only hosting
```

### Deploy with a Message

Add a deployment message for tracking:

```bash
firebase deploy --only hosting --message "Deploy version 1.0.0"
```

### Deploy Only Changed Files

Firebase automatically deploys only changed files, but you can force a full deployment:

```bash
firebase deploy --only hosting --force
```

### Rollback a Deployment

If you need to rollback to a previous version:

```bash
firebase hosting:clone <source-site-id> <target-site-id>
```

Or use the Firebase Console:
1. Go to Firebase Console > Hosting
2. Click on the deployment you want to rollback to
3. Click "Rollback"

## Environment Configuration

### Production Environment Variables

If you need different configurations for production:

1. **Firebase Environment Variables**: Use Firebase Functions environment config
2. **Build-time Variables**: Use Vite's environment variables (`.env.production`)
3. **Runtime Configuration**: Store configuration in Firebase Remote Config or Firestore

### API Configuration

Ensure your production API endpoints are configured in:
- `src/utils/apiConfig.js` - Update `API_BASE_URL` for production

### Firebase Authentication

Verify your Firebase Authentication settings:
- Authentication providers are enabled in Firebase Console
- Authorized domains include your Firebase Hosting domain
- OAuth redirect URLs are configured correctly

## CI/CD Integration

### GitHub Actions Example

You can automate deployments using GitHub Actions. Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Firebase

on:
  push:
    branches:
      - main

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: npm install
      
      - name: Build
        run: npm run build
      
      - name: Deploy to Firebase
        uses: FirebaseExtended/action-hosting-deploy@v0
        with:
          repoToken: '${{ secrets.GITHUB_TOKEN }}'
          firebaseServiceAccount: '${{ secrets.FIREBASE_SERVICE_ACCOUNT }}'
          channelId: live
          projectId: wellness-app-a00a6
```

### Firebase Service Account

For CI/CD, you'll need a Firebase service account:
1. Go to Firebase Console > Project Settings > Service Accounts
2. Generate a new private key
3. Add it as a secret in your CI/CD platform

## Troubleshooting

### Build Errors

If `npm run build` fails:
- Check for TypeScript/ESLint errors: `npm run lint`
- Verify all dependencies are installed: `npm install`
- Check Node.js version compatibility

### Deployment Errors

**Error: "Firebase project not found"**
- Verify project ID in `.firebaserc`
- Run `firebase use <project-id>` to set the active project

**Error: "Permission denied"**
- Ensure you're logged in: `firebase login`
- Verify you have hosting permissions in Firebase Console

**Error: "No public directory found"**
- Ensure `npm run build` completed successfully
- Verify `dist/` directory exists
- Check `firebase.json` has correct `public` path

### Routing Issues

If client-side routes (React Router) don't work:
- Verify `rewrites` in `firebase.json` redirect all routes to `/index.html`
- Check that React Router is configured correctly in your app

### Caching Issues

If changes don't appear after deployment:
- Clear browser cache
- Check Firebase Hosting cache settings
- Use `firebase deploy --only hosting --force` for a fresh deployment

## Monitoring and Analytics

### Firebase Hosting Analytics

Monitor your deployment:
1. Go to Firebase Console > Hosting
2. View deployment history
3. Check usage statistics
4. Monitor error rates

### Custom Domain Setup

To use a custom domain:
1. Go to Firebase Console > Hosting > Add custom domain
2. Follow the DNS configuration instructions
3. Wait for SSL certificate provisioning (can take up to 24 hours)

## Best Practices

1. **Always test locally** before deploying to production
2. **Use version control** - commit changes before deploying
3. **Deploy from main/master branch** for production
4. **Monitor deployments** in Firebase Console
5. **Set up staging environment** for testing before production
6. **Use environment-specific configurations** for different environments
7. **Keep Firebase CLI updated**: `npm install -g firebase-tools@latest`

## Additional Resources

- [Firebase Hosting Documentation](https://firebase.google.com/docs/hosting)
- [Firebase CLI Reference](https://firebase.google.com/docs/cli)
- [Vite Build Documentation](https://vitejs.dev/guide/build.html)
- [React Router Deployment](https://reactrouter.com/en/main/start/overview#deployment)

## Support

If you encounter issues:
1. Check Firebase Console for error logs
2. Review Firebase Hosting documentation
3. Check the project's GitHub issues
4. Contact the development team

