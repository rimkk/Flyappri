# Fly App Popover Component

A dark mode popover component based on the Figma design, featuring package manager configurations and MCP settings for the Fly App.

## Features

- **Dark Mode Design**: Matches the Figma design with proper dark theme colors
- **Interactive Switches**: Toggle functionality for package managers and IDE configurations
- **Responsive Layout**: Adapts to different screen sizes
- **Accessibility**: Proper focus states and keyboard navigation
- **Smooth Animations**: Hover effects and switch transitions
- **Multiple Formats**: Available in HTML/CSS and React versions

## Files Included

### HTML/CSS Version
- `index.html` - Complete HTML structure with embedded SVG icons
- `styles.css` - All styling for the dark mode popover

### React Version
- `FlyPopover.jsx` - Main React component with interactive functionality
- `FlyPopover.css` - Component-specific styles
- `App.jsx` - Example usage in a React app
- `App.css` - Demo app styling

## Usage

### HTML/CSS Version
Simply open `index.html` in a web browser to view the static version.

### React Version
1. Import the component:
```jsx
import FlyPopover from './FlyPopover';
```

2. Use it in your JSX:
```jsx
function MyApp() {
  return (
    <div>
      <FlyPopover />
    </div>
  );
}
```

## Component Structure

The popover consists of several sections:

1. **Header**: Fly App logo, title, and action buttons (bell, mixer, avatar)
2. **Package Managers**: List of package managers with toggle switches
3. **MCP Config**: IDE configurations with toggle switches
4. **Footer**: "Open in browser" action with external link icon

## Styling

The component uses:
- **Colors**: Dark theme with `#1c1c1c` background, `#0763ee` accent blue
- **Typography**: Open Sans font family with various weights
- **Spacing**: Consistent 8px gaps and 16px padding
- **Shadows**: Subtle drop shadows for depth
- **Transitions**: Smooth 0.2s transitions for interactions

## Interactive Features

- **Switches**: Click to toggle package manager and IDE configurations
- **Hover Effects**: Subtle background changes on interactive elements
- **Focus States**: Keyboard navigation support with blue outline
- **Responsive**: Adapts to smaller screens with adjusted padding

## Customization

You can customize the component by:
- Modifying the color variables in the CSS
- Adding more package managers or IDE configurations
- Adjusting the spacing and sizing
- Changing the icons and branding elements

## Browser Support

- Modern browsers with CSS Grid and Flexbox support
- Requires Open Sans font (loaded via Google Fonts)
- SVG icons for crisp display at all sizes

## License

This component is created based on the Figma design and is available for use in your projects. 