# 🚀 Getting Started with UI-GIZMO

## 📦 What You Get

UI-GIZMO is a comprehensive UI component library with **unlimited customization options** for React, Next.js, and HTML projects.

### ✨ Key Features
- 🎨 **Unlimited Customization** - Control every aspect of your components
- ⚡ **React & Next.js Ready** - Full TypeScript support
- 🌐 **HTML Compatible** - Works in vanilla HTML with CDN
- 🎯 **50+ Variants** - Buttons, inputs, forms with extensive styling options
- 🎭 **Special Effects** - Gradients, glassmorphism, glows, and more
- 📱 **Responsive** - Mobile-first design with Tailwind CSS
- 🔧 **Developer Friendly** - IntelliSense, TypeScript, and comprehensive docs

## 🛠️ Installation & Setup

### For React/Next.js Projects

1. **Install the package:**
```bash
npm install ui-gizmo
# or
yarn add ui-gizmo
# or
pnpm add ui-gizmo
```

2. **Add Tailwind CSS to your project:**
```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

3. **Configure Tailwind CSS:**
```js
// tailwind.config.js
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
    "./node_modules/ui-gizmo/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

4. **Import components:**
```tsx
import { Button, Input, Form, FormField } from 'ui-gizmo';
```

### For HTML Projects

1. **Include CDN links in your HTML:**
```html
<!DOCTYPE html>
<html>
<head>
  <!-- React and ReactDOM -->
  <script src="https://unpkg.com/react@18/umd/react.development.js"></script>
  <script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
  
  <!-- Babel for JSX transformation -->
  <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
  
  <!-- Tailwind CSS -->
  <script src="https://cdn.tailwindcss.com"></script>
  
  <!-- UI-GIZMO (when published) -->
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

## 🎯 Quick Examples

### Basic Button
```tsx
<Button variant="primary">Click Me</Button>
<Button variant="danger">Delete</Button>
<Button variant="teal">Info</Button>
```

### Button with Icon
```tsx
<Button icon="🚀" iconPosition="left">Launch</Button>
<Button icon="📧" iconPosition="right">Send Email</Button>
```

### Gradient Button
```tsx
<Button variant="grad1">Gradient Button</Button>
<Button 
  gradientColors={['#ff6b6b', '#4ecdc4']}
  gradientDirection="to-right"
>
  Custom Gradient
</Button>
```

### Glassmorphism Button
```tsx
<Button variant="glass-blue">Glass Button</Button>
<Button variant="glass-purple">Glass Purple</Button>
```

### Input with Icon
```tsx
<Input 
  variant="teal" 
  icon="📧" 
  iconPosition="left"
  placeholder="Enter your email"
/>
```

### Complete Form
```tsx
<Form variant="card" padding="2rem">
  <FormField label="Name" required>
    <Input variant="primary" placeholder="Enter your name" />
  </FormField>
  <FormField label="Email" required>
    <Input variant="teal" placeholder="Enter your email" />
  </FormField>
  <Button variant="primary" size="md">
    Submit
  </Button>
</Form>
```

## 🎨 Customization Examples

### Complete Custom Button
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

### Complete Custom Form
```tsx
<Form 
  // Layout
  padding="3rem"
  margin="2rem auto"
  width="100%"
  maxWidth="900px"
  height="auto"
  minHeight="400px"
  
  // Typography
  fontFamily="'Inter', sans-serif"
  fontSize="16px"
  fontWeight="400"
  textAlign="left"
  lineHeight={1.6}
  
  // Background
  backgroundColor="#ffffff"
  backgroundImage="linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
  backgroundSize="cover"
  backgroundPosition="center"
  
  // Shadow & Effects
  boxShadow="0 25px 50px -12px rgba(0, 0, 0, 0.25)"
  transform="translateY(0)"
  transition="all 0.3s ease"
  
  // Layout
  display="flex"
  flexDirection="column"
  gap="2rem"
  
  // Border
  border="1px solid rgba(255,255,255,0.2)"
  borderRadius="20px"
  
  // Custom styles for anything else
  customStyles={{
    clipPath: 'polygon(0 0, 100% 0, 100% 85%, 0 100%)',
    filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.1))'
  }}
>
  <FormField 
    label="Custom Form Field"
    padding="1rem"
    backgroundColor="rgba(255,255,255,0.1)"
    borderRadius="10px"
    fontFamily="'Inter', sans-serif"
    fontSize="18px"
    fontWeight="600"
  >
    <Input 
      variant="primary"
      padding="15px 20px"
      borderRadius="8px"
      fontSize="16px"
      customStyles={{
        background: 'rgba(255,255,255,0.9)',
        border: '2px solid rgba(255,255,255,0.3)',
        boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
      }}
      placeholder="Custom styled input"
    />
  </FormField>
  
  <Button 
    variant="primary"
    size="lg"
    padding="15px 30px"
    borderRadius="10px"
    customStyles={{
      background: 'linear-gradient(45deg, #ff6b6b, #4ecdc4)',
      color: 'white',
      border: 'none',
      boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
      transform: 'translateY(0)',
      transition: 'all 0.3s ease'
    }}
  >
    Submit Form
  </Button>
</Form>
```

## 📚 Available Variants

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

## 🎯 Next Steps

1. **Explore Examples**: Check out the examples in the `/examples` folder
2. **Read Documentation**: See `USAGE.md` for complete API reference
3. **Try Components**: Start with basic components and add customization
4. **Build Something**: Create your own forms and interfaces
5. **Customize**: Use the extensive customization options to match your design

## 🆘 Need Help?

- **Documentation**: [Complete Usage Guide](./USAGE.md)
- **Examples**: [Live Examples](./examples/)
- **API Reference**: [All Props and Options](./USAGE.md#api-reference)
- **TypeScript**: Full type definitions included

## 🚀 Ready to Build?

You now have everything you need to start building beautiful, customizable UI components with UI-GIZMO!

```tsx
// Start with this simple example
import { Button, Input, Form, FormField } from 'ui-gizmo';

function MyFirstComponent() {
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

**Happy coding with UI-GIZMO! 🎨✨**
