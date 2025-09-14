'use client';

import React, { useState } from 'react';
import { Button, Input, Form, FormField } from '../src';

// Next.js Example Component
const NextJSExample = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    console.log('Form submitted:', formData);
    alert('Form submitted! Check console for data.');
    setIsLoading(false);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-5xl font-bold text-center mb-12 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          🎨 UI-GIZMO Next.js Example
        </h1>

        {/* Hero Section */}
        <div className="bg-white rounded-2xl p-8 mb-8 shadow-xl">
          <h2 className="text-3xl font-bold mb-4 text-gray-800">
            🚀 Next.js + UI-GIZMO
          </h2>
          <p className="text-lg text-gray-600 mb-6">
            A powerful combination of Next.js and UI-GIZMO for building modern, customizable web applications.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <Button 
              variant="primary" 
              size="lg"
              customStyles={{
                background: 'linear-gradient(45deg, #3b82f6, #1d4ed8)',
                color: 'white',
                border: 'none',
                boxShadow: '0 4px 15px rgba(59, 130, 246, 0.3)'
              }}
            >
              Get Started
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              customStyles={{
                border: '2px solid #3b82f6',
                color: '#3b82f6',
                background: 'transparent'
              }}
            >
              Learn More
            </Button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="text-4xl mb-4">🎨</div>
            <h3 className="text-xl font-bold mb-2">Unlimited Customization</h3>
            <p className="text-gray-600">
              Control every aspect of your components with extensive styling options.
            </p>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="text-4xl mb-4">⚡</div>
            <h3 className="text-xl font-bold mb-2">Next.js Ready</h3>
            <p className="text-gray-600">
              Full TypeScript support and optimized for Next.js applications.
            </p>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="text-4xl mb-4">🎯</div>
            <h3 className="text-xl font-bold mb-2">50+ Variants</h3>
            <p className="text-gray-600">
              Buttons, inputs, forms with extensive styling and effect options.
            </p>
          </div>
        </div>

        {/* Interactive Form */}
        <div className="bg-white rounded-2xl p-8 mb-8 shadow-xl">
          <h2 className="text-2xl font-bold mb-6 text-gray-800">
            📋 Interactive Contact Form
          </h2>
          
          <Form 
            variant="card" 
            padding="0"
            maxWidth="100%"
            fontFamily="'Inter', sans-serif"
            onSubmit={handleSubmit}
          >
            <div className="grid md:grid-cols-2 gap-6">
              <FormField 
                label="Full Name" 
                required
                labelVariant="primary"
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
                  customStyles={{
                    border: '2px solid #e5e7eb',
                    transition: 'all 0.3s ease',
                    '&:focus': {
                      borderColor: '#3b82f6',
                      boxShadow: '0 0 0 3px rgba(59, 130, 246, 0.1)'
                    }
                  }}
                />
              </FormField>
              
              <FormField 
                label="Email Address" 
                required
                labelVariant="teal"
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
            </div>
            
            <FormField 
              label="Message" 
              labelVariant="purple"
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
                  resize: 'vertical',
                  border: '2px solid #e5e7eb',
                  transition: 'all 0.3s ease'
                }}
              />
            </FormField>
            
            <div className="flex flex-col sm:flex-row gap-4 mt-6">
              <Button 
                type="submit"
                variant="grad1"
                size="lg"
                padding="15px 30px"
                borderRadius="10px"
                fontSize="18px"
                fontWeight="600"
                loading={isLoading}
                customStyles={{
                  background: 'linear-gradient(45deg, #ff6b6b, #4ecdc4)',
                  color: 'white',
                  border: 'none',
                  boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
                  flex: 1,
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: '0 6px 20px rgba(0,0,0,0.3)'
                  }
                }}
              >
                {isLoading ? 'Sending...' : 'Send Message'}
              </Button>
              
              <Button 
                type="button"
                variant="outline"
                size="lg"
                padding="15px 30px"
                borderRadius="10px"
                fontSize="18px"
                fontWeight="600"
                customStyles={{
                  border: '2px solid #e5e7eb',
                  color: '#6b7280',
                  background: 'transparent',
                  flex: 1,
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    borderColor: '#3b82f6',
                    color: '#3b82f6'
                  }
                }}
                onClick={() => setFormData({ name: '', email: '', message: '' })}
              >
                Clear Form
              </Button>
            </div>
          </Form>
        </div>

        {/* Component Showcase */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Button Showcase */}
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h3 className="text-xl font-bold mb-4 text-gray-800">
              🎯 Button Variants
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <Button variant="primary" size="sm">Primary</Button>
              <Button variant="danger" size="sm">Danger</Button>
              <Button variant="teal" size="sm">Teal</Button>
              <Button variant="purple" size="sm">Purple</Button>
              <Button variant="grad1" size="sm">Gradient</Button>
              <Button variant="glass-blue" size="sm">Glass</Button>
              <Button icon="🚀" size="sm">Icon</Button>
              <Button effect="glow" size="sm">Glow</Button>
            </div>
          </div>

          {/* Input Showcase */}
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h3 className="text-xl font-bold mb-4 text-gray-800">
              📝 Input Variants
            </h3>
            <div className="space-y-3">
              <Input variant="primary" placeholder="Primary input" size="sm" />
              <Input variant="teal" placeholder="Teal input" size="sm" />
              <Input variant="purple" placeholder="Purple input" size="sm" />
              <Input 
                variant="primary" 
                icon="🔍" 
                iconPosition="left" 
                placeholder="Search input" 
                size="sm" 
              />
            </div>
          </div>
        </div>

        {/* Glassmorphism Form */}
        <div className="relative mb-8">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 rounded-2xl blur-3xl opacity-30"></div>
          <div className="relative bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
            <h2 className="text-2xl font-bold mb-6 text-white">
              🔮 Glassmorphism Form
            </h2>
            
            <Form 
              variant="minimal"
              padding="0"
              customStyles={{
                background: 'transparent'
              }}
            >
              <div className="grid md:grid-cols-2 gap-6">
                <FormField 
                  label="Username" 
                  labelVariant="glow"
                  padding="0.5rem 0"
                >
                  <Input 
                    variant="glass-blue"
                    icon="👤"
                    iconPosition="left"
                    placeholder="Enter username"
                    padding="15px 20px"
                    borderRadius="10px"
                  />
                </FormField>
                
                <FormField 
                  label="Password" 
                  labelVariant="glow"
                  padding="0.5rem 0"
                >
                  <Input 
                    type="password"
                    variant="glass-purple"
                    icon="🔒"
                    iconPosition="left"
                    placeholder="Enter password"
                    padding="15px 20px"
                    borderRadius="10px"
                  />
                </FormField>
              </div>
              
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
        </div>

        {/* Footer */}
        <footer className="text-center py-8 text-gray-600">
          <p className="text-lg">
            🎨 UI-GIZMO Next.js Example - Built with Next.js 14 and TypeScript
          </p>
          <p className="text-sm mt-2">
            Unlimited customization options for modern web applications
          </p>
        </footer>
      </div>
    </div>
  );
};

export default NextJSExample;
