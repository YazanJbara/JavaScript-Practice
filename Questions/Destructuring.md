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