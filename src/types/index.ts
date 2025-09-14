import { ReactNode } from 'react';

// Enhanced Button Props with Icon Support
export interface ButtonProps {
  children?: ReactNode;
  variant?: 'primary' | 'danger' | 'outline' | 'secondary' | 'ghost' | 'link' | 'red' | 'teal' | 'blue' | 'yellow' | 'purple' | 'green' | 'orange' | 'pink' | 'grad1' | 'grad2' | 'grad3' | 'grad4' | 'grad5' | 'grad6' | 'grad7' | 'grad8' | 'glass-red' | 'glass-teal' | 'glass-blue' | 'glass-purple';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'icon' | 'full';
  effect?: 'glow' | 'glow-red' | 'glow-teal' | 'glow-blue' | 'glow-green' | 'rounded' | 'pill' | 'success' | 'error' | 'warning' | 'disabled' | 'loading';
  disabled?: boolean;
  loading?: boolean;
  onClick?: () => void;
  className?: string;
  
  // Icon and Image Support
  icon?: ReactNode | string;
  iconPosition?: 'left' | 'right' | 'top' | 'bottom' | 'only';
  iconSize?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  iconColor?: string;
  
  // Image Support
  image?: string;
  imageAlt?: string;
  imageSize?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  
  // Custom styling overrides
  customColor?: string;
  customHoverColor?: string;
  customTextColor?: string;
  customBorderColor?: string;
  
  // Gradient support
  gradientColors?: string[];
  gradientDirection?: 'to-right' | 'to-left' | 'to-top' | 'to-bottom' | 'to-top-right' | 'to-top-left' | 'to-bottom-right' | 'to-bottom-left';
}

// Enhanced Input Props with complete customization
export interface InputProps {
  type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url' | 'search';
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  error?: boolean;
  className?: string;
  
  // All button-style variants
  variant?: 'primary' | 'danger' | 'outline' | 'secondary' | 'ghost' | 'link' | 'red' | 'teal' | 'blue' | 'yellow' | 'purple' | 'green' | 'orange' | 'pink' | 'grad1' | 'grad2' | 'grad3' | 'grad4' | 'grad5' | 'grad6' | 'grad7' | 'grad8' | 'glass-red' | 'glass-teal' | 'glass-blue' | 'glass-purple';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full';
  effect?: 'glow' | 'glow-red' | 'glow-teal' | 'glow-blue' | 'glow-green' | 'rounded' | 'pill' | 'success' | 'error' | 'warning' | 'disabled' | 'loading';
  loading?: boolean;
  
  // Icon support
  icon?: ReactNode | string;
  iconPosition?: 'left' | 'right';
  iconSize?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  iconColor?: string;
  
  // Custom styling
  customColor?: string;
  customTextColor?: string;
  customBorderColor?: string;
  gradientColors?: string[];
  gradientDirection?: 'to-right' | 'to-left' | 'to-top' | 'to-bottom' | 'to-top-right' | 'to-top-left' | 'to-bottom-right' | 'to-bottom-left';
  
  // Input Layout & Spacing
  padding?: string | number;
  margin?: string | number;
  gap?: string | number;
  width?: string | number;
  height?: string | number;
  maxWidth?: string | number;
  minWidth?: string | number;
  maxHeight?: string | number;
  minHeight?: string | number;
  
  // Input Positioning
  position?: 'static' | 'relative' | 'absolute' | 'fixed' | 'sticky';
  top?: string | number;
  right?: string | number;
  bottom?: string | number;
  left?: string | number;
  zIndex?: number;
  
  // Input Border & Radius
  border?: string;
  borderWidth?: string | number;
  borderStyle?: 'solid' | 'dashed' | 'dotted' | 'double' | 'none';
  borderColor?: string;
  borderRadius?: string | number;
  borderTopLeftRadius?: string | number;
  borderTopRightRadius?: string | number;
  borderBottomLeftRadius?: string | number;
  borderBottomRightRadius?: string | number;
  
  // Input Typography
  fontFamily?: string;
  fontSize?: string | number;
  fontWeight?: 'normal' | 'bold' | 'bolder' | 'lighter' | number;
  fontStyle?: 'normal' | 'italic' | 'oblique';
  textAlign?: 'left' | 'center' | 'right' | 'justify';
  lineHeight?: string | number;
  letterSpacing?: string | number;
  textTransform?: 'none' | 'uppercase' | 'lowercase' | 'capitalize';
  textDecoration?: 'none' | 'underline' | 'overline' | 'line-through';
  
  // Input Background & Effects
  backgroundColor?: string;
  backgroundImage?: string;
  backgroundSize?: 'cover' | 'contain' | 'auto' | string;
  backgroundPosition?: string;
  backgroundRepeat?: 'no-repeat' | 'repeat' | 'repeat-x' | 'repeat-y';
  opacity?: number;
  backdropFilter?: string;
  filter?: string;
  
  // Input Shadow & Effects
  boxShadow?: string;
  textShadow?: string;
  transform?: string;
  transition?: string;
  animation?: string;
  
  // Input Display & Flexbox
  display?: 'block' | 'inline' | 'inline-block' | 'flex' | 'inline-flex' | 'grid' | 'inline-grid' | 'none';
  flexDirection?: 'row' | 'row-reverse' | 'column' | 'column-reverse';
  flexWrap?: 'nowrap' | 'wrap' | 'wrap-reverse';
  justifyContent?: 'flex-start' | 'flex-end' | 'center' | 'space-between' | 'space-around' | 'space-evenly';
  alignItems?: 'stretch' | 'flex-start' | 'flex-end' | 'center' | 'baseline';
  alignContent?: 'stretch' | 'flex-start' | 'flex-end' | 'center' | 'space-between' | 'space-around';
  flex?: string | number;
  flexGrow?: number;
  flexShrink?: number;
  flexBasis?: string | number;
  
  // Input Grid
  gridTemplateColumns?: string;
  gridTemplateRows?: string;
  gridTemplateAreas?: string;
  gridGap?: string | number;
  gridColumnGap?: string | number;
  gridRowGap?: string | number;
  gridColumn?: string;
  gridRow?: string;
  gridArea?: string;
  justifyItems?: 'start' | 'end' | 'center' | 'stretch';
  placeItems?: string;
  placeContent?: string;
  
  // Input Overflow
  overflow?: 'visible' | 'hidden' | 'scroll' | 'auto';
  overflowX?: 'visible' | 'hidden' | 'scroll' | 'auto';
  overflowY?: 'visible' | 'hidden' | 'scroll' | 'auto';
  
  // Input Cursor & User Interaction
  cursor?: 'auto' | 'default' | 'pointer' | 'text' | 'move' | 'not-allowed' | 'grab' | 'grabbing';
  userSelect?: 'auto' | 'none' | 'text' | 'all';
  pointerEvents?: 'auto' | 'none';
  
  // Input Custom Styling
  customStyles?: React.CSSProperties;
}

// Enhanced FormField Props with complete customization
export interface FormFieldProps {
  label?: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
  className?: string;
  labelVariant?: 'primary' | 'danger' | 'teal' | 'purple' | 'green' | 'gradient' | 'glow';
  labelSize?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  
  // FormField Layout & Spacing
  padding?: string | number;
  margin?: string | number;
  gap?: string | number;
  width?: string | number;
  height?: string | number;
  maxWidth?: string | number;
  minWidth?: string | number;
  maxHeight?: string | number;
  minHeight?: string | number;
  
  // FormField Positioning
  position?: 'static' | 'relative' | 'absolute' | 'fixed' | 'sticky';
  top?: string | number;
  right?: string | number;
  bottom?: string | number;
  left?: string | number;
  zIndex?: number;
  
  // FormField Border & Radius
  border?: string;
  borderWidth?: string | number;
  borderStyle?: 'solid' | 'dashed' | 'dotted' | 'double' | 'none';
  borderColor?: string;
  borderRadius?: string | number;
  
  // FormField Typography
  fontFamily?: string;
  fontSize?: string | number;
  fontWeight?: 'normal' | 'bold' | 'bolder' | 'lighter' | number;
  fontStyle?: 'normal' | 'italic' | 'oblique';
  textAlign?: 'left' | 'center' | 'right' | 'justify';
  lineHeight?: string | number;
  letterSpacing?: string | number;
  textTransform?: 'none' | 'uppercase' | 'lowercase' | 'capitalize';
  textDecoration?: 'none' | 'underline' | 'overline' | 'line-through';
  
  // FormField Background & Effects
  backgroundColor?: string;
  backgroundImage?: string;
  backgroundSize?: 'cover' | 'contain' | 'auto' | string;
  backgroundPosition?: string;
  backgroundRepeat?: 'no-repeat' | 'repeat' | 'repeat-x' | 'repeat-y';
  opacity?: number;
  backdropFilter?: string;
  filter?: string;
  
  // FormField Shadow & Effects
  boxShadow?: string;
  textShadow?: string;
  transform?: string;
  transition?: string;
  animation?: string;
  
  // FormField Display & Flexbox
  display?: 'block' | 'inline' | 'inline-block' | 'flex' | 'inline-flex' | 'grid' | 'inline-grid' | 'none';
  flexDirection?: 'row' | 'row-reverse' | 'column' | 'column-reverse';
  flexWrap?: 'nowrap' | 'wrap' | 'wrap-reverse';
  justifyContent?: 'flex-start' | 'flex-end' | 'center' | 'space-between' | 'space-around' | 'space-evenly';
  alignItems?: 'stretch' | 'flex-start' | 'flex-end' | 'center' | 'baseline';
  alignContent?: 'stretch' | 'flex-start' | 'flex-end' | 'center' | 'space-between' | 'space-around';
  flex?: string | number;
  flexGrow?: number;
  flexShrink?: number;
  flexBasis?: string | number;
  
  // FormField Grid
  gridTemplateColumns?: string;
  gridTemplateRows?: string;
  gridTemplateAreas?: string;
  gridGap?: string | number;
  gridColumnGap?: string | number;
  gridRowGap?: string | number;
  gridColumn?: string;
  gridRow?: string;
  gridArea?: string;
  justifyItems?: 'start' | 'end' | 'center' | 'stretch';
  placeItems?: string;
  placeContent?: string;
  
  // FormField Overflow
  overflow?: 'visible' | 'hidden' | 'scroll' | 'auto';
  overflowX?: 'visible' | 'hidden' | 'scroll' | 'auto';
  overflowY?: 'visible' | 'hidden' | 'scroll' | 'auto';
  
  // FormField Cursor & User Interaction
  cursor?: 'auto' | 'default' | 'pointer' | 'text' | 'move' | 'not-allowed' | 'grab' | 'grabbing';
  userSelect?: 'auto' | 'none' | 'text' | 'all';
  pointerEvents?: 'auto' | 'none';
  
  // FormField Custom Styling
  customStyles?: React.CSSProperties;
}

// Enhanced Form Props with complete customization
export interface FormProps {
  onSubmit?: (data: any) => void;
  children: ReactNode;
  className?: string;
  variant?: 'card' | 'gradient' | 'glass' | 'minimal';
  background?: 'white' | 'grad1' | 'grad2' | 'grad3' | 'glass-red' | 'glass-teal' | 'glass-blue' | 'glass-purple';
  shadow?: 'sm' | 'md' | 'lg' | 'xl' | 'none';
  
  // Form Layout & Spacing
  padding?: string | number;
  margin?: string | number;
  gap?: string | number;
  width?: string | number;
  height?: string | number;
  maxWidth?: string | number;
  minWidth?: string | number;
  maxHeight?: string | number;
  minHeight?: string | number;
  
  // Form Positioning
  position?: 'static' | 'relative' | 'absolute' | 'fixed' | 'sticky';
  top?: string | number;
  right?: string | number;
  bottom?: string | number;
  left?: string | number;
  zIndex?: number;
  
  // Form Border & Radius
  border?: string;
  borderWidth?: string | number;
  borderStyle?: 'solid' | 'dashed' | 'dotted' | 'double' | 'none';
  borderColor?: string;
  borderRadius?: string | number;
  borderTopLeftRadius?: string | number;
  borderTopRightRadius?: string | number;
  borderBottomLeftRadius?: string | number;
  borderBottomRightRadius?: string | number;
  
  // Form Typography
  fontFamily?: string;
  fontSize?: string | number;
  fontWeight?: 'normal' | 'bold' | 'bolder' | 'lighter' | number;
  fontStyle?: 'normal' | 'italic' | 'oblique';
  textAlign?: 'left' | 'center' | 'right' | 'justify';
  lineHeight?: string | number;
  letterSpacing?: string | number;
  textTransform?: 'none' | 'uppercase' | 'lowercase' | 'capitalize';
  textDecoration?: 'none' | 'underline' | 'overline' | 'line-through';
  
  // Form Background & Effects
  backgroundColor?: string;
  backgroundImage?: string;
  backgroundSize?: 'cover' | 'contain' | 'auto' | string;
  backgroundPosition?: string;
  backgroundRepeat?: 'no-repeat' | 'repeat' | 'repeat-x' | 'repeat-y';
  opacity?: number;
  backdropFilter?: string;
  filter?: string;
  
  // Form Shadow & Effects
  boxShadow?: string;
  textShadow?: string;
  transform?: string;
  transition?: string;
  animation?: string;
  
  // Form Display & Flexbox
  display?: 'block' | 'inline' | 'inline-block' | 'flex' | 'inline-flex' | 'grid' | 'inline-grid' | 'none';
  flexDirection?: 'row' | 'row-reverse' | 'column' | 'column-reverse';
  flexWrap?: 'nowrap' | 'wrap' | 'wrap-reverse';
  justifyContent?: 'flex-start' | 'flex-end' | 'center' | 'space-between' | 'space-around' | 'space-evenly';
  alignItems?: 'stretch' | 'flex-start' | 'flex-end' | 'center' | 'baseline';
  alignContent?: 'stretch' | 'flex-start' | 'flex-end' | 'center' | 'space-between' | 'space-around';
  flex?: string | number;
  flexGrow?: number;
  flexShrink?: number;
  flexBasis?: string | number;
  
  // Form Grid
  gridTemplateColumns?: string;
  gridTemplateRows?: string;
  gridTemplateAreas?: string;
  gridGap?: string | number;
  gridColumnGap?: string | number;
  gridRowGap?: string | number;
  gridColumn?: string;
  gridRow?: string;
  gridArea?: string;
  justifyItems?: 'start' | 'end' | 'center' | 'stretch';
  placeItems?: string;
  placeContent?: string;
  
  // Form Overflow
  overflow?: 'visible' | 'hidden' | 'scroll' | 'auto';
  overflowX?: 'visible' | 'hidden' | 'scroll' | 'auto';
  overflowY?: 'visible' | 'hidden' | 'scroll' | 'auto';
  
  // Form Cursor & User Interaction
  cursor?: 'auto' | 'default' | 'pointer' | 'text' | 'move' | 'not-allowed' | 'grab' | 'grabbing';
  userSelect?: 'auto' | 'none' | 'text' | 'all';
  pointerEvents?: 'auto' | 'none';
  
  // Form Custom Styling
  customStyles?: React.CSSProperties;
}

