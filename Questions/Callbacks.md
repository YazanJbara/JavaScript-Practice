# Understanding Callbacks Basics

### **Q66: Simple Callback Pattern**
```javascript
// Create a function 'greet' that takes a name and a callback function
// The callback should be called with the formatted greeting
// Example: greet('Alice', (message) => console.log(message))
// Output: "Hello, Alice!"

// Then create different callbacks to:
// 1. Log in uppercase
// 2. Log with emojis
// 3. Return the length of the greeting
```

### **Q67: Why Callbacks? - Reusability Demo**
```javascript
const numbers = [1, 2, 3, 4, 5];

// WITHOUT callbacks (repetitive):
// const doubled = [];
// for(let num of numbers) doubled.push(num * 2);
// const tripled = [];
// for(let num of numbers) tripled.push(num * 3);

// WITH callbacks (DRY):
// Create a 'transform' function that takes an array and a callback
// Then reuse it for different transformations
// transform(numbers, x => x * 2)
// transform(numbers, x => x * 3)
// transform(numbers, x => x * x)
```

### **Q68: Callback for Flexibility**
```javascript
// Create a function 'processUser' that takes user data and a callback
const users = [
  { name: 'Alice', age: 25, role: 'admin' },
  { name: 'Bob', age: 30, role: 'user' }
];

// Make it flexible to:
// 1. Format for display: processUser(user, formatDisplay)
// 2. Validate data: processUser(user, validateUser)
// 3. Extract specific fields: processUser(user, extractEmail)
// Show how ONE function handles MULTIPLE use cases
```

## **Callbacks for Asynchronous Operations**

### **Q69: Simulating Async Operations**
```javascript
// Create a function 'fetchUserData' that simulates an API call
// It should take a userId and a callback
// Use setTimeout to simulate delay (1 second)
// Then call the callback with mock user data

function fetchUserData(userId, callback) {
  // Simulate API delay
  // After delay, call callback with user data
}

// Usage:
// fetchUserData(1, (user) => console.log(user));
```

### **Q70: Callback Hell Problem**
```javascript
// Demonstrate callback hell (nested callbacks):
// 1. Get user data
// 2. Get user's posts (needs userId from step 1)
// 3. Get comments on first post (needs postId from step 2)
// 4. Get author of first comment (needs authorId from step 3)

// Show the problem, then refactor using better patterns
```

### **Q71: Error Handling with Callbacks**
```javascript
// Create a function 'divide' that takes two numbers and a callback
// Callback should follow Node.js convention: callback(error, result)
// Handle division by zero as an error

function divide(a, b, callback) {
  // If b is 0, call callback with error
  // Otherwise, call callback with null and result
}

// Usage:
// divide(10, 2, (err, result) => {
//   if (err) console.error(err);
//   else console.log(result);
// });
```

## **DRY Principle with Callbacks**

### **Q72: Before and After - Array Processing**
```javascript
// BEFORE (Repetitive):
const scores = [85, 92, 78, 95, 88];

// Get passing scores (>= 80)
const passing = [];
for (let score of scores) {
  if (score >= 80) passing.push(score);
}

// Get failing scores (< 80)
const failing = [];
for (let score of scores) {
  if (score < 80) failing.push(score);
}

// Get excellent scores (>= 90)
const excellent = [];
for (let score of scores) {
  if (score >= 90) excellent.push(score);
}

// AFTER: Create ONE function 'filterScores' that uses callbacks
// filterScores(scores, score => score >= 80)
// filterScores(scores, score => score < 80)
// filterScores(scores, score => score >= 90)
```

### **Q73: DRY with Data Validation**
```javascript
const formData = {
  email: 'user@example.com',
  password: 'abc123',
  age: 25,
  username: 'john_doe'
};

// Instead of separate validation functions:
// validateEmail(), validatePassword(), validateAge()...

// Create ONE 'validate' function that takes:
// - field name
// - value
// - validation callback
// - error callback

// Then use it for different validations:
// validate('email', formData.email, isValidEmail, onError)
// validate('password', formData.password, isStrongPassword, onError)
```

### **Q74: Reusable Event Handler Pattern**
```javascript
// Create a reusable 'createClickHandler' function
// It should take a callback and return a click handler function

// Example use cases:
const logHandler = createClickHandler((element) => {
  console.log('Clicked:', element);
});

const countHandler = createClickHandler((element) => {
  // Increment and log click count
});

const validateHandler = createClickHandler((element) => {
  // Validate form before submission
});

// Show how this makes code more maintainable
```

## **When to Use Callbacks**

### **Q75: Callbacks vs Direct Calls**
```javascript
// Demonstrate WHEN to use callbacks:

// Case 1: GOOD - Different behaviors needed
function processItems(items, action) {
  items.forEach(item => action(item));
}

// Case 2: BAD - Always same behavior (just call it directly)
function alwaysDouble(num, callback) {
  return callback(num * 2); // Why callback? Just return num * 2
}

// Create examples showing:
// 1. When callbacks ADD value
// 2. When callbacks are OVERKILL
```

### **Q76: Callback Decision Tree**
```javascript
// Create examples for each scenario:

// 1. Use callbacks when: Behavior varies by caller
const data = [1, 2, 3];
// processData(data, sortAscending) vs processData(data, sortDescending)

// 2. Use callbacks when: Async operations
// readFile('data.txt', onFileRead)

// 3. DON'T use callbacks when: Behavior is always the same
// addOne(5, x => x) // Unnecessary callback

// 4. DON'T use callbacks when: Synchronous and simple
// getLength(str, len => len) // Just return directly
```

## **Real-World Callback Patterns**

### **Q77: Custom Array Methods with Callbacks**
```javascript
// Create your own array utility library using callbacks:

const ArrayUtils = {
  // forEach equivalent
  each: function(array, callback) {
    // Implement using callbacks
  },
  
  // filter equivalent
  select: function(array, callback) {
    // Implement using callbacks
  },
  
  // map equivalent
  transform: function(array, callback) {
    // Implement using callbacks
  }
};

// Show how callbacks make this library flexible
```

### **Q78: Event System with Callbacks**
```javascript
// Create a simple event emitter using callbacks

class EventEmitter {
  constructor() {
    this.events = {};
  }
  
  on(eventName, callback) {
    // Register callback for event
  }
  
  emit(eventName, data) {
    // Call all callbacks for this event
  }
}

// Usage:
// const emitter = new EventEmitter();
// emitter.on('userLogin', (user) => console.log('Welcome', user));
// emitter.on('userLogin', (user) => sendEmail(user));
// emitter.emit('userLogin', { name: 'Alice' });
```

### **Q79: Middleware Pattern**
```javascript
// Create a simple middleware system using callbacks

class RequestProcessor {
  constructor() {
    this.middlewares = [];
  }
  
  use(callback) {
    // Add middleware callback
  }
  
  process(request) {
    // Execute all middleware callbacks in order
    // Each callback gets (request, next)
  }
}

// Usage:
// const processor = new RequestProcessor();
// processor.use((req, next) => { console.log('Auth'); next(); });
// processor.use((req, next) => { console.log('Logging'); next(); });
// processor.process({ url: '/api/users' });
```

### **Q80: Retry Logic with Callbacks**
```javascript
// Create a retry function that uses callbacks

function retry(operation, maxAttempts, callback) {
  // Try operation
  // If fails, retry up to maxAttempts times
  // Call callback with result or error
}

// Example:
// function unreliableAPI(callback) {
//   if (Math.random() > 0.7) callback(null, 'Success');
//   else callback(new Error('Failed'));
// }
// 
// retry(unreliableAPI, 3, (err, result) => {
//   if (err) console.error('All attempts failed');
//   else console.log(result);
// });
```

## **Advanced Callback Patterns**

### **Q81: Callbacks with Context**
```javascript
// Create a function that uses callbacks with context binding

class Calculator {
  constructor(initialValue) {
    this.value = initialValue;
  }
  
  compute(callback) {
    // Execute callback with 'this' bound to Calculator instance
  }
}

// Usage should allow:
// const calc = new Calculator(10);
// calc.compute(function(value) { return this.value + value; }, 5);
```

### **Q82: Compose Functions with Callbacks**
```javascript
// Create a 'pipe' function that chains callbacks

function pipe(...callbacks) {
  // Return a function that passes result through all callbacks
}

// Usage:
// const process = pipe(
//   x => x * 2,
//   x => x + 10,
//   x => x / 2
// );
// process(5) // (5 * 2 + 10) / 2 = 10
```

### **Q83: Callback Queue System**
```javascript
// Build a task queue that processes callbacks in order

class TaskQueue {
  constructor() {
    this.tasks = [];
    this.running = false;
  }
  
  add(callback) {
    // Add callback to queue
  }
  
  process() {
    // Execute callbacks one by one
    // Wait for each to complete before next
  }
}

// Demonstrate why this is useful for:
// 1. Rate limiting API calls
// 2. Sequential animations
// 3. Ordered data processing
```

## **Callback Anti-Patterns to Avoid**

### **Q84: Callback Anti-Patterns**
```javascript
// Identify and fix these callback anti-patterns:

// 1. Callback hell (pyramid of doom)
getData((data) => {
  processData(data, (processed) => {
    saveData(processed, (saved) => {
      sendConfirmation(saved, (sent) => {
        // Too nested!
      });
    });
  });
});

// 2. Forgetting error handling
function fetchUser(id, callback) {
  // What if fetch fails?
  fetch(`/users/${id}`).then(callback);
}

// 3. Callback called multiple times
function getData(callback) {
  callback('early data');
  setTimeout(() => callback('late data'), 1000); // Called twice!
}

// Fix each pattern and explain why it's problematic
```

### **Q85: Final Callback Challenge - Build a Mini Library**
```javascript
// Create a utility library that demonstrates ALL callback concepts:

const DataProcessor = {
  // 1. Transform data with callbacks (DRY)
  transform: function(data, transformer) { },
  
  // 2. Async operation with callbacks
  loadData: function(source, callback) { },
  
  // 3. Error handling with callbacks
  validate: function(data, rules, onSuccess, onError) { },
  
  // 4. Event handling with callbacks
  on: function(event, callback) { },
  
  // 5. Chaining with callbacks
  chain: function(...operations) { }
};

// Show how each method demonstrates:
// - When callbacks are useful
// - How they make code DRY
// - Proper error handling
// - Real-world use cases
```

---

## **Key Takeaways for Callbacks**

Use callbacks when you need:
- **Flexibility**: Different behaviors for the same function
- **Async Operations**: Handle results that come later
- **Events**: Respond to things that happen
- **Reusability**: Same logic, different actions (DRY)
- **Separation of Concerns**: Caller decides what to do with result

Avoid callbacks when:
- Behavior is always the same (just use direct code)
- Synchronous and simple (callbacks add unnecessary complexity)
- Too many nested levels (callback hell - use Promises/async-await instead)
