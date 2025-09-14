# 🎨 UI-GIZMO - Complete Usage Guide

A comprehensive UI component library with unlimited customization options for React, Next.js, and HTML.

## 📦 Installation

### For React/Next.js Projects

```bash
npm install ui-gizmo
# or
yarn add ui-gizmo
# or
pnpm add ui-gizmo
```

### For HTML Projects

Include the CDN links in your HTML:

```html
<!-- React and ReactDOM -->
<script src="https://unpkg.com/react@18/umd/react.development.js"></script>
<script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>

<!-- Babel for JSX transformation -->
<script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>

<!-- Tailwind CSS -->
<script src="https://cdn.tailwindcss.com"></script>

<!-- UI-GIZMO (when published) -->
<script src="https://unpkg.com/ui-gizmo@latest/dist/index.js"></script>
```

## 🚀 Quick Start

### React/Next.js

```tsx
import React from 'react';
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

export default MyComponent;
```

### Next.js with Tailwind

```tsx
// pages/_app.tsx or app/layout.tsx
import 'ui-gizmo/dist/index.css';
import '../styles/globals.css';
```

### HTML

```html
<!DOCTYPE html>
<html>
<head>
  <script src="https://unpkg.com/react@18/umd/react.development.js"></script>
  <script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
  <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
  <script src="https://cdn.tailwindcss.com"></script>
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

## 🎨 Components

### Button Component

The Button component supports extensive customization with all button-style variants.

#### Basic Usage

```tsx
import { Button } from 'ui-gizmo';

// Basic buttons
<Button variant="primary">Primary Button</Button>
<Button variant="danger">Danger Button</Button>
<Button variant="outline">Outline Button</Button>
<Button variant="secondary">Secondary Button</Button>
<Button variant="ghost">Ghost Button</Button>
<Button variant="link">Link Button</Button>
```

#### Color Variants

```tsx
// Custom colors
<Button variant="red">Red Button</Button>
<Button variant="teal">Teal Button</Button>
<Button variant="blue">Blue Button</Button>
<Button variant="yellow">Yellow Button</Button>
<Button variant="purple">Purple Button</Button>
<Button variant="green">Green Button</Button>
<Button variant="orange">Orange Button</Button>
<Button variant="pink">Pink Button</Button>
```

#### Gradient Buttons

```tsx
// Gradient variants
<Button variant="grad1">Gradient 1</Button>
<Button variant="grad2">Gradient 2</Button>
<Button variant="grad3">Gradient 3</Button>
<Button variant="grad4">Gradient 4</Button>
<Button variant="grad5">Gradient 5</Button>
<Button variant="grad6">Gradient 6</Button>
<Button variant="grad7">Gradient 7</Button>
<Button variant="grad8">Gradient 8</Button>
```

#### Glassmorphism Buttons

```tsx
// Glassmorphism effects
<Button variant="glass-red">Glass Red</Button>
<Button variant="glass-teal">Glass Teal</Button>
<Button variant="glass-blue">Glass Blue</Button>
<Button variant="glass-purple">Glass Purple</Button>
```

#### Button Sizes

```tsx
<Button size="xs">Extra Small</Button>
<Button size="sm">Small</Button>
<Button size="md">Medium (Default)</Button>
<Button size="lg">Large</Button>
<Button size="xl">Extra Large</Button>
<Button size="full">Full Width</Button>
```

#### Button Effects

```tsx
// Special effects
<Button effect="glow">Glow Effect</Button>
<Button effect="glow-red">Red Glow</Button>
<Button effect="glow-teal">Teal Glow</Button>
<Button effect="glow-blue">Blue Glow</Button>
<Button effect="glow-green">Green Glow</Button>
<Button effect="rounded">Rounded</Button>
<Button effect="pill">Pill Shape</Button>
<Button effect="success">Success State</Button>
<Button effect="error">Error State</Button>
<Button effect="warning">Warning State</Button>
<Button effect="disabled">Disabled State</Button>
<Button effect="loading">Loading State</Button>
```

#### Button with Icons

```tsx
// Icons and images
<Button icon="🚀" iconPosition="left">Launch</Button>
<Button icon="📧" iconPosition="right">Send Email</Button>
<Button icon="🔒" iconPosition="left" variant="danger">Secure</Button>

// Custom icon sizes
<Button icon="⭐" iconSize="xs">Small Icon</Button>
<Button icon="⭐" iconSize="lg">Large Icon</Button>

// Custom icon colors
<Button icon="❤️" iconColor="#ff6b6b">Custom Color</Button>

// Images as icons
<Button image="/path/to/image.png" imageAlt="Custom Icon">Image Button</Button>
<Button image="/path/to/image.png" imageSize="lg">Large Image</Button>
```

#### Button States

```tsx
// Loading state
<Button loading>Loading...</Button>
<Button loading variant="primary">Processing</Button>

// Disabled state
<Button disabled>Disabled</Button>
<Button disabled variant="danger">Cannot Click</Button>

// Success state
<Button effect="success">Success!</Button>

// Error state
<Button effect="error">Error!</Button>
```

#### Custom Styling

```tsx
// Custom colors
<Button 
  customColor="#ff6b6b" 
  customTextColor="white"
  customBorderColor="#ff5252"
>
  Custom Colors
</Button>

// Custom gradients
<Button 
  gradientColors={['#ff6b6b', '#4ecdc4', '#45b7d1']}
  gradientDirection="to-right"
>
  Custom Gradient
</Button>

// Complete custom styling
<Button 
  customStyles={{
    background: 'linear-gradient(45deg, #ff6b6b, #4ecdc4)',
    color: 'white',
    border: 'none',
    borderRadius: '20px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
    transform: 'rotate(1deg)',
    transition: 'all 0.3s ease'
  }}
>
  Fully Custom
</Button>
```

### Input Component

The Input component supports all the same customization options as buttons.

#### Basic Usage

```tsx
import { Input } from 'ui-gizmo';

// Basic inputs
<Input variant="primary" placeholder="Primary input" />
<Input variant="danger" placeholder="Danger input" />
<Input variant="outline" placeholder="Outline input" />
<Input variant="secondary" placeholder="Secondary input" />
<Input variant="ghost" placeholder="Ghost input" />
<Input variant="link" placeholder="Link input" />
```

#### Input Types

```tsx
<Input type="text" placeholder="Text input" />
<Input type="email" placeholder="Email input" />
<Input type="password" placeholder="Password input" />
<Input type="number" placeholder="Number input" />
<Input type="tel" placeholder="Phone input" />
<Input type="url" placeholder="URL input" />
<Input type="search" placeholder="Search input" />
```

#### Input with Icons

```tsx
// Left icons
<Input 
  variant="teal" 
  icon="📧" 
  iconPosition="left" 
  placeholder="Email address" 
/>

// Right icons
<Input 
  variant="purple" 
  icon="🔍" 
  iconPosition="right" 
  placeholder="Search..." 
/>

// Custom icon sizes and colors
<Input 
  variant="blue" 
  icon="🔒" 
  iconPosition="left"
  iconSize="lg"
  iconColor="#4ecdc4"
  placeholder="Secure input"
/>
```

#### Input Sizes

```tsx
<Input size="xs" placeholder="Extra small" />
<Input size="sm" placeholder="Small" />
<Input size="md" placeholder="Medium (default)" />
<Input size="lg" placeholder="Large" />
<Input size="xl" placeholder="Extra large" />
<Input size="full" placeholder="Full width" />
```

#### Input Effects

```tsx
<Input effect="glow" placeholder="Glowing input" />
<Input effect="rounded" placeholder="Rounded input" />
<Input effect="pill" placeholder="Pill input" />
<Input effect="success" placeholder="Success input" />
<Input effect="error" placeholder="Error input" />
<Input effect="warning" placeholder="Warning input" />
<Input effect="loading" placeholder="Loading input" />
```

#### Gradient and Glassmorphism Inputs

```tsx
// Gradient inputs
<Input variant="grad1" placeholder="Gradient 1" />
<Input variant="grad2" placeholder="Gradient 2" />
<Input variant="grad3" placeholder="Gradient 3" />

// Glassmorphism inputs
<Input variant="glass-red" placeholder="Glass red" />
<Input variant="glass-teal" placeholder="Glass teal" />
<Input variant="glass-blue" placeholder="Glass blue" />
<Input variant="glass-purple" placeholder="Glass purple" />
```

#### Custom Input Styling

```tsx
// Custom colors
<Input 
  customColor="#f0f9ff"
  customTextColor="#1e40af"
  customBorderColor="#3b82f6"
  placeholder="Custom colors"
/>

// Custom gradients
<Input 
  gradientColors={['#ff6b6b', '#4ecdc4']}
  gradientDirection="to-right"
  placeholder="Custom gradient"
/>

// Complete custom styling
<Input 
  padding="20px"
  borderRadius="15px"
  fontSize="18px"
  fontFamily="'Inter', sans-serif"
  customStyles={{
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    border: '2px solid rgba(255,255,255,0.3)',
    boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
    backdropFilter: 'blur(10px)'
  }}
  placeholder="Fully custom input"
/>
```

### FormField Component

The FormField component provides styled labels and error handling.

#### Basic Usage

```tsx
import { FormField } from 'ui-gizmo';

<FormField label="Name" required>
  <Input variant="primary" placeholder="Enter your name" />
</FormField>

<FormField label="Email" error="Please enter a valid email">
  <Input variant="teal" placeholder="Enter your email" />
</FormField>
```

#### Label Variants

```tsx
<FormField label="Primary Label" labelVariant="primary">
  <Input variant="primary" placeholder="Input" />
</FormField>

<FormField label="Danger Label" labelVariant="danger">
  <Input variant="danger" placeholder="Input" />
</FormField>

<FormField label="Teal Label" labelVariant="teal">
  <Input variant="teal" placeholder="Input" />
</FormField>

<FormField label="Purple Label" labelVariant="purple">
  <Input variant="purple" placeholder="Input" />
</FormField>

<FormField label="Green Label" labelVariant="green">
  <Input variant="green" placeholder="Input" />
</FormField>

<FormField label="Gradient Label" labelVariant="gradient">
  <Input variant="grad1" placeholder="Input" />
</FormField>

<FormField label="Glow Label" labelVariant="glow">
  <Input variant="primary" placeholder="Input" />
</FormField>
```

#### Label Sizes

```tsx
<FormField label="Extra Small" labelSize="xs">
  <Input variant="primary" placeholder="Input" />
</FormField>

<FormField label="Small" labelSize="sm">
  <Input variant="primary" placeholder="Input" />
</FormField>

<FormField label="Medium" labelSize="md">
  <Input variant="primary" placeholder="Input" />
</FormField>

<FormField label="Large" labelSize="lg">
  <Input variant="primary" placeholder="Input" />
</FormField>

<FormField label="Extra Large" labelSize="xl">
  <Input variant="primary" placeholder="Input" />
</FormField>
```

#### Custom FormField Styling

```tsx
<FormField 
  label="Custom Styled Field"
  padding="1rem"
  margin="0.5rem 0"
  backgroundColor="#f8fafc"
  borderRadius="8px"
  fontFamily="'Inter', sans-serif"
  fontSize="16px"
  fontWeight="600"
  textAlign="center"
>
  <Input variant="primary" placeholder="Input" />
</FormField>
```

### Form Component

The Form component provides different layout variants and extensive customization.

#### Basic Usage

```tsx
import { Form } from 'ui-gizmo';

<Form variant="card">
  <FormField label="Name">
    <Input variant="primary" placeholder="Enter name" />
  </FormField>
  <Button variant="primary">Submit</Button>
</Form>
```

#### Form Variants

```tsx
// Card form
<Form variant="card">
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

// Minimal form
<Form variant="minimal">
  <FormField label="Minimal Input">
    <Input variant="ghost" placeholder="Minimal input" />
  </FormField>
</Form>
```

#### Form Layout & Spacing

```tsx
<Form 
  padding="3rem"
  margin="2rem auto"
  width="100%"
  maxWidth="800px"
  gap="2rem"
>
  <FormField label="Name">
    <Input variant="primary" placeholder="Enter name" />
  </FormField>
</Form>
```

#### Form Positioning

```tsx
<Form 
  position="relative"
  top="20px"
  left="50%"
  transform="translateX(-50%)"
  zIndex={10}
>
  <FormField label="Positioned Form">
    <Input variant="primary" placeholder="Input" />
  </FormField>
</Form>
```

#### Form Typography

```tsx
<Form 
  fontFamily="'Inter', sans-serif"
  fontSize="16px"
  fontWeight="400"
  textAlign="center"
  lineHeight={1.6}
  letterSpacing="0.025em"
>
  <FormField label="Typography Form">
    <Input variant="primary" placeholder="Input" />
  </FormField>
</Form>
```

#### Form Background & Effects

```tsx
<Form 
  backgroundColor="#f8fafc"
  backgroundImage="url('/background.jpg')"
  backgroundSize="cover"
  backgroundPosition="center"
  opacity={0.95}
  backdropFilter="blur(10px)"
  filter="brightness(1.1)"
>
  <FormField label="Background Form">
    <Input variant="primary" placeholder="Input" />
  </FormField>
</Form>
```

#### Form Shadow & Effects

```tsx
<Form 
  boxShadow="0 25px 50px -12px rgba(0, 0, 0, 0.25)"
  textShadow="0 2px 4px rgba(0,0,0,0.1)"
  transform="translateY(0)"
  transition="all 0.3s ease"
  animation="fadeIn 0.5s ease"
>
  <FormField label="Effects Form">
    <Input variant="primary" placeholder="Input" />
  </FormField>
</Form>
```

#### Form Layout (Flexbox & Grid)

```tsx
// Flexbox layout
<Form 
  display="flex"
  flexDirection="column"
  justifyContent="center"
  alignItems="stretch"
  gap="1rem"
>
  <FormField label="Flex Form">
    <Input variant="primary" placeholder="Input" />
  </FormField>
</Form>

// Grid layout
<Form 
  display="grid"
  gridTemplateColumns="1fr 1fr"
  gridGap="1rem"
>
  <FormField label="Grid Item 1">
    <Input variant="primary" placeholder="Input 1" />
  </FormField>
  <FormField label="Grid Item 2">
    <Input variant="teal" placeholder="Input 2" />
  </FormField>
</Form>
```

#### Form Border & Radius

```tsx
<Form 
  border="2px solid #e2e8f0"
  borderWidth="2px"
  borderStyle="solid"
  borderColor="#e2e8f0"
  borderRadius="20px"
  borderTopLeftRadius="10px"
  borderTopRightRadius="10px"
  borderBottomLeftRadius="20px"
  borderBottomRightRadius="20px"
>
  <FormField label="Border Form">
    <Input variant="primary" placeholder="Input" />
  </FormField>
</Form>
```

#### Complete Custom Form

```tsx
<Form 
  // Layout
  padding="3rem"
  margin="2rem auto"
  width="100%"
  maxWidth="900px"
  height="auto"
  minHeight="400px"
  
  // Positioning
  position="relative"
  top="0"
  left="0"
  zIndex={1}
  
  // Typography
  fontFamily="'Inter', sans-serif"
  fontSize="16px"
  fontWeight="400"
  textAlign="left"
  lineHeight={1.6}
  letterSpacing="0.025em"
  textTransform="none"
  
  // Background
  backgroundColor="#ffffff"
  backgroundImage="linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
  backgroundSize="cover"
  backgroundPosition="center"
  opacity={1}
  backdropFilter="blur(10px)"
  
  // Shadow & Effects
  boxShadow="0 25px 50px -12px rgba(0, 0, 0, 0.25)"
  transform="translateY(0)"
  transition="all 0.3s ease"
  
  // Layout
  display="flex"
  flexDirection="column"
  gap="2rem"
  justifyContent="flex-start"
  alignItems="stretch"
  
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

## 🎯 Advanced Usage

### Custom CSS Classes

You can extend the components with your own CSS classes:

```tsx
<Button 
  className="my-custom-button"
  customStyles={{
    background: 'var(--my-custom-color)',
    '--my-custom-color': '#ff6b6b'
  }}
>
  Custom CSS Button
</Button>
```

### TypeScript Support

All components are fully typed:

```tsx
import { ButtonProps, InputProps, FormProps, FormFieldProps } from 'ui-gizmo';

const MyButton: React.FC<ButtonProps> = (props) => {
  return <Button {...props} />;
};
```

### Event Handling

```tsx
<Button 
  onClick={(e) => {
    e.preventDefault();
    console.log('Button clicked!');
  }}
>
  Click Me
</Button>

<Input 
  onChange={(value) => {
    console.log('Input value:', value);
  }}
  placeholder="Type something..."
/>
```

### Form Submission

```tsx
<Form 
  onSubmit={(e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    console.log('Form submitted:', formData);
  }}
>
  <FormField label="Name" required>
    <Input name="name" variant="primary" placeholder="Enter name" />
  </FormField>
  <Button type="submit" variant="primary">Submit</Button>
</Form>
```

## 🎨 Styling Guide

### CSS Variables

You can use CSS variables for consistent theming:

```css
:root {
  --ui-gizmo-primary: #3b82f6;
  --ui-gizmo-danger: #ef4444;
  --ui-gizmo-success: #10b981;
  --ui-gizmo-warning: #f59e0b;
  --ui-gizmo-border-radius: 8px;
  --ui-gizmo-shadow: 0 1px 3px rgba(0,0,0,0.1);
}
```

### Tailwind Integration

The components work seamlessly with Tailwind CSS:

```tsx
<Button 
  className="hover:scale-105 transition-transform"
  customStyles={{
    background: 'linear-gradient(45deg, #ff6b6b, #4ecdc4)'
  }}
>
  Tailwind + Custom
</Button>
```

## 🚀 Examples

### Complete Contact Form

```tsx
import React, { useState } from 'react';
import { Form, FormField, Input, Button } from 'ui-gizmo';

function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <Form 
      variant="card" 
      padding="3rem" 
      maxWidth="600px"
      margin="2rem auto"
      fontFamily="'Inter', sans-serif"
      boxShadow="0 20px 25px -5px rgba(0,0,0,0.1)"
      onSubmit={handleSubmit}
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
      
      <FormField 
        label="Full Name" 
        required
        padding="0.5rem 0"
        fontFamily="'Inter', sans-serif"
        fontSize="16px"
        fontWeight="600"
      >
        <Input 
          variant="primary"
          placeholder="Enter your full name"
          value={formData.name}
          onChange={(value) => handleInputChange('name', value)}
          padding="15px 20px"
          borderRadius="10px"
          fontSize="16px"
        />
      </FormField>
      
      <FormField 
        label="Email Address" 
        required
        padding="0.5rem 0"
        fontFamily="'Inter', sans-serif"
        fontSize="16px"
        fontWeight="600"
      >
        <Input 
          type="email"
          variant="teal"
          icon="📧"
          iconPosition="left"
          placeholder="Enter your email"
          value={formData.email}
          onChange={(value) => handleInputChange('email', value)}
          padding="15px 20px"
          borderRadius="10px"
          fontSize="16px"
        />
      </FormField>
      
      <FormField 
        label="Message" 
        padding="0.5rem 0"
        fontFamily="'Inter', sans-serif"
        fontSize="16px"
        fontWeight="600"
      >
        <Input 
          variant="purple"
          placeholder="Enter your message"
          value={formData.message}
          onChange={(value) => handleInputChange('message', value)}
          padding="15px 20px"
          borderRadius="10px"
          fontSize="16px"
          customStyles={{
            minHeight: '120px',
            resize: 'vertical'
          }}
        />
      </FormField>
      
      <Button 
        type="submit"
        variant="grad1"
        size="lg"
        padding="15px 30px"
        borderRadius="10px"
        fontSize="18px"
        fontWeight="600"
        customStyles={{
          background: 'linear-gradient(45deg, #ff6b6b, #4ecdc4)',
          color: 'white',
          border: 'none',
          boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
          transform: 'translateY(0)',
          transition: 'all 0.3s ease',
          width: '100%'
        }}
      >
        Send Message
      </Button>
    </Form>
  );
}

export default ContactForm;
```

### Login Form with Glassmorphism

```tsx
import React, { useState } from 'react';
import { Form, FormField, Input, Button } from 'ui-gizmo';

function LoginForm() {
  const [credentials, setCredentials] = useState({
    username: '',
    password: ''
  });

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem'
    }}>
      <Form 
        variant="glass"
        padding="3rem"
        maxWidth="400px"
        width="100%"
        borderRadius="20px"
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
        
        <FormField 
          label="Username" 
          required
          labelVariant="glow"
          padding="0.5rem 0"
        >
          <Input 
            variant="glass-blue"
            icon="👤"
            iconPosition="left"
            placeholder="Enter username"
            value={credentials.username}
            onChange={(value) => setCredentials(prev => ({ ...prev, username: value }))}
            padding="15px 20px"
            borderRadius="10px"
          />
        </FormField>
        
        <FormField 
          label="Password" 
          required
          labelVariant="glow"
          padding="0.5rem 0"
        >
          <Input 
            type="password"
            variant="glass-purple"
            icon="🔒"
            iconPosition="left"
            placeholder="Enter password"
            value={credentials.password}
            onChange={(value) => setCredentials(prev => ({ ...prev, password: value }))}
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
            border: 'none',
            boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
            width: '100%',
            marginTop: '1rem'
          }}
        >
          Sign In
        </Button>
      </Form>
    </div>
  );
}

export default LoginForm;
```

## 📚 API Reference

### Button Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `string` | `'primary'` | Button style variant |
| `size` | `string` | `'md'` | Button size |
| `effect` | `string` | `undefined` | Special effect |
| `icon` | `ReactNode \| string` | `undefined` | Icon or emoji |
| `iconPosition` | `'left' \| 'right'` | `'left'` | Icon position |
| `iconSize` | `string` | `'md'` | Icon size |
| `iconColor` | `string` | `undefined` | Icon color |
| `image` | `string` | `undefined` | Image URL |
| `imageAlt` | `string` | `undefined` | Image alt text |
| `imageSize` | `string` | `'md'` | Image size |
| `loading` | `boolean` | `false` | Loading state |
| `disabled` | `boolean` | `false` | Disabled state |
| `customColor` | `string` | `undefined` | Custom background color |
| `customTextColor` | `string` | `undefined` | Custom text color |
| `customBorderColor` | `string` | `undefined` | Custom border color |
| `gradientColors` | `string[]` | `undefined` | Custom gradient colors |
| `gradientDirection` | `string` | `'to-right'` | Gradient direction |
| `padding` | `string \| number` | `undefined` | Custom padding |
| `margin` | `string \| number` | `undefined` | Custom margin |
| `width` | `string \| number` | `undefined` | Custom width |
| `height` | `string \| number` | `undefined` | Custom height |
| `fontFamily` | `string` | `undefined` | Custom font family |
| `fontSize` | `string \| number` | `undefined` | Custom font size |
| `fontWeight` | `string \| number` | `undefined` | Custom font weight |
| `textAlign` | `string` | `undefined` | Text alignment |
| `backgroundColor` | `string` | `undefined` | Background color |
| `borderRadius` | `string \| number` | `undefined` | Border radius |
| `boxShadow` | `string` | `undefined` | Box shadow |
| `transform` | `string` | `undefined` | CSS transform |
| `transition` | `string` | `undefined` | CSS transition |
| `customStyles` | `React.CSSProperties` | `undefined` | Complete custom styles |

### Input Props

All Button props plus:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `type` | `string` | `'text'` | Input type |
| `placeholder` | `string` | `undefined` | Placeholder text |
| `value` | `string` | `undefined` | Input value |
| `onChange` | `(value: string) => void` | `undefined` | Change handler |
| `error` | `boolean` | `false` | Error state |

### FormField Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `label` | `string` | `undefined` | Field label |
| `error` | `string` | `undefined` | Error message |
| `required` | `boolean` | `false` | Required field |
| `children` | `ReactNode` | `undefined` | Field content |
| `labelVariant` | `string` | `'primary'` | Label style variant |
| `labelSize` | `string` | `'md'` | Label size |
| `padding` | `string \| number` | `undefined` | Custom padding |
| `margin` | `string \| number` | `undefined` | Custom margin |
| `fontFamily` | `string` | `undefined` | Custom font family |
| `fontSize` | `string \| number` | `undefined` | Custom font size |
| `fontWeight` | `string \| number` | `undefined` | Custom font weight |
| `textAlign` | `string` | `undefined` | Text alignment |
| `backgroundColor` | `string` | `undefined` | Background color |
| `borderRadius` | `string \| number` | `undefined` | Border radius |
| `customStyles` | `React.CSSProperties` | `undefined` | Complete custom styles |

### Form Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `onSubmit` | `(data: any) => void` | `undefined` | Submit handler |
| `children` | `ReactNode` | `undefined` | Form content |
| `variant` | `string` | `'card'` | Form style variant |
| `background` | `string` | `'white'` | Background style |
| `shadow` | `string` | `'md'` | Shadow size |
| `padding` | `string \| number` | `undefined` | Custom padding |
| `margin` | `string \| number` | `undefined` | Custom margin |
| `width` | `string \| number` | `undefined` | Custom width |
| `maxWidth` | `string \| number` | `undefined` | Maximum width |
| `height` | `string \| number` | `undefined` | Custom height |
| `fontFamily` | `string` | `undefined` | Custom font family |
| `fontSize` | `string \| number` | `undefined` | Custom font size |
| `fontWeight` | `string \| number` | `undefined` | Custom font weight |
| `textAlign` | `string` | `undefined` | Text alignment |
| `backgroundColor` | `string` | `undefined` | Background color |
| `backgroundImage` | `string` | `undefined` | Background image |
| `borderRadius` | `string \| number` | `undefined` | Border radius |
| `boxShadow` | `string` | `undefined` | Box shadow |
| `display` | `string` | `undefined` | Display type |
| `flexDirection` | `string` | `undefined` | Flex direction |
| `gap` | `string \| number` | `undefined` | Gap between items |
| `customStyles` | `React.CSSProperties` | `undefined` | Complete custom styles |

## 🎨 Available Variants

### Button Variants
- `primary`, `danger`, `outline`, `secondary`, `ghost`, `link`
- `red`, `teal`, `blue`, `yellow`, `purple`, `green`, `orange`, `pink`
- `grad1`, `grad2`, `grad3`, `grad4`, `grad5`, `grad6`, `grad7`, `grad8`
- `glass-red`, `glass-teal`, `glass-blue`, `glass-purple`

### Input Variants
Same as Button variants

### FormField Label Variants
- `primary`, `danger`, `teal`, `purple`, `green`, `gradient`, `glow`

### Form Variants
- `card`, `gradient`, `glass`, `minimal`

### Sizes
- `xs`, `sm`, `md`, `lg`, `xl`, `full`

### Effects
- `glow`, `glow-red`, `glow-teal`, `glow-blue`, `glow-green`
- `rounded`, `pill`, `success`, `error`, `warning`, `disabled`, `loading`

## 🚀 Getting Started Checklist

- [ ] Install the package: `npm install ui-gizmo`
- [ ] Import components: `import { Button, Input, Form, FormField } from 'ui-gizmo'`
- [ ] Add Tailwind CSS to your project
- [ ] Start building with basic components
- [ ] Explore customization options
- [ ] Check out the examples
- [ ] Read the API reference
- [ ] Create your own custom styles

## 🤝 Contributing

We welcome contributions! Please see our contributing guidelines.

## 📄 License

MIT License - see LICENSE file for details.

## 🆘 Support

- GitHub Issues: [Report bugs or request features](https://github.com/your-username/ui-gizmo/issues)
- Documentation: [Full documentation](https://github.com/your-username/ui-gizmo#readme)
- Examples: [Live examples](https://github.com/your-username/ui-gizmo/tree/main/examples)

---

**Happy coding with UI-GIZMO! 🎨✨**
