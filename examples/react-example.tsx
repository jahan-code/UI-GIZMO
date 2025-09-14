import React, { useState } from 'react';
import { Button, Input, Form, FormField } from '../src';

// React Example Component
const ReactExample = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Form submitted! Check console for data.');
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
      padding: '2rem',
      fontFamily: 'system-ui, sans-serif'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h1 style={{ 
          fontSize: '3rem', 
          fontWeight: 'bold', 
          textAlign: 'center',
          marginBottom: '3rem',
          background: 'linear-gradient(45deg, #667eea, #764ba2)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent'
        }}>
          🎨 UI-GIZMO React Example
        </h1>

        {/* Basic Buttons Showcase */}
        <div style={{ 
          background: 'white', 
          borderRadius: '12px', 
          padding: '2rem', 
          marginBottom: '2rem',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
        }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>
            🎯 Button Showcase
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
            <Button variant="primary">Primary</Button>
            <Button variant="danger">Danger</Button>
            <Button variant="teal">Teal</Button>
            <Button variant="purple">Purple</Button>
            <Button variant="grad1">Gradient 1</Button>
            <Button variant="grad2">Gradient 2</Button>
            <Button variant="glass-blue">Glass Blue</Button>
            <Button variant="glass-purple">Glass Purple</Button>
          </div>
        </div>

        {/* Button with Icons */}
        <div style={{ 
          background: 'white', 
          borderRadius: '12px', 
          padding: '2rem', 
          marginBottom: '2rem',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
        }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>
            🎭 Buttons with Icons
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
            <Button icon="🚀" iconPosition="left">Launch</Button>
            <Button icon="📧" iconPosition="right">Send Email</Button>
            <Button icon="🔒" iconPosition="left" variant="danger">Secure</Button>
            <Button icon="⭐" iconColor="#ffd700">Star</Button>
            <Button icon="❤️" iconColor="#ff6b6b">Love</Button>
            <Button icon="🎨" iconSize="lg">Art</Button>
          </div>
        </div>

        {/* Input Showcase */}
        <div style={{ 
          background: 'white', 
          borderRadius: '12px', 
          padding: '2rem', 
          marginBottom: '2rem',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
        }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>
            📝 Input Showcase
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
            <Input variant="primary" placeholder="Primary input" />
            <Input variant="teal" placeholder="Teal input" />
            <Input variant="purple" placeholder="Purple input" />
            <Input variant="grad1" placeholder="Gradient input" />
            <Input variant="glass-blue" placeholder="Glass input" />
            <Input 
              variant="primary" 
              icon="📧" 
              iconPosition="left" 
              placeholder="Email with icon" 
            />
            <Input 
              variant="teal" 
              icon="🔍" 
              iconPosition="right" 
              placeholder="Search with icon" 
            />
            <Input 
              variant="purple" 
              icon="🔒" 
              iconPosition="left" 
              type="password" 
              placeholder="Password with icon" 
            />
          </div>
        </div>

        {/* Complete Form */}
        <div style={{ 
          background: 'white', 
          borderRadius: '12px', 
          padding: '2rem', 
          marginBottom: '2rem',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
        }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>
            📋 Complete Contact Form
          </h2>
          <Form 
            variant="card" 
            padding="2rem" 
            maxWidth="600px"
            margin="0 auto"
            fontFamily="'Inter', sans-serif"
            boxShadow="0 20px 25px -5px rgba(0,0,0,0.1)"
            onSubmit={handleSubmit}
          >
            <h3 style={{ 
              fontSize: '1.5rem', 
              fontWeight: 'bold', 
              marginBottom: '1.5rem',
              textAlign: 'center',
              background: 'linear-gradient(45deg, #667eea, #764ba2)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              Get in Touch
            </h3>
            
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
            
            <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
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
                  flex: 1
                }}
              >
                Send Message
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
                  border: '2px solid #e2e8f0',
                  color: '#6b7280',
                  background: 'transparent',
                  flex: 1
                }}
                onClick={() => setFormData({ name: '', email: '', message: '' })}
              >
                Clear
              </Button>
            </div>
          </Form>
        </div>

        {/* Custom Styled Form */}
        <div style={{ 
          background: 'white', 
          borderRadius: '12px', 
          padding: '2rem', 
          marginBottom: '2rem',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
        }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>
            🎨 Custom Styled Form
          </h2>
          <Form 
            backgroundColor="#f0f9ff" 
            borderRadius="20px" 
            padding="3rem"
            boxShadow="0 20px 25px -5px rgba(0,0,0,0.1)"
            customStyles={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white'
            }}
          >
            <h3 style={{ 
              fontSize: '1.5rem', 
              fontWeight: 'bold', 
              marginBottom: '1.5rem',
              textAlign: 'center',
              color: 'white'
            }}>
              Custom Styled Form
            </h3>
            
            <FormField 
              label="Custom Input" 
              labelVariant="glow"
              padding="1rem"
              backgroundColor="rgba(255,255,255,0.1)"
              borderRadius="10px"
            >
              <Input 
                padding="15px 20px"
                borderRadius="10px"
                fontSize="16px"
                customStyles={{
                  background: 'rgba(255,255,255,0.2)',
                  color: 'white',
                  border: '1px solid rgba(255,255,255,0.3)',
                  borderRadius: '8px'
                }}
                placeholder="Custom styled input"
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
              Custom Button
            </Button>
          </Form>
        </div>

        {/* Footer */}
        <footer style={{ 
          textAlign: 'center', 
          padding: '2rem 0',
          color: '#6b7280'
        }}>
          <p>
            🎨 UI-GIZMO React Example - Unlimited customization options!
          </p>
        </footer>
      </div>
    </div>
  );
};

export default ReactExample;
