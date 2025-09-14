import React from 'react';
import { InputProps } from '../../types';
import { cn } from '../../utils/cn';

// Input variants (same as buttons)
const inputVariants = {
  primary: 'border-blue-600 focus:border-blue-700 focus:ring-blue-500 bg-white',
  danger: 'border-red-600 focus:border-red-700 focus:ring-red-500 bg-white',
  outline: 'border-2 border-gray-400 focus:border-gray-600 focus:ring-gray-500 bg-white',
  secondary: 'border-gray-300 focus:border-gray-500 focus:ring-gray-500 bg-gray-50',
  ghost: 'border-transparent focus:border-gray-400 focus:ring-gray-500 bg-transparent',
  link: 'border-transparent focus:border-blue-400 focus:ring-blue-500 bg-transparent',
  
  // Custom colors
  red: 'border-red-500 focus:border-red-600 focus:ring-red-500 bg-white',
  teal: 'border-teal-500 focus:border-teal-600 focus:ring-teal-500 bg-white',
  blue: 'border-blue-500 focus:border-blue-600 focus:ring-blue-500 bg-white',
  yellow: 'border-yellow-500 focus:border-yellow-600 focus:ring-yellow-500 bg-white',
  purple: 'border-purple-500 focus:border-purple-600 focus:ring-purple-500 bg-white',
  green: 'border-green-500 focus:border-green-600 focus:ring-green-500 bg-white',
  orange: 'border-orange-500 focus:border-orange-600 focus:ring-orange-500 bg-white',
  pink: 'border-pink-500 focus:border-pink-600 focus:ring-pink-500 bg-white',
  
  // Gradients
  grad1: 'border-transparent bg-gradient-to-r from-red-400 to-teal-400 text-white placeholder-white/70',
  grad2: 'border-transparent bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 text-white placeholder-white/70',
  grad3: 'border-transparent bg-gradient-to-r from-pink-500 via-red-500 to-blue-500 text-white placeholder-white/70',
  grad4: 'border-transparent bg-gradient-to-br from-red-400 via-teal-400 to-blue-400 text-white placeholder-white/70',
  grad5: 'border-transparent bg-gradient-to-br from-purple-600 to-blue-600 text-white placeholder-white/70',
  grad6: 'border-transparent bg-gradient-to-r from-orange-500 to-pink-500 text-white placeholder-white/70',
  grad7: 'border-transparent bg-gradient-to-r from-green-500 to-blue-500 text-white placeholder-white/70',
  grad8: 'border-transparent bg-gradient-to-r from-yellow-500 to-red-500 text-white placeholder-white/70',
  
  // Glassmorphism
  'glass-red': 'border-red-500/20 bg-red-500/10 backdrop-blur-md text-red-600 placeholder-red-400/70',
  'glass-teal': 'border-teal-500/20 bg-teal-500/10 backdrop-blur-md text-teal-600 placeholder-teal-400/70',
  'glass-blue': 'border-blue-500/20 bg-blue-500/10 backdrop-blur-md text-blue-600 placeholder-blue-400/70',
  'glass-purple': 'border-purple-500/20 bg-purple-500/10 backdrop-blur-md text-purple-600 placeholder-purple-400/70'
};

// Input sizes
const inputSizes = {
  xs: 'h-7 px-2 text-xs',
  sm: 'h-8 px-3 text-sm',
  md: 'h-10 px-4 text-sm',
  lg: 'h-12 px-6 text-base',
  xl: 'h-14 px-8 text-lg',
  full: 'h-10 w-full px-4 text-sm'
};

// Effect classes
const effectClasses = {
  glow: 'shadow-lg shadow-purple-500/50 focus:shadow-purple-500/70',
  'glow-red': 'shadow-lg shadow-red-500/50 focus:shadow-red-500/70',
  'glow-teal': 'shadow-lg shadow-teal-500/50 focus:shadow-teal-500/70',
  'glow-blue': 'shadow-lg shadow-blue-500/50 focus:shadow-blue-500/70',
  'glow-green': 'shadow-lg shadow-green-500/50 focus:shadow-green-500/70',
  rounded: 'rounded-2xl',
  pill: 'rounded-full',
  success: 'border-green-500 focus:border-green-600 focus:ring-green-500 bg-green-50',
  error: 'border-red-500 focus:border-red-600 focus:ring-red-500 bg-red-50',
  warning: 'border-yellow-500 focus:border-yellow-600 focus:ring-yellow-500 bg-yellow-50',
  disabled: 'opacity-50 cursor-not-allowed bg-gray-100',
  loading: 'relative'
};

// Icon sizes
const iconSizes = {
  xs: 'w-3 h-3',
  sm: 'w-4 h-4',
  md: 'w-5 h-5',
  lg: 'w-6 h-6',
  xl: 'w-8 h-8'
};

// Icon component
const Icon = ({ icon, size, color }: { icon: React.ReactNode | string; size: string; color?: string }) => {
  if (typeof icon === 'string') {
    return <span className={cn(iconSizes[size as keyof typeof iconSizes], 'flex items-center justify-center')} style={{ color }}>{icon}</span>;
  }
  return <div className={cn(iconSizes[size as keyof typeof iconSizes], 'flex items-center justify-center')} style={{ color }}>{icon}</div>;
};

// Loading spinner
const LoadingSpinner = () => (
  <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
    <div className="w-4 h-4 border-2 border-gray-400 border-t-transparent rounded-full animate-spin"></div>
  </div>
);

export const Input: React.FC<InputProps> = ({
  type = 'text',
  placeholder,
  value,
  onChange,
  disabled = false,
  error = false,
  className = '',
  icon,
  iconPosition = 'left',
  iconSize = 'md',
  iconColor,
  variant = 'primary',
  size = 'md',
  effect,
  loading = false,
  customColor,
  customTextColor,
  customBorderColor,
  gradientColors,
  gradientDirection = 'to-right',
  // Layout & Spacing
  padding,
  margin,
  gap,
  width,
  height,
  maxWidth,
  minWidth,
  maxHeight,
  minHeight,
  // Positioning
  position,
  top,
  right,
  bottom,
  left,
  zIndex,
  // Border & Radius
  border,
  borderWidth,
  borderStyle,
  borderColor,
  borderRadius,
  borderTopLeftRadius,
  borderTopRightRadius,
  borderBottomLeftRadius,
  borderBottomRightRadius,
  // Typography
  fontFamily,
  fontSize,
  fontWeight,
  fontStyle,
  textAlign,
  lineHeight,
  letterSpacing,
  textTransform,
  textDecoration,
  // Background & Effects
  backgroundColor,
  backgroundImage,
  backgroundSize,
  backgroundPosition,
  backgroundRepeat,
  opacity,
  backdropFilter,
  filter,
  // Shadow & Effects
  boxShadow,
  textShadow,
  transform,
  transition,
  animation,
  // Display & Flexbox
  display,
  flexDirection,
  flexWrap,
  justifyContent,
  alignItems,
  alignContent,
  flex,
  flexGrow,
  flexShrink,
  flexBasis,
  // Grid
  gridTemplateColumns,
  gridTemplateRows,
  gridTemplateAreas,
  gridGap,
  gridColumnGap,
  gridRowGap,
  gridColumn,
  gridRow,
  gridArea,
  justifyItems,
  placeItems,
  placeContent,
  // Overflow
  overflow,
  overflowX,
  overflowY,
  // Cursor & User Interaction
  cursor,
  userSelect,
  pointerEvents,
  // Custom Styling
  customStyles,
  ...props
}) => {
  const baseClasses = 'w-full border rounded-md transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-0 disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variantClass = customColor || gradientColors ? '' : inputVariants[variant];
  const sizeClass = inputSizes[size];
  const effectClass = effect ? effectClasses[effect] : '';
  const errorClass = error ? 'border-red-500 focus:border-red-600 focus:ring-red-500 bg-red-50' : '';
  
  const isDisabled = disabled || loading || effect === 'disabled';
  const showLoading = loading || effect === 'loading';

  // Create custom styles for all customization options
  const createCustomStyles = (): React.CSSProperties => {
    const styles: React.CSSProperties = {};

    // Custom colors and gradients (existing)
    if (customColor) {
      styles.backgroundColor = customColor;
    }
    if (customTextColor) {
      styles.color = customTextColor;
    }
    if (customBorderColor) {
      styles.borderColor = customBorderColor;
    }
    if (gradientColors && gradientColors.length > 0) {
      const gradientStops = gradientColors.join(', ');
      styles.background = `linear-gradient(${gradientDirection}, ${gradientStops})`;
      styles.color = 'white';
    }

    // Layout & Spacing
    if (padding !== undefined) styles.padding = typeof padding === 'number' ? `${padding}px` : padding;
    if (margin !== undefined) styles.margin = typeof margin === 'number' ? `${margin}px` : margin;
    if (gap !== undefined) styles.gap = typeof gap === 'number' ? `${gap}px` : gap;
    if (width !== undefined) styles.width = typeof width === 'number' ? `${width}px` : width;
    if (height !== undefined) styles.height = typeof height === 'number' ? `${height}px` : height;
    if (maxWidth !== undefined) styles.maxWidth = typeof maxWidth === 'number' ? `${maxWidth}px` : maxWidth;
    if (minWidth !== undefined) styles.minWidth = typeof minWidth === 'number' ? `${minWidth}px` : minWidth;
    if (maxHeight !== undefined) styles.maxHeight = typeof maxHeight === 'number' ? `${maxHeight}px` : maxHeight;
    if (minHeight !== undefined) styles.minHeight = typeof minHeight === 'number' ? `${minHeight}px` : minHeight;

    // Positioning
    if (position) styles.position = position;
    if (top !== undefined) styles.top = typeof top === 'number' ? `${top}px` : top;
    if (right !== undefined) styles.right = typeof right === 'number' ? `${right}px` : right;
    if (bottom !== undefined) styles.bottom = typeof bottom === 'number' ? `${bottom}px` : bottom;
    if (left !== undefined) styles.left = typeof left === 'number' ? `${left}px` : left;
    if (zIndex !== undefined) styles.zIndex = zIndex;

    // Border & Radius
    if (border) styles.border = border;
    if (borderWidth !== undefined) styles.borderWidth = typeof borderWidth === 'number' ? `${borderWidth}px` : borderWidth;
    if (borderStyle) styles.borderStyle = borderStyle;
    if (borderColor) styles.borderColor = borderColor;
    if (borderRadius !== undefined) styles.borderRadius = typeof borderRadius === 'number' ? `${borderRadius}px` : borderRadius;
    if (borderTopLeftRadius !== undefined) styles.borderTopLeftRadius = typeof borderTopLeftRadius === 'number' ? `${borderTopLeftRadius}px` : borderTopLeftRadius;
    if (borderTopRightRadius !== undefined) styles.borderTopRightRadius = typeof borderTopRightRadius === 'number' ? `${borderTopRightRadius}px` : borderTopRightRadius;
    if (borderBottomLeftRadius !== undefined) styles.borderBottomLeftRadius = typeof borderBottomLeftRadius === 'number' ? `${borderBottomLeftRadius}px` : borderBottomLeftRadius;
    if (borderBottomRightRadius !== undefined) styles.borderBottomRightRadius = typeof borderBottomRightRadius === 'number' ? `${borderBottomRightRadius}px` : borderBottomRightRadius;

    // Typography
    if (fontFamily) styles.fontFamily = fontFamily;
    if (fontSize !== undefined) styles.fontSize = typeof fontSize === 'number' ? `${fontSize}px` : fontSize;
    if (fontWeight !== undefined) styles.fontWeight = fontWeight;
    if (fontStyle) styles.fontStyle = fontStyle;
    if (textAlign) styles.textAlign = textAlign;
    if (lineHeight !== undefined) styles.lineHeight = typeof lineHeight === 'number' ? lineHeight : lineHeight;
    if (letterSpacing !== undefined) styles.letterSpacing = typeof letterSpacing === 'number' ? `${letterSpacing}px` : letterSpacing;
    if (textTransform) styles.textTransform = textTransform;
    if (textDecoration) styles.textDecoration = textDecoration;

    // Background & Effects
    if (backgroundColor) styles.backgroundColor = backgroundColor;
    if (backgroundImage) styles.backgroundImage = backgroundImage;
    if (backgroundSize) styles.backgroundSize = backgroundSize;
    if (backgroundPosition) styles.backgroundPosition = backgroundPosition;
    if (backgroundRepeat) styles.backgroundRepeat = backgroundRepeat;
    if (opacity !== undefined) styles.opacity = opacity;
    if (backdropFilter) styles.backdropFilter = backdropFilter;
    if (filter) styles.filter = filter;

    // Shadow & Effects
    if (boxShadow) styles.boxShadow = boxShadow;
    if (textShadow) styles.textShadow = textShadow;
    if (transform) styles.transform = transform;
    if (transition) styles.transition = transition;
    if (animation) styles.animation = animation;

    // Display & Flexbox
    if (display) styles.display = display;
    if (flexDirection) styles.flexDirection = flexDirection;
    if (flexWrap) styles.flexWrap = flexWrap;
    if (justifyContent) styles.justifyContent = justifyContent;
    if (alignItems) styles.alignItems = alignItems;
    if (alignContent) styles.alignContent = alignContent;
    if (flex !== undefined) styles.flex = typeof flex === 'number' ? flex : flex;
    if (flexGrow !== undefined) styles.flexGrow = flexGrow;
    if (flexShrink !== undefined) styles.flexShrink = flexShrink;
    if (flexBasis !== undefined) styles.flexBasis = typeof flexBasis === 'number' ? `${flexBasis}px` : flexBasis;

    // Grid
    if (gridTemplateColumns) styles.gridTemplateColumns = gridTemplateColumns;
    if (gridTemplateRows) styles.gridTemplateRows = gridTemplateRows;
    if (gridTemplateAreas) styles.gridTemplateAreas = gridTemplateAreas;
    if (gridGap !== undefined) styles.gridGap = typeof gridGap === 'number' ? `${gridGap}px` : gridGap;
    if (gridColumnGap !== undefined) styles.gridColumnGap = typeof gridColumnGap === 'number' ? `${gridColumnGap}px` : gridColumnGap;
    if (gridRowGap !== undefined) styles.gridRowGap = typeof gridRowGap === 'number' ? `${gridRowGap}px` : gridRowGap;
    if (gridColumn) styles.gridColumn = gridColumn;
    if (gridRow) styles.gridRow = gridRow;
    if (gridArea) styles.gridArea = gridArea;
    if (justifyItems) styles.justifyItems = justifyItems;
    if (placeItems) styles.placeItems = placeItems;
    if (placeContent) styles.placeContent = placeContent;

    // Overflow
    if (overflow) styles.overflow = overflow;
    if (overflowX) styles.overflowX = overflowX;
    if (overflowY) styles.overflowY = overflowY;

    // Cursor & User Interaction
    if (cursor) styles.cursor = cursor;
    if (userSelect) styles.userSelect = userSelect;
    if (pointerEvents) styles.pointerEvents = pointerEvents;

    // Merge with custom styles
    if (customStyles) {
      Object.assign(styles, customStyles);
    }

    return styles;
  };

  const inputElement = (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange?.(e.target.value)}
      disabled={isDisabled}
      className={cn(
        baseClasses,
        variantClass,
        sizeClass,
        effectClass,
        errorClass,
        icon && iconPosition === 'left' ? 'pl-10' : '',
        icon && iconPosition === 'right' ? 'pr-10' : '',
        showLoading ? 'pr-10' : '',
        className
      )}
      style={createCustomStyles()}
      {...props}
    />
  );

  if (icon || showLoading) {
    return (
      <div className="relative">
        {inputElement}
        {icon && iconPosition === 'left' && (
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
            <Icon icon={icon} size={iconSize} color={iconColor} />
          </div>
        )}
        {icon && iconPosition === 'right' && !showLoading && (
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
            <Icon icon={icon} size={iconSize} color={iconColor} />
          </div>
        )}
        {showLoading && <LoadingSpinner />}
      </div>
    );
  }

  return inputElement;
};
