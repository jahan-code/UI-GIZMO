import React from 'react';
import { FormProps } from '../../types';
import { cn } from '../../utils/cn';

const formVariants = {
  card: 'bg-white rounded-lg shadow-md p-6',
  gradient: 'bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg p-6 text-white',
  glass: 'bg-white/10 backdrop-blur-md border border-white/20 rounded-lg p-6',
  minimal: 'bg-transparent p-0'
};

const shadowClasses = {
  sm: 'shadow-sm',
  md: 'shadow-md',
  lg: 'shadow-lg',
  xl: 'shadow-xl',
  none: 'shadow-none'
};

export const Form: React.FC<FormProps> = ({
  onSubmit,
  children,
  className = '',
  variant = 'card',
  background = 'white',
  shadow = 'md',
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
  const formClass = cn(
    formVariants[variant],
    shadowClasses[shadow],
    className
  );

  // Create custom styles object
  const createCustomStyles = (): React.CSSProperties => {
    const styles: React.CSSProperties = {};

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

  return (
    <form 
      onSubmit={onSubmit} 
      className={formClass}
      style={createCustomStyles()}
      {...props}
    >
      {children}
    </form>
  );
};
