# For Loop Practice Questions with Patterns

## Basic For Loop Questions

### **Q1: Count Up** - *Counter Pattern* ✅
```javascript
Write a for loop that prints numbers from 1 to 10
```

### **Q2: Count Down** - *Counter Pattern* ✅
```javascript
Write a for loop that prints numbers from 10 to 1
```

### **Q3: Even Numbers** - *Filter Pattern + Counter Pattern* ✅
```javascript
Write a for loop that prints only even numbers from 2 to 20
```

### **Q4: Skip Count** - *Counter Pattern* ✅
```javascript
Write a for loop that prints every 3rd number from 0 to 30 (0, 3, 6, 9...) 
```

## Basic Array with For Loop Questions

### **Q5: Print Array Elements** - *Iteration Pattern* ✅
```javascript
const colors = ['red', 'blue', 'green', 'yellow'];
// Use a for loop to print each color
```

### **Q6: Sum Array Elements** - *Accumulator Pattern* ✅
```javascript
const numbers = [5, 10, 15, 20, 25];
// Use a for loop to calculate the sum of all numbers
```

### **Q7: Find Maximum** - *Comparison Pattern + Accumulator Pattern* ✅
```javascript
const scores = [85, 92, 78, 96, 88];
// Use a for loop to find the highest score
```

### **Q8: Count Specific Elements** - *Counter Pattern + Filter Pattern*
```javascript
const grades = ['A', 'B', 'A', 'C', 'A', 'B'];
// Use a for loop to count how many 'A' grades there are
```

## Intermediate Questions

### **Q9: Build New Array** - *Transform Pattern + Builder Pattern*
```javascript
const prices = [10, 20, 30, 40];
// Use a for loop to create a new array with 20% tax added to each price
```

### **Q10: String Lengths** - *Transform Pattern + Builder Pattern*
```javascript
const words = ['hello', 'world', 'javascript', 'loop'];
// Use a for loop to create an array of the length of each word
```

### **Q11: Filter with For Loop** - *Filter Pattern + Builder Pattern*
```javascript
const ages = [12, 18, 25, 16, 30, 14];
// Use a for loop to create an array of only adults (18+)
```

### **Q12: Index Usage** - *Index-Based Pattern + Transform Pattern*
```javascript
const students = ['Alice', 'Bob', 'Charlie', 'Diana'];
// Use a for loop to print: "Student 1: Alice", "Student 2: Bob", etc.
```

## Advanced Questions

### **Q13: Reverse Array (Without reverse())** - *Builder Pattern + Index-Based Pattern*
```javascript
const original = [1, 2, 3, 4, 5];
// Use a for loop to create a reversed array [5, 4, 3, 2, 1]
```

### **Q14: Find Element Position** - *Search Pattern*
```javascript
const fruits = ['apple', 'banana', 'orange', 'grape'];
// Use a for loop to find the index of 'orange' (should return 2)
```

### **Q15: Remove Duplicates** - *Filter Pattern + Builder Pattern + Search Pattern*
```javascript
const numbers = [1, 2, 2, 3, 4, 4, 5];
// Use a for loop to create an array without duplicates
```

### **Q16: Nested Arrays** - *Nested Iteration Pattern*
```javascript
const matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];
// Use nested for loops to print all numbers
```

## Real-World Scenarios

### **Q17: Shopping Cart Total** - *Accumulator Pattern + Transform Pattern*
```javascript
const cart = [
  { name: 'shirt', price: 25, quantity: 2 },
  { name: 'pants', price: 40, quantity: 1 },
  { name: 'shoes', price: 60, quantity: 1 }
];
// Use a for loop to calculate total cost (price * quantity for each item)
```

### **Q18: Grade Calculator** - *Transform Pattern + Builder Pattern*
```javascript
const scores = [85, 90, 78, 92, 88];
// Use a for loop to convert scores to letter grades:
// 90+ = 'A', 80-89 = 'B', 70-79 = 'C', 60-69 = 'D', <60 = 'F'
```

