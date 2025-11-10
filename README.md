# React Components States Showcase

A simple React application demonstrating state management and component composition. This project features a parent component that manages the state of two counter components and displays their combined total.

## Project Overview

This project showcases fundamental React concepts:
- **State Management** with `useState`
- **Props Passing** from parent to child components
- **Lifting State Up** to manage shared state in a parent component
- **Component Composition** for reusable UI elements
- **CSS for design** with some AI help


## Component Structure

```
Dashboard (Parent)
├── Counter1 (Child)
└── Counter2 (Child)
```

### Components Explanation

#### **Dashboard**
- **Purpose**: Parent component that manages the state for both counters
- **State**: 
  - `count1`: Tracks Counter1's count
  - `count2`: Tracks Counter2's count
- **Features**:
  - Calculates and displays the total count
  - Provides a reset button to set both counters to 0
  - Passes state and setter functions as props to child components

#### **Counter1**
- **Purpose**: Child component that displays and increments the first counter
- **Props**:
  - `count`: Current count value
  - `setCount`: Function to update the count
- **Features**:
  - Increment button ("+")
  - Displays current count

#### **Counter2**
- **Purpose**: Child component that displays and increments the second counter
- **Props**:
  - `count`: Current count value
  - `setCount`: Function to update the count
- **Features**:
  - Increment button ("+")
  - Displays current count

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/react-components-states-showcase.git
cd react-components-states-showcase
```

2. Install dependencies:
```bash
npm install
```

### Running the Application

Start the development server:
```bash
npm start
```

The app will open in your browser at [http://localhost:3000](http://localhost:3000).

## Features

✅ **State Lifting**: Both counters' state is managed by the parent Dashboard component  
✅ **Props Passing**: State and setter functions are passed as props to child components  
✅ **Total Count**: Real-time calculation and display of combined counter values  
✅ **Reset Functionality**: Button to reset both counters to 0  
✅ **Responsive Design**: Modern UI with gradient background and smooth animations  

## File Structure

```
src/
├── App.js              # Main app component
├── App.css             # Global styles
└── Compos/
    ├── Dashboard.js    # Parent component with state management
    ├── Counter1.js     # First counter component
    └── Counter2.js     # Second counter component
```

## Styling

The application features:
- Gradient background (purple to violet)
- Clean white card layout
- Smooth button hover effects with animations
- Modern typography and spacing

## Available Scripts

### `npm start`
Runs the app in development mode on [http://localhost:3000](http://localhost:3000)

### `npm test`
Launches the test runner in interactive watch mode

### `npm run build`
Builds the app for production in the `build` folder

## Learning Concepts

This project demonstrates:
1. **useState Hook**: Managing component state
2. **Props**: Passing data from parent to child components
3. **Lifting State Up**: Moving state to a parent component for data sharing
4. **Event Handling**: Managing button clicks and state updates
5. **Component Reusability**: Creating reusable counter components

## Future Enhancements

- Add decrement buttons for each counter
- Implement custom increment values
- Add local storage to persist counter state
- Create multiple counter instances dynamically

## Technologies Used

- **React 18**: JavaScript library for building user interfaces
- **CSS3**: Styling and animations
- **JavaScript ES6**: Modern JavaScript syntax

## License

This project is open source and available under the MIT License.

## Author

Matheus Gabriel Ferreira Paternez
GitHub: MatheusPaternez

## Created as a learning project to understand React state management and component composition.