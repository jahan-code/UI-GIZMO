import React from 'react';
import { ButtonProps } from '../../types';
import { cn } from '../../utils/cn';

// Icon size mappings
const iconSizes = {
  xs: 'w-3 h-3',
  sm: 'w-4 h-4', 
  md: 'w-5 h-5',
  lg: 'w-6 h-6',
  xl: 'w-8 h-8'
};

// Image size mappings
const imageSizes = {
  xs: 'w-3 h-3',
  sm: 'w-4 h-4',
  md: 'w-5 h-5', 
  lg: 'w-6 h-6',
  xl: 'w-8 h-8'
};

// Button variants
const buttonVariants = {
  primary: 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500 shadow-md hover:shadow-lg border border-blue-700',
  danger: 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-500 shadow-md hover:shadow-lg border border-red-700',
  outline: 'border-2 border-gray-400 text-gray-700 hover:bg-gray-50 focus:ring-gray-500 bg-white shadow-sm hover:shadow-md',
  secondary: 'bg-gray-100 text-gray-800 hover:bg-gray-200 focus:ring-gray-500 border border-gray-300 shadow-sm hover:shadow-md',
  ghost: 'text-gray-700 hover:bg-gray-100 focus:ring-gray-500 border border-transparent',
  link: 'text-blue-600 underline-offset-4 hover:underline focus:ring-blue-500 border border-transparent',
  
  // Custom colors
  red: 'bg-red-500 text-white hover:bg-red-600 focus:ring-red-500 shadow-md hover:shadow-lg border border-red-600',
  teal: 'bg-teal-500 text-white hover:bg-teal-600 focus:ring-teal-500 shadow-md hover:shadow-lg border border-teal-600',
  blue: 'bg-blue-500 text-white hover:bg-blue-600 focus:ring-blue-500 shadow-md hover:shadow-lg border border-blue-600',
  yellow: 'bg-yellow-500 text-black hover:bg-yellow-600 focus:ring-yellow-500 shadow-md hover:shadow-lg border border-yellow-600',
  purple: 'bg-purple-500 text-white hover:bg-purple-600 focus:ring-purple-500 shadow-md hover:shadow-lg border border-purple-600',
  green: 'bg-green-500 text-white hover:bg-green-600 focus:ring-green-500 shadow-md hover:shadow-lg border border-green-600',
  orange: 'bg-orange-500 text-white hover:bg-orange-600 focus:ring-orange-500 shadow-md hover:shadow-lg border border-orange-600',
  pink: 'bg-pink-500 text-white hover:bg-pink-600 focus:ring-pink-500 shadow-md hover:shadow-lg border border-pink-600',
  
  // Gradients
  grad1: 'bg-gradient-to-r from-red-400 to-teal-400 text-white shadow-md hover:shadow-lg border border-transparent',
  grad2: 'bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 text-white shadow-md hover:shadow-lg border border-transparent',
  grad3: 'bg-gradient-to-r from-pink-500 via-red-500 to-blue-500 text-white shadow-md hover:shadow-lg border border-transparent',
  grad4: 'bg-gradient-to-br from-red-400 via-teal-400 to-blue-400 text-white shadow-md hover:shadow-lg border border-transparent',
  grad5: 'bg-gradient-to-br from-purple-600 to-blue-600 text-white shadow-md hover:shadow-lg border border-transparent',
  grad6: 'bg-gradient-to-r from-orange-500 to-pink-500 text-white shadow-md hover:shadow-lg border border-transparent',
  grad7: 'bg-gradient-to-r from-green-500 to-blue-500 text-white shadow-md hover:shadow-lg border border-transparent',
  grad8: 'bg-gradient-to-r from-yellow-500 to-red-500 text-white shadow-md hover:shadow-lg border border-transparent',
  
  // Glassmorphism
  'glass-red': 'bg-red-500/10 backdrop-blur-md border border-red-500/20 text-red-600 shadow-lg',
  'glass-teal': 'bg-teal-500/10 backdrop-blur-md border border-teal-500/20 text-teal-600 shadow-lg',
  'glass-blue': 'bg-blue-500/10 backdrop-blur-md border border-blue-500/20 text-blue-600 shadow-lg',
  'glass-purple': 'bg-purple-500/10 backdrop-blur-md border border-purple-500/20 text-purple-600 shadow-lg'
};

// Button sizes
const buttonSizes = {
  xs: 'h-7 px-3 text-xs font-medium',
  sm: 'h-8 px-4 text-sm font-medium',
  md: 'h-10 px-6 text-sm font-medium',
  lg: 'h-12 px-8 text-base font-medium',
  xl: 'h-14 px-10 text-lg font-medium',
  icon: 'h-10 w-10',
  full: 'h-10 w-full text-sm font-medium'
};

// Effect classes
const effectClasses = {
  glow: 'shadow-lg shadow-purple-500/50',
  'glow-red': 'shadow-lg shadow-red-500/50',
  'glow-teal': 'shadow-lg shadow-teal-500/50',
  'glow-blue': 'shadow-lg shadow-blue-500/50',
  'glow-green': 'shadow-lg shadow-green-500/50',
  rounded: 'rounded-2xl',
  pill: 'rounded-full',
  success: 'bg-green-500 text-white hover:bg-green-600',
  error: 'bg-red-500 text-white hover:bg-red-600',
  warning: 'bg-yellow-500 text-black hover:bg-yellow-600',
  disabled: 'opacity-50 cursor-not-allowed',
  loading: 'relative'
};

// Loading spinner component
const LoadingSpinner = () => (
  <div className="absolute inset-0 flex items-center justify-center">
    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
  </div>
);

// Icon component
const Icon = ({ icon, size, color }: { icon: React.ReactNode | string; size: string; color?: string }) => {
  if (typeof icon === 'string') {
    // Handle emoji or unicode icons
    if (icon.length <= 2) {
      return <span className={cn(iconSizes[size as keyof typeof iconSizes], 'flex items-center justify-center')} style={{ color }}>{icon}</span>;
    }
    // Handle SVG strings
    return <div className={cn(iconSizes[size as keyof typeof iconSizes], 'flex items-center justify-center')} dangerouslySetInnerHTML={{ __html: icon }} style={{ color }} />;
  }
  
  // Handle React components
  return <div className={cn(iconSizes[size as keyof typeof iconSizes], 'flex items-center justify-center')} style={{ color }}>{icon}</div>;
};

// Image component
const Image = ({ src, alt, size }: { src: string; alt?: string; size: string }) => (
  <img 
    src={src} 
    alt={alt || ''} 
    className={cn(imageSizes[size as keyof typeof imageSizes], 'object-cover rounded')}
  />
);

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  effect,
  disabled = false,
  loading = false,
  onClick,
  className = '',
  icon,
  iconPosition = 'left',
  iconSize = 'md',
  iconColor,
  image,
  imageAlt,
  imageSize = 'md',
  customColor,
  customHoverColor,
  customTextColor,
  customBorderColor,
  gradientColors,
  gradientDirection = 'to-right',
  ...props
}) => {
  // Create custom styles for custom colors and gradients
  const createCustomStyles = () => {
    const styles: React.CSSProperties = {
      textDecoration: 'none',
      userSelect: 'none',
      outline: 'none',
      position: 'relative',
      overflow: 'hidden'
    };

    if (customColor) {
      styles.backgroundColor = customColor;
    }
    if (customTextColor) {
      styles.color = customTextColor;
    }
    if (customBorderColor) {
      styles.borderColor = customBorderColor;
      styles.borderWidth = '1px';
      styles.borderStyle = 'solid';
    }
    if (gradientColors && gradientColors.length > 0) {
      const gradientStops = gradientColors.join(', ');
      styles.background = `linear-gradient(${gradientDirection}, ${gradientStops})`;
      styles.color = 'white';
    }

    return styles;
  };

  const baseClasses = 'inline-flex items-center justify-center rounded-md font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none';
  
  const variantClass = customColor || gradientColors ? '' : buttonVariants[variant];
  const sizeClass = buttonSizes[size];
  const effectClass = effect ? effectClasses[effect] : '';
  
  const isDisabled = disabled || loading || effect === 'disabled';
  const showLoading = loading || effect === 'loading';

  // Determine content layout based on icon position
  const renderContent = () => {
    const iconElement = icon && <Icon icon={icon} size={iconSize} color={iconColor} />;
    const imageElement = image && <Image src={image} alt={imageAlt} size={imageSize} />;
    const textElement = children && <span className={showLoading ? 'opacity-0' : ''}>{children}</span>;

    if (iconPosition === 'only') {
      return iconElement || imageElement;
    }

    if (iconPosition === 'top') {
      return (
        <div className="flex flex-col items-center gap-1">
          {iconElement || imageElement}
          {textElement}
        </div>
      );
    }

    if (iconPosition === 'bottom') {
      return (
        <div className="flex flex-col items-center gap-1">
          {textElement}
          {iconElement || imageElement}
        </div>
      );
    }

    if (iconPosition === 'right') {
      return (
        <div className="flex items-center gap-2">
          {textElement}
          {iconElement || imageElement}
        </div>
      );
    }

    // Default: left position
    return (
      <div className="flex items-center gap-2">
        {iconElement || imageElement}
        {textElement}
      </div>
    );
  };

  return (
    <button
      className={cn(
        baseClasses,
        variantClass,
        sizeClass,
        effectClass,
        className
      )}
      style={createCustomStyles()}
      disabled={isDisabled}
      onClick={onClick}
      {...props}
    >
      {renderContent()}
      {showLoading && <LoadingSpinner />}
    </button>
  );
};
