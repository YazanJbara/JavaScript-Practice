# UI-Related Exercises

### **Q1: Star Rating Component**

```javascript
// Goal:
// Display 5 stars. On hover → highlight up to hovered star.
// On click → save rating. On mouseout → show saved rating again.
//
// Requirements / Hints:
// - Use mouseover, mouseout, click events
// - Track state for 'savedRating' and 'hoverRating'
// - Toggle CSS classes for highlighted stars
// - Accessible: use button elements or role="button"
```

### **Q2: Like Button Counter**

```javascript
// Goal:
// A heart icon that toggles liked/unliked.
// When liked, increase a counter; when unliked, decrease it.
// Optional: animate the icon when toggled.
//
// Requirements / Hints:
// - Maintain boolean 'liked' and numeric 'count'
// - Update DOM text and aria-pressed
// - Use CSS transitions for animation
```

### **Q3: Accordion / FAQ Toggle**

```javascript
// Goal:
// Clicking a question expands its answer. Only one item open at a time.
//
// Requirements / Hints:
// - Use dataset attributes to identify items
// - Toggle 'open' class, close others when opening one
// - Animate height or use max-height transition
```

### **Q4: Counter with Buttons**

```javascript
// Goal:
// + and - buttons that increase/decrease a number. Prevent going below 0.
// Optional: hold the button for continuous increment/decrement.
//
// Requirements / Hints:
// - Use click and mousedown/mouseup for hold behavior
// - Clamp value >= 0
// - Update DOM and disable '-' at zero
```

### **Q5: Dark / Light Mode Toggle**

```javascript
// Goal:
// Toggle between dark and light themes. Save preference to localStorage and apply on reload.
//
// Requirements / Hints:
// - Toggle body class 'dark' / 'light'
// - Persist choice: localStorage.setItem('theme', 'dark')
// - Apply stored theme on page load
```

### **Q6: Progress Bar with Steps**

```javascript
// Goal:
// 4 steps and a visual progress line. "Next" and "Prev" update progress. Disable buttons at ends.
//
// Requirements / Hints:
// - Track currentStep index (1-4)
// - Update width of progress line based on (currentStep - 1) / (steps - 1)
// - Disable prev when at first, next when at last
```

### **Q7: Number Input Formatter**

```javascript
// Goal:
// Input for typing a number. While typing, format as "1,234,567".
//
// Requirements / Hints:
// - Use input event, strip non-digits, add commas with regex
// - Keep caret position predictable (optional)
```

### **Q8: Password Strength Indicator**

```javascript
// Goal:
// Input field for password. Show colored bar/text: weak / medium / strong.
//
// Requirements / Hints:
// - Use regex checks: length, uppercase, digits, symbols
// - Provide visual feedback (color + label)
```

### **Q9: Live Character Counter**

```javascript
// Goal:
// Textarea with max limit (e.g., 200 chars). Show remaining characters and turn red near limit.
//
// Requirements / Hints:
// - Use input event, compute remaining = max - value.length
// - Add warning class when remaining <= threshold
```

### **Q10: Tabs Component**

```javascript
// Goal:
// Three tabs ("Home", "Profile", "Settings"). Clicking a tab shows related content.
//
// Requirements / Hints:
// - Use button tabs with data-target for panels
// - Manage active class and aria-selected for accessibility
```

### **Q11: Image Slider (Manual)**

```javascript
// Goal:
// Show one image at a time with Next/Prev. Wrap around at ends.
//
// Requirements / Hints:
// - Maintain currentIndex, update src or active class
// - Add keyboard navigation (optional)
```

### **Q12: Range Slider Label**

```javascript
// Goal:
// Input[type=range] (0–100). Show current value above thumb that moves with it.
//
// Requirements / Hints:
// - On input, set label text and position using percentage of track width
// - Consider responsive bounds and offsets
```

### **Q13: Toast Notification**

```javascript
// Goal:
// Clicking a button shows a temporary message (e.g., "Saved!"). It disappears after 3s.
//
// Requirements / Hints:
// - Create DOM node for toast, append, setTimeout to remove
// - Allow stacking or single toast behavior
```

### **Q14: Countdown Timer**

```javascript
// Goal:
// Input seconds, Start → countdown updates every second, stops at 0. Optional reset.
//
// Requirements / Hints:
// - Use setInterval, clearInterval when reaches 0 or on reset
// - Disable start while running
```

### **Q15: Editable Text Element**

```javascript
// Goal:
// Click a <p> to turn into an <input>. Press Enter or blur to save and revert.
//
// Requirements / Hints:
// - Replace element or toggle contentEditable/input
// - Handle Enter key and blur to persist value
// - Keep original text if cancelled
```
