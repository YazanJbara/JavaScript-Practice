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