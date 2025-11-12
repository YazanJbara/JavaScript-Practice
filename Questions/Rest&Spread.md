# Rest & Spread Practice Questions

## **Rest Operator**

### **Q30: Function with Rest Parameters**
```javascript
// Create a function called 'analyze' that:
// - Takes a required 'operation' parameter
// - Takes any number of additional numbers
// - Returns {operation, count, sum, average}
// Example: analyze('math', 10, 20, 30) → {operation: 'math', count: 3, sum: 60, average: 20}
```

### **Q31: Array Rest Destructuring**
```javascript
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
// Extract first, second, and collect the rest
// Then find the sum of the "rest" numbers
```

### **Q32: Object Rest Destructuring**
```javascript
const settings = {
  theme: 'dark',
  fontSize: 16,
  notifications: true,
  autoSave: false,
  language: 'en'
};
// Extract theme and fontSize, collect everything else into 'otherSettings'
```

## **Spread Operator**

### **Q33: Array Manipulation**
```javascript
const fruits = ['apple', 'banana'];
const vegetables = ['carrot', 'broccoli'];
const grains = ['rice', 'wheat'];

// Using spread operator:
// 1. Create a 'healthy foods' array combining all three
// 2. Create a new array with 'quinoa' at the beginning and 'spinach' at the end
// 3. Make a copy of fruits and add 'orange' to it
```

### **Q34: Object Cloning and Merging**
```javascript
const defaultSettings = {
  theme: 'light',
  notifications: true,
  language: 'en'
};

const userSettings = {
  theme: 'dark',
  fontSize: 16
};

// Create a final settings object that merges both (user settings should override defaults)
```

### **Q35: Function Arguments with Spread**
```javascript
const numbers = [15, 25, 35, 45];
// Write a function findMaxMin that finds both max and min values
// Call it using spread operator with the numbers array
```