### **Q19: Text Processing** - *Accumulator Pattern + Transform Pattern*
```javascript
const sentence = "hello world javascript";
// Use a for loop on the split words to count total characters (excluding spaces)
```

### **Q20: Data Validation** - *Filter Pattern + Validation Pattern + Builder Pattern*
```javascript
const emails = ['user@email.com', 'invalid-email', 'test@test.com', 'bad'];
// Use a for loop to create an array of only valid emails (containing '@')
```

## Challenge Questions

### **Q21: Fibonacci Sequence** - *Builder Pattern + Accumulator Pattern*
```javascript
// Use a for loop to generate the first 10 numbers of Fibonacci sequence
// [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]
```

### **Q22: Prime Numbers** - *Filter Pattern + Validation Pattern + Nested Iteration Pattern*
```javascript
// Use for loops to find all prime numbers between 1 and 50
```

### **Q23: Array Comparison** - *Comparison Pattern + Validation Pattern*
```javascript
const arr1 = [1, 2, 3, 4];
const arr2 = [1, 2, 3, 4];
// Use a for loop to check if two arrays are identical
```

## **Array Destructuring**

### **Q24: Basic Array Destructuring**
```javascript
const coordinates = [40.7128, -74.0060, 'New York', 'USA'];
// Extract latitude, longitude, skip city, get country
// Expected: lat = 40.7128, lng = -74.0060, country = 'USA'
```

### **Q25: Default Values with Destructuring**
```javascript
const scores = [95, 87];
// Extract first, second, and third scores (third should default to 0)
// Expected: first = 95, second = 87, third = 0
```

### **Q26: Nested Array Destructuring**
```javascript
const data = [['John', 25], ['Jane', 30], ['Bob', 35]];
// Extract the first person's name and age using destructuring
// Expected: firstName = 'John', firstAge = 25
```

## **Object Destructuring**

### **Q27: Object Destructuring with Renaming**
```javascript
const user = {
  id: 123,
  profile: {
    firstName: 'John',
    lastName: 'Doe',
    contact: {
      email: 'john@email.com',
      phone: '555-1234'
    }
  }
};
// Extract firstName as name, email, and phone in one line
```

### **Q28: Function Parameters Destructuring**
```javascript
// Write a function that takes a person object and returns a formatted string
// Input: {name: 'Alice', age: 30, city: 'Paris', country: 'France'}
// Output: "Alice, 30 years old, lives in Paris, France"
```

### **Q29: Mixed Destructuring**
```javascript
const apiResponse = {
  status: 'success',
  data: [
    { id: 1, name: 'Product A', price: 29.99 },
    { id: 2, name: 'Product B', price: 39.99 }
  ],
  meta: { total: 2, page: 1 }
};
// Extract status, first product's name, and total count
```

---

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

---

# Higher Order Functions Practice Questions

## **Map Function**

### **Q36: Complex Map Operations**
```javascript
const students = [
  { name: 'Alice', grades: [85, 90, 78] },
  { name: 'Bob', grades: [92, 88, 94] },
  { name: 'Charlie', grades: [76, 81, 72] }
];

// Using map, create an array of objects with:
// - name
// - average grade
// - letter grade (A: 90+, B: 80-89, C: 70-79, F: <70)
```

### **Q37: String Transformation**
```javascript
const words = ['javascript', 'python', 'java', 'c++'];
// Use map to create an array where each word is capitalized 
// and has its length appended: ['Javascript(10)', 'Python(6)', ...]
```

### **Q38: Price Calculation**
```javascript
const items = [
  { name: 'Laptop', price: 1000, taxRate: 0.08 },
  { name: 'Phone', price: 500, taxRate: 0.1 },
  { name: 'Tablet', price: 300, taxRate: 0.08 }
];
// Use map to create an array with final prices including tax
```

## **Filter Function**

### **Q39: Filter and Chain Operations**
```javascript
const products = [
  { name: 'Laptop', price: 999, category: 'Electronics', inStock: true },
  { name: 'Shirt', price: 29, category: 'Clothing', inStock: false },
  { name: 'Phone', price: 699, category: 'Electronics', inStock: true },
  { name: 'Jeans', price: 89, category: 'Clothing', inStock: true }
];

// Chain operations to:
// 1. Filter products that are in stock and under $700
// 2. Map to get just name and discounted price (20% off)
// 3. Sort by price (lowest first)
```

### **Q40: Complex Filtering**
```javascript
const employees = [
  { name: 'John', age: 28, department: 'IT', salary: 75000, experience: 3 },
  { name: 'Sarah', age: 35, department: 'HR', salary: 65000, experience: 7 },
  { name: 'Mike', age: 42, department: 'IT', salary: 95000, experience: 12 },
  { name: 'Lisa', age: 29, department: 'Marketing', salary: 70000, experience: 5 }
];

// Filter employees who are:
// - In IT department OR have more than 5 years experience
// - AND earn more than $70,000
```

## **Reduce Function**

### **Q41: Reduce Challenges**
```javascript
const transactions = [
  { type: 'deposit', amount: 100, date: '2023-01-15' },
  { type: 'withdrawal', amount: 50, date: '2023-01-16' },
  { type: 'deposit', amount: 200, date: '2023-01-17' },
  { type: 'withdrawal', amount: 75, date: '2023-01-18' }
];

// Using reduce:
// 1. Calculate final balance (deposits add, withdrawals subtract)
// 2. Count transactions by type
// 3. Find the largest single transaction amount
```

### **Q42: Group By with Reduce**
```javascript
const orders = [
  { id: 1, customer: 'Alice', amount: 250, status: 'completed' },
  { id: 2, customer: 'Bob', amount: 150, status: 'pending' },
  { id: 3, customer: 'Alice', amount: 300, status: 'completed' },
  { id: 4, customer: 'Charlie', amount: 200, status: 'completed' }
];

// Use reduce to group orders by customer and calculate total spent per customer
```

---

# Combined Challenge Questions

## **Q43: Data Processing Pipeline**
```javascript
const rawData = [
  "Alice,25,Engineer,75000,New York",
  "Bob,30,Designer,65000,San Francisco", 
  "Charlie,35,Manager,85000,Chicago",
  "Diana,28,Developer,70000,Austin"
];

// Process this data to:
// 1. Parse each string into an object {name, age, role, salary, city}
// 2. Filter employees under 30 OR earning more than $70000
// 3. Group by city using reduce
// 4. Calculate average salary per city
```

## **Q44: Advanced Array Manipulation**
```javascript
// Create a function called 'processOrders' that:
// 1. Takes an array of order objects: {id, items: [{name, price, quantity}], customerType}
// 2. Calculates total for each order using map and reduce
// 3. Applies discount: 10% for 'premium' customers, 5% for 'regular'
// 4. Returns summary: {totalOrders, totalRevenue, averageOrderValue, topCustomerType}
```

## **Q45: String Processing Challenge**
```javascript
const sentences = [
  "The quick brown fox jumps over lazy dogs",
  "JavaScript is a versatile programming language",
  "Practice makes perfect in coding"
];

// Using array methods and destructuring:
// 1. Find the longest word across all sentences
// 2. Count total words
// 3. Create acronym from each sentence (first letter of each word)
// 4. Return object with all statistics
```

## **Q46: Library System Final Challenge**
```javascript
// Create a library system with these features:
const books = [
  {title: "1984", author: "George Orwell", year: 1949, genre: "Dystopian", available: true},
  {title: "Pride and Prejudice", author: "Jane Austen", year: 1813, genre: "Romance", available: false},
  // ... more books
];

// Implement functions using the concepts you've learned:
// 1. addBooks(...newBooks) - adds multiple books using spread
// 2. findBooks({genre, year, available} = {}) - uses destructuring for optional filters  
// 3. getStatistics() - uses reduce to get counts by genre, decade, availability
// 4. updateAvailability(titles) - uses map to update multiple books' availability
// 5. getRecommendations(preferences = {}) - complex filtering and sorting
```

# Additional Higher Order Functions Practice Questions

## **Advanced Array Methods**

### **Q47: forEach Practice**
```javascript
const temperatures = [22, 25, 19, 30, 28, 15, 32];
// Use forEach to:
// 1. Print each temperature with its index: "Day 1: 22°C"
// 2. Count how many days were above 25°C
// 3. Create a weather report string
```

### **Q48: Map with Complex Transformations**
```javascript
const products = [
  { name: 'Laptop', price: 1200, category: 'Electronics', inStock: true },
  { name: 'Book', price: 15, category: 'Education', inStock: false },
  { name: 'Phone', price: 800, category: 'Electronics', inStock: true }
];
// Use map to create an array of product cards with:
// - Formatted name (uppercase)
// - Price with currency symbol
// - Availability status
// - Category badge
// Expected: [{display: "LAPTOP - $1200", status: "Available", badge: "ELECTRONICS"}, ...]
```

### **Q49: Filter with Multiple Conditions**
```javascript
const employees = [
  { name: 'Alice', dept: 'Engineering', salary: 95000, experience: 5, remote: true },
  { name: 'Bob', dept: 'Marketing', salary: 65000, experience: 3, remote: false },
  { name: 'Charlie', dept: 'Engineering', salary: 110000, experience: 8, remote: true },
  { name: 'Diana', dept: 'Sales', salary: 75000, experience: 6, remote: false }
];
// Use filter to find employees who:
// 1. Work in Engineering AND earn more than $90k
// 2. Have more than 5 years experience OR work remotely
// 3. Are in Sales or Marketing AND don't work remotely
```

### **Q50: Reduce for Advanced Calculations**
```javascript
const salesData = [
  { month: 'Jan', sales: 12000, expenses: 8000, region: 'North' },
  { month: 'Feb', sales: 15000, expenses: 9000, region: 'South' },
  { month: 'Mar', sales: 18000, expenses: 11000, region: 'North' },
  { month: 'Apr', sales: 14000, expenses: 8500, region: 'South' }
];
// Use reduce to calculate:
// 1. Total profit across all months (sales - expenses)
// 2. Average monthly sales
// 3. Best performing month (highest profit)
// 4. Profit by region
```

## **Find and Search Methods**

### **Q51: find and findIndex Practice**
```javascript
const inventory = [
  { id: 'A001', name: 'Widget', quantity: 50, location: 'Warehouse A' },
  { id: 'B002', name: 'Gadget', quantity: 0, location: 'Warehouse B' },
  { id: 'C003', name: 'Tool', quantity: 25, location: 'Warehouse A' }
];
// 1. Find the first out-of-stock item
// 2. Find the index of item with id 'C003'
// 3. Find the first item in 'Warehouse A' with quantity > 30
```

### **Q52: some and every Practice**
```javascript
const students = [
  { name: 'John', grades: [85, 90, 78, 92] },
  { name: 'Jane', grades: [95, 88, 91, 94] },
  { name: 'Bob', grades: [72, 68, 75, 70] }
];
// Use some/every to check:
// 1. Do all students have at least one grade above 90?
// 2. Does every student have all grades above 60?
// 3. Do some students have all grades above 85?
```

## **Sorting and Advanced Operations**

### **Q53: sort with Custom Comparisons**
```javascript
const movies = [
  { title: 'Inception', year: 2010, rating: 8.8, genre: 'Sci-Fi' },
  { title: 'The Shawshank Redemption', year: 1994, rating: 9.3, genre: 'Drama' },
  { title: 'Interstellar', year: 2014, rating: 8.6, genre: 'Sci-Fi' }
];
// Sort movies by:
// 1. Rating (highest first)
// 2. Year (newest first)
// 3. Title (alphabetically)
// 4. Genre first, then rating within each genre
```

### **Q54: Chaining Multiple Array Methods**
```javascript
const orders = [
  { id: 1, customer: 'Alice', items: ['laptop', 'mouse'], total: 1200, status: 'completed' },
  { id: 2, customer: 'Bob', items: ['phone'], total: 800, status: 'pending' },
  { id: 3, customer: 'Alice', items: ['keyboard', 'monitor'], total: 600, status: 'completed' },
  { id: 4, customer: 'Charlie', items: ['tablet'], total: 400, status: 'cancelled' }
];
// Chain array methods to:
// 1. Get all completed orders
// 2. Sort by total amount (highest first)
// 3. Extract customer names and totals
// 4. Calculate total revenue from completed orders
```

## **Custom Higher Order Functions**

### **Q55: Custom Higher Order Functions**
```javascript
// Create your own higher order functions:
// 1. createValidator(condition) - returns a function that validates based on condition
// 2. createTransformer(transformation) - returns a function that transforms data
// 3. createAggregator(operation) - returns a function that aggregates data

const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
// Example usage:
// const isEven = createValidator(x => x % 2 === 0);
// const double = createTransformer(x => x * 2);
// const sum = createAggregator((acc, val) => acc + val);
```

### **Q56: flatMap Practice**
```javascript
const classes = [
  { name: 'Math', students: ['Alice', 'Bob'] },
  { name: 'Science', students: ['Charlie', 'Diana', 'Eve'] },
  { name: 'History', students: ['Frank'] }
];
// Use flatMap to:
// 1. Get all student names in one flat array
// 2. Create student-class pairs: ['Alice-Math', 'Bob-Math', ...]
```

## **Complex Real-World Scenarios**

### **Q57: Array Method Olympics**
```javascript
const ecommerce = [
  { 
    orderId: 1, 
    customer: 'John', 
    items: [
      { name: 'Laptop', price: 1000, quantity: 1, category: 'Electronics' },
      { name: 'Mouse', price: 25, quantity: 2, category: 'Electronics' }
    ],
    date: '2024-01-15'
  },
  {
    orderId: 2,
    customer: 'Jane',
    items: [
      { name: 'Book', price: 15, quantity: 3, category: 'Education' },
      { name: 'Pen', price: 2, quantity: 5, category: 'Office' }
    ],
    date: '2024-01-16'
  }
];
// Complex challenge - use multiple array methods to:
// 1. Calculate total revenue per order
// 2. Find the most expensive item across all orders
// 3. Group items by category with total quantities
// 4. Find customers who bought Electronics
// 5. Calculate average order value
```

### **Q58: Functional Programming Patterns**
```javascript
const weatherData = [
  { city: 'New York', temp: 22, humidity: 60, condition: 'sunny' },
  { city: 'London', temp: 15, humidity: 80, condition: 'rainy' },
  { city: 'Tokyo', temp: 28, humidity: 70, condition: 'cloudy' },
  { city: 'Sydney', temp: 25, humidity: 55, condition: 'sunny' }
];
// Implement these functional patterns:
// 1. Pipeline: filter sunny cities → map to display format → sort by temperature
// 2. Compose: Create a function that combines multiple transformations
// 3. Curry: Create a curried function for filtering by condition and temperature range
```

### **Q59: Performance and Efficiency**
```javascript
const bigData = Array.from({length: 1000}, (_, i) => ({
  id: i,
  value: Math.floor(Math.random() * 100),
  active: Math.random() > 0.5
}));
// Practice efficient array operations:
// 1. Find first 5 active items with value > 50 (use find + counter, don't process all)
// 2. Use some() instead of filter().length > 0
// 3. Use early returns in reduce for better performance
```

## **Real-World Application Challenges**

### **Q60: Shopping Cart System**
```javascript
const cart = [
  { id: 1, name: 'Shirt', price: 29.99, quantity: 2, discount: 0.1 },
  { id: 2, name: 'Shoes', price: 89.99, quantity: 1, discount: 0.05 },
  { id: 3, name: 'Hat', price: 19.99, quantity: 3, discount: 0 }
];
// Calculate: subtotal, discount amount, tax (8%), final total
// Requirements:
// 1. Use map to calculate line totals with discounts
// 2. Use reduce to get subtotal
// 3. Calculate tax and final total
// 4. Return detailed receipt object
```

### **Q61: Data Analytics Dashboard**
```javascript
const userSessions = [
  { userId: 1, pages: ['home', 'products', 'cart'], duration: 300, converted: true },
  { userId: 2, pages: ['home', 'about'], duration: 120, converted: false },
  { userId: 3, pages: ['products', 'cart', 'checkout'], duration: 450, converted: true }
];
// Analyze and return:
// 1. Conversion rate
// 2. Average session duration
// 3. Most visited pages (with counts)
// 4. Funnel analysis (how many users reach each step)
```

### **Q62: Grade Management System**
```javascript
const courseData = [
  {
    course: 'Mathematics',
    students: [
      { name: 'Alice', assignments: [85, 90, 88], exams: [92, 87] },
      { name: 'Bob', assignments: [78, 82, 85], exams: [88, 85] }
    ]
  },
  {
    course: 'Physics',
    students: [
      { name: 'Alice', assignments: [90, 85, 92], exams: [89, 91] },
      { name: 'Charlie', assignments: [75, 80, 78], exams: [82, 79] }
    ]
  }
];
// Calculate:
// 1. Final grades (assignments 60%, exams 40%)
// 2. Course averages
// 3. Student rankings per course
// 4. Overall GPA per student across all courses
```

### **Q63: Inventory Management**
```javascript
const inventory = [
  { id: 1, name: 'Widget A', category: 'Tools', stock: 50, price: 10, supplier: 'ABC Corp' },
  { id: 2, name: 'Gadget B', category: 'Electronics', stock: 0, price: 25, supplier: 'XYZ Ltd' },
  { id: 3, name: 'Tool C', category: 'Tools', stock: 15, price: 8, supplier: 'ABC Corp' }
];
// Create functions using higher order functions:
// 1. getLowStockItems(threshold) - items below threshold
// 2. getValueByCategory() - total inventory value per category
// 3. getReorderList() - out of stock items with supplier info
// 4. applyPriceIncrease(category, percentage) - update prices for category
```

## **Ultimate Challenge**

### **Q64: Ultimate Method Chaining Challenge**
```javascript
const apiData = [
  { 
    id: 1, 
    name: 'Product A', 
    price: 100, 
    category: 'Electronics', 
    tags: ['popular', 'new'], 
    reviews: [{rating: 5}, {rating: 4}] 
  },
  { 
    id: 2, 
    name: 'Product B', 
    price: 200, 
    category: 'Clothing', 
    tags: ['sale'], 
    reviews: [{rating: 3}, {rating: 4}, {rating: 5}] 
  },
  { 
    id: 3, 
    name: 'Product C', 
    price: 150, 
    category: 'Electronics', 
    tags: ['popular'], 
    reviews: [{rating: 5}, {rating: 5}, {rating: 4}] 
  }
];
// Create the ultimate chain that:
// 1. Filters products with 'popular' tag
// 2. Adds average rating to each product
// 3. Sorts by average rating (highest first)
// 4. Groups by category
// 5. Calculates category statistics (count, avg price, avg rating)
// Do it all in one beautiful chain!
```

### **Q65: Build Your Own Array Methods**
```javascript
// Implement these array methods from scratch:
// 1. myMap(callback) - recreate Array.prototype.map
// 2. myFilter(callback) - recreate Array.prototype.filter
// 3. myReduce(callback, initialValue) - recreate Array.prototype.reduce
// 4. myFind(callback) - recreate Array.prototype.find

// Test with:
const testArray = [1, 2, 3, 4, 5];
// testArray.myMap(x => x * 2) should return [2, 4, 6, 8, 10]
// testArray.myFilter(x => x > 2) should return [3, 4, 5]
// testArray.myReduce((acc, val) => acc + val, 0) should return 15
```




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

