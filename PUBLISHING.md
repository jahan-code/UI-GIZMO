# 🚀 Publishing UI-GIZMO

## 📦 Publishing to GitHub Packages

### Prerequisites
1. **GitHub Account**: You need a GitHub account
2. **GitHub Repository**: Create a repository for UI-GIZMO
3. **GitHub Token**: Create a Personal Access Token with `write:packages` permission

### Step 1: Create GitHub Repository
1. Go to [GitHub](https://github.com) and create a new repository
2. Repository name: `ui-gizmo`
3. Make it public or private (your choice)
4. Don't initialize with README (we already have one)

### Step 2: Create GitHub Personal Access Token
1. Go to GitHub Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Click "Generate new token (classic)"
3. Give it a name: "UI-GIZMO Package Publishing"
4. Select scopes: `write:packages`, `read:packages`, `repo`
5. Click "Generate token"
6. **Copy the token** - you won't see it again!

### Step 3: Set up Git Repository
```bash
# Initialize git repository
git init

# Add remote origin (replace with your GitHub username)
git remote add origin https://github.com/jahanzaib9599/ui-gizmo.git

# Add all files
git add .

# Commit
git commit -m "Initial commit: UI-GIZMO component library"

# Push to GitHub
git push -u origin main
```

### Step 4: Set GitHub Token
```bash
# Set your GitHub token as environment variable
# Windows PowerShell:
$env:GITHUB_TOKEN="your_github_token_here"

# Windows CMD:
set GITHUB_TOKEN=your_github_token_here

# Linux/Mac:
export GITHUB_TOKEN="your_github_token_here"
```

### Step 5: Publish to GitHub Packages
```bash
# Login to GitHub Packages
npm login --registry=https://npm.pkg.github.com

# When prompted:
# Username: jahanzaib9599
# Password: your_github_token_here
# Email: your_email@example.com

# Publish the package
npm publish
```

### Step 6: Verify Publication
1. Go to your GitHub repository
2. Click on "Packages" tab
3. You should see `@jahanzaib9599/ui-gizmo` package

## 📦 Using the Published Package

### Installation
```bash
# Install from GitHub Packages
npm install @jahanzaib9599/ui-gizmo

# Or with yarn
yarn add @jahanzaib9599/ui-gizmo

# Or with pnpm
pnpm add @jahanzaib9599/ui-gizmo
```

### Usage
```tsx
import { Button, Input, Form, FormField } from '@jahanzaib9599/ui-gizmo';

function MyComponent() {
  return (
    <Form variant="card" padding="2rem">
      <FormField label="Name" required>
        <Input variant="primary" placeholder="Enter your name" />
      </FormField>
      <Button variant="primary" size="md">
        Submit
      </Button>
    </Form>
  );
}
```

### HTML Usage (CDN)
```html
<!-- Include React and ReactDOM -->
<script src="https://unpkg.com/react@18/umd/react.development.js"></script>
<script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
<script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
<script src="https://cdn.tailwindcss.com"></script>

<!-- Include UI-GIZMO from GitHub Packages -->
<script src="https://npm.pkg.github.com/@jahanzaib9599/ui-gizmo@latest/dist/index.js"></script>
```

## 🔄 Updating the Package

### Version Update
```bash
# Update version in package.json
npm version patch  # for bug fixes
npm version minor  # for new features
npm version major  # for breaking changes

# Publish new version
npm publish
```

### Git Tagging
```bash
# Create and push git tag
git tag v1.0.0
git push origin v1.0.0
```

## 🆘 Troubleshooting

### Common Issues

1. **Authentication Error**
   - Make sure your GitHub token has `write:packages` permission
   - Check that the token is correctly set in environment variables

2. **Package Already Exists**
   - Update the version number in `package.json`
   - Use `npm version patch` to increment version

3. **Permission Denied**
   - Make sure you're logged in with the correct GitHub account
   - Check that the repository name matches the package scope

4. **Build Errors**
   - Run `npm run build` to check for build issues
   - Fix any TypeScript or import errors

### Getting Help
- Check the [GitHub Packages documentation](https://docs.github.com/en/packages)
- Review the [NPM publishing guide](https://docs.npmjs.com/packages-and-modules/contributing-packages-to-the-registry)

## 🎉 Success!

Once published, your UI-GIZMO package will be available at:
- **GitHub Packages**: `@jahanzaib9599/ui-gizmo`
- **Installation**: `npm install @jahanzaib9599/ui-gizmo`
- **Repository**: `https://github.com/jahanzaib9599/ui-gizmo`

**Happy coding with UI-GIZMO! 🎨✨**
