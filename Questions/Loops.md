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