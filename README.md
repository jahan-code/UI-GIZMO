# 🎨 UI-GIZMO

A comprehensive UI component library with **unlimited customization options** for React, Next.js, and HTML projects.

[![npm version](https://badge.fury.io/js/ui-gizmo.svg)](https://badge.fury.io/js/ui-gizmo)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

## ✨ Features

- 🎨 **Unlimited Customization** - Control every aspect of your components
- ⚡ **React & Next.js Ready** - Full TypeScript support
- 🌐 **HTML Compatible** - Works in vanilla HTML with CDN
- 🎯 **50+ Variants** - Buttons, inputs, forms with extensive styling options
- 🎭 **Special Effects** - Gradients, glassmorphism, glows, and more
- 📱 **Responsive** - Mobile-first design with Tailwind CSS
- 🔧 **Developer Friendly** - IntelliSense, TypeScript, and comprehensive docs
- 🚀 **Zero Dependencies** - Lightweight and fast

## 🚀 Quick Start

### Installation

```bash
npm install ui-gizmo
# or
yarn add ui-gizmo
# or
pnpm add ui-gizmo
```

### Basic Usage

```tsx
import { Button, Input, Form, FormField } from 'ui-gizmo';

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

## 🎨 Components

### Button Component
- **50+ Variants**: Primary, danger, outline, gradients, glassmorphism
- **Icon Support**: Emoji, unicode, SVG, images with positioning
- **Special Effects**: Glow, rounded, pill, success, error, warning
- **Complete Customization**: Padding, margins, typography, colors, effects

### Input Component
- **All Button Features**: Same customization as buttons
- **Input Types**: Text, email, password, number, tel, url, search
- **Icon Integration**: Left/right icons with custom sizing
- **Validation States**: Success, error, warning, loading

### FormField Component
- **Styled Labels**: Multiple variants and sizes
- **Error Handling**: Built-in error message display
- **Required Indicators**: Visual required field markers
- **Full Customization**: Spacing, typography, backgrounds

### Form Component
- **Layout Variants**: Card, gradient, glass, minimal
- **Complete Control**: Padding, margins, positioning, typography
- **Flexbox & Grid**: Advanced layout options
- **Custom Styling**: Every CSS property available

## 🎯 Key Features

### Unlimited Customization
```tsx
<Button 
  // Layout & Spacing
  padding="20px 40px"
  margin="10px auto"
  width="100%"
  maxWidth="300px"
  
  // Typography
  fontFamily="'Inter', sans-serif"
  fontSize="18px"
  fontWeight="600"
  textAlign="center"
  
  // Colors & Effects
  customColor="#ff6b6b"
  customTextColor="white"
  gradientColors={['#ff6b6b', '#4ecdc4']}
  gradientDirection="to-right"
  
  // Shadows & Effects
  boxShadow="0 8px 32px rgba(0,0,0,0.2)"
  transform="translateY(-2px)"
  transition="all 0.3s ease"
  
  // Complete Custom Control
  customStyles={{
    background: 'linear-gradient(45deg, #ff6b6b, #4ecdc4)',
    border: 'none',
    borderRadius: '25px',
    clipPath: 'polygon(0 0, 100% 0, 100% 85%, 0 100%)'
  }}
>
  Fully Custom Button
</Button>
```

### Icon & Image Support
```tsx
// Emoji icons
<Button icon="🚀" iconPosition="left">Launch</Button>

// Unicode icons
<Button icon="★" iconColor="#ffd700">Star</Button>

// Image icons
<Button 
  image="/path/to/icon.png" 
  imageAlt="Custom Icon"
  imageSize="lg"
>
  Image Button
</Button>

// Input with icons
<Input 
  variant="teal" 
  icon="📧" 
  iconPosition="left"
  placeholder="Email address"
/>
```

### Form Layouts
```tsx
// Card form
<Form variant="card" padding="2rem">
  <FormField label="Name">
    <Input variant="primary" placeholder="Enter name" />
  </FormField>
</Form>

// Gradient form
<Form variant="gradient">
  <FormField label="Username">
    <Input variant="grad1" placeholder="Enter username" />
  </FormField>
</Form>

// Glassmorphism form
<Form variant="glass">
  <FormField label="Glass Input">
    <Input variant="glass-blue" placeholder="Glass input" />
  </FormField>
</Form>
```

## 📚 Documentation

- **[Complete Usage Guide](./USAGE.md)** - Comprehensive documentation
- **[API Reference](./USAGE.md#api-reference)** - All props and options
- **[Examples](./examples/)** - Live examples and demos
- **[TypeScript Support](./USAGE.md#typescript-support)** - Full type definitions

## 🎨 Examples

### Contact Form
```tsx
<Form 
  variant="card" 
  padding="3rem" 
  maxWidth="600px"
  fontFamily="'Inter', sans-serif"
  boxShadow="0 20px 25px -5px rgba(0,0,0,0.1)"
>
  <h2 style={{ 
    fontSize: '2rem', 
    fontWeight: 'bold', 
    marginBottom: '2rem',
    textAlign: 'center',
    background: 'linear-gradient(45deg, #667eea, #764ba2)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent'
  }}>
    Contact Us
  </h2>
  
  <FormField label="Full Name" required>
    <Input 
      variant="primary"
      placeholder="Enter your full name"
      padding="15px 20px"
      borderRadius="10px"
    />
  </FormField>
  
  <FormField label="Email Address" required>
    <Input 
      type="email"
      variant="teal"
      icon="📧"
      iconPosition="left"
      placeholder="Enter your email"
      padding="15px 20px"
      borderRadius="10px"
    />
  </FormField>
  
  <Button 
    variant="grad1"
    size="lg"
    padding="15px 30px"
    borderRadius="10px"
    customStyles={{
      background: 'linear-gradient(45deg, #ff6b6b, #4ecdc4)',
      color: 'white',
      width: '100%'
    }}
  >
    Send Message
  </Button>
</Form>
```

### Login Form with Glassmorphism
```tsx
<Form 
  variant="glass"
  padding="3rem"
  maxWidth="400px"
  customStyles={{
    background: 'rgba(255, 255, 255, 0.1)',
    backdropFilter: 'blur(20px)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)'
  }}
>
  <h2 style={{ 
    fontSize: '2rem', 
    fontWeight: 'bold', 
    marginBottom: '2rem',
    textAlign: 'center',
    color: 'white'
  }}>
    Welcome Back
  </h2>
  
  <FormField label="Username" required labelVariant="glow">
    <Input 
      variant="glass-blue"
      icon="👤"
      iconPosition="left"
      placeholder="Enter username"
    />
  </FormField>
  
  <FormField label="Password" required labelVariant="glow">
    <Input 
      type="password"
      variant="glass-purple"
      icon="🔒"
      iconPosition="left"
      placeholder="Enter password"
    />
  </FormField>
  
  <Button 
    variant="grad1"
    size="lg"
    customStyles={{
      background: 'linear-gradient(45deg, #ff6b6b, #4ecdc4)',
      color: 'white',
      width: '100%',
      marginTop: '1rem'
    }}
  >
    Sign In
  </Button>
</Form>
```

## 🌐 HTML Usage

```html
<!DOCTYPE html>
<html>
<head>
  <script src="https://unpkg.com/react@18/umd/react.development.js"></script>
  <script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
  <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
  <script src="https://cdn.tailwindcss.com"></script>
  <script src="https://unpkg.com/ui-gizmo@latest/dist/index.js"></script>
</head>
<body>
  <div id="root"></div>
  
  <script type="text/babel">
    const { Button, Input, Form, FormField } = UIGizmo;
    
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
    
    ReactDOM.render(<MyComponent />, document.getElementById('root'));
  </script>
</body>
</html>
```

## 🎯 Available Variants

### Button & Input Variants
- **Basic**: `primary`, `danger`, `outline`, `secondary`, `ghost`, `link`
- **Colors**: `red`, `teal`, `blue`, `yellow`, `purple`, `green`, `orange`, `pink`
- **Gradients**: `grad1`, `grad2`, `grad3`, `grad4`, `grad5`, `grad6`, `grad7`, `grad8`
- **Glassmorphism**: `glass-red`, `glass-teal`, `glass-blue`, `glass-purple`

### Sizes
- `xs`, `sm`, `md`, `lg`, `xl`, `full`

### Effects
- **Glow**: `glow`, `glow-red`, `glow-teal`, `glow-blue`, `glow-green`
- **Shapes**: `rounded`, `pill`
- **States**: `success`, `error`, `warning`, `disabled`, `loading`

### Form Variants
- `card`, `gradient`, `glass`, `minimal`

## 🛠️ Development

```bash
# Clone the repository
git clone https://github.com/your-username/ui-gizmo.git

# Install dependencies
npm install

# Start development server
npm run dev

# Build the package
npm run build

# Run type checking
npm run type-check

# Run linting
npm run lint
```

## 📦 Build Output

The package builds to:
- `dist/index.js` - CommonJS build
- `dist/index.esm.js` - ES Module build
- `dist/index.d.ts` - TypeScript definitions

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guidelines](CONTRIBUTING.md).

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- **Documentation**: [Complete Usage Guide](./USAGE.md)
- **Issues**: [GitHub Issues](https://github.com/your-username/ui-gizmo/issues)
- **Examples**: [Live Examples](./examples/)
- **TypeScript**: Full type definitions included

## 🙏 Acknowledgments

- Built with [React](https://reactjs.org/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Bundled with [Rollup](https://rollupjs.org/)
- TypeScript support included

---

**Made with ❤️ for developers who love beautiful, customizable UI components.**

[![GitHub stars](https://img.shields.io/github/stars/your-username/ui-gizmo?style=social)](https://github.com/your-username/ui-gizmo)
[![Twitter Follow](https://img.shields.io/twitter/follow/your-username?style=social)](https://twitter.com/your-username)