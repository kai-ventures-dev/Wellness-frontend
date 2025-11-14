# Tailwind CSS Conversion Guide

## Bootstrap to Tailwind Class Mappings

### Layout & Grid
- `container-fluid` → `w-full`
- `row` → `w-full` or `flex` or `grid`
- `col-12` → `w-full`
- `col-md-6` → `md:w-1/2` or use `grid grid-cols-1 md:grid-cols-2`
- `col-md-4` → `md:w-1/3` or use `grid grid-cols-1 md:grid-cols-3`

### Cards & Containers
- `card` → `rounded-lg shadow-sm bg-white` (or `bg-[#202123]` for dark)
- `card-body` → `p-4` or `p-6`
- `card-title` → `text-lg font-semibold`
- `h-100` → `h-full`

### Buttons
- `btn` → `px-4 py-2 rounded-lg font-medium transition-colors`
- `btn-primary` → `bg-[#00B9ED] text-white hover:bg-[#00a0d3]`
- `btn-outline-primary` → `border border-[#00B9ED] text-[#00B9ED] hover:bg-[#00B9ED] hover:text-white`
- `btn-sm` → `px-3 py-1.5 text-sm`
- `btn-group` → `flex gap-2`

### Badges & Labels
- `badge` → `px-2 py-1 rounded-full text-xs font-medium`
- `bg-success` → `bg-green-100 text-green-800`
- `bg-warning` → `bg-yellow-100 text-yellow-800`
- `bg-danger` → `bg-red-100 text-red-800`
- `bg-info` → `bg-blue-100 text-blue-800`

### Alerts
- `alert alert-info` → `p-3 rounded bg-blue-50` (or `bg-gray-800` for dark)
- `alert alert-success` → `p-3 rounded bg-green-50`
- `alert alert-warning` → `p-3 rounded bg-yellow-50`

### Tables
- `table` → `w-full`
- `table-dark` → dark mode styling
- `table-responsive` → `overflow-x-auto`
- `thead` → `bg-gray-50` (or `bg-gray-800` for dark)
- `th` → `px-4 py-3 text-left font-semibold`
- `td` → `px-4 py-3`

### Forms
- `form-control` → `w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00B9ED]`
- `input-group` → `flex`
- `form-check` → `flex items-center`
- `form-check-input` → `mr-2`
- `form-switch` → use checkbox with custom styling

### Progress Bars
- `progress` → `w-full bg-gray-200 rounded-full h-5 overflow-hidden`
- `progress-bar` → `h-full bg-[#00B9ED] transition-all`

### Lists
- `list-group` → `space-y-2`
- `list-group-item` → `p-4 rounded-lg border`

### Flexbox Utilities
- `d-flex` → `flex`
- `justify-content-between` → `justify-between`
- `justify-content-center` → `justify-center`
- `align-items-center` → `items-center`
- `flex-wrap` → `flex-wrap`
- `flex-grow-1` → `flex-1`
- `gap-2` → `gap-2`

### Spacing
- `mb-0` → `mb-0` (same)
- `mb-2` → `mb-2` (same)
- `mb-3` → `mb-3` (same)
- `mb-4` → `mb-4` (same)
- `mt-2` → `mt-2` (same)
- `mt-3` → `mt-3` (same)
- `mt-4` → `mt-4` (same)
- `me-2` → `mr-2`
- `ms-2` → `ml-2`
- `px-3` → `px-3` (same)
- `py-2` → `py-2` (same)

### Text Utilities
- `text-white` → `text-white` (same)
- `text-dark` → `text-gray-900`
- `text-light` → `text-gray-200`
- `text-muted` → `text-gray-600` or `text-gray-400` for dark
- `text-end` → `text-right`
- `text-center` → `text-center` (same)
- `small` → `text-sm`
- `strong` → `font-semibold` or `font-bold`

### Dark Mode Pattern
Instead of:
```jsx
className={`card ${theme === "dark" ? "bg-dark" : "bg-white"}`}
```

Use:
```jsx
const isDark = theme === "dark";
className={`rounded-lg shadow-sm ${isDark ? "bg-[#202123]" : "bg-white"}`}
```

### Common Patterns

**Card with dark mode:**
```jsx
<div className={`rounded-lg shadow-sm ${isDark ? "bg-[#202123]" : "bg-white"} border-0 p-4`}>
```

**Button with primary color:**
```jsx
<button className="px-4 py-2 bg-[#00B9ED] text-white rounded-lg hover:bg-[#00a0d3] transition-colors">
```

**Badge with color:**
```jsx
<span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
```

**Grid layout:**
```jsx
<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
```

**Flex layout:**
```jsx
<div className="flex justify-between items-center">
```

