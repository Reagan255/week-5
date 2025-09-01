// ============================================================================
// PART 1: VARIABLE DECLARATIONS AND CONDITIONALS
// ============================================================================

// Global variables to demonstrate different data types
const userName = "JavaScript Learner"
const currentYear = 2024
var isLearning = true
let userAge = null

// Arrays and objects for demonstration
const ageCategories = ["Child", "Teenager", "Adult", "Senior"]
const userStats = {
  tasksCompleted: 0,
  functionsRun: 0,
  loopsExecuted: 0,
}

/**
 * Function to check age category using conditionals
 * Demonstrates if-else statements and comparison operators
 */
function checkAge() {
  // Get input value and convert to number
  const ageInput = document.getElementById("ageInput")
  userAge = Number.parseInt(ageInput.value)

  // Variable to store result message
  let message = ""
  let category = ""

  // Conditional statements to determine age category
  if (isNaN(userAge) || userAge < 0) {
    message = "Please enter a valid age!"
    category = "Invalid"
  } else if (userAge >= 0 && userAge <= 12) {
    category = "Child"
    message = `At ${userAge} years old, you are a ${category}. Keep learning and growing!`
  } else if (userAge >= 13 && userAge <= 19) {
    category = "Teenager"
    message = `At ${userAge} years old, you are a ${category}. These are exciting years!`
  } else if (userAge >= 20 && userAge <= 64) {
    category = "Adult"
    message = `At ${userAge} years old, you are an ${category}. You're in your prime!`
  } else {
    category = "Senior"
    message = `At ${userAge} years old, you are a ${category}. Wisdom comes with age!`
  }

  // Ternary operator example
  const emoji =
    category === "Child"
      ? "🧒"
      : category === "Teenager"
        ? "🧑‍🎓"
        : category === "Adult"
          ? "👨‍💼"
          : category === "Senior"
            ? "👴"
            : "❓"

  // Display result using DOM manipulation
  document.getElementById("ageResult").innerHTML = `
        <h3>Age Analysis Result:</h3>
        <p><strong>Category:</strong> ${category} ${emoji}</p>
        <p><strong>Message:</strong> ${message}</p>
        <p><strong>Year of Birth:</strong> ${currentYear - userAge}</p>
    `
}

// ============================================================================
// PART 2: CUSTOM FUNCTIONS (At least 2 required)
// ============================================================================

/**
 * Custom Function 1: Calculate factorial of a number
 * Demonstrates recursive function and mathematical operations
 */
function calculateFactorial(n) {
  // Base case for recursion
  if (n <= 1) {
    return 1
  }
  // Recursive call
  return n * calculateFactorial(n - 1)
}

/**
 * Custom Function 2: Generate Fibonacci sequence
 * Demonstrates iterative approach and array manipulation
 */
function generateFibonacci(count) {
  // Initialize array with first two Fibonacci numbers
  const sequence = [0, 1]

  // Generate remaining numbers
  for (let i = 2; i < count; i++) {
    sequence[i] = sequence[i - 1] + sequence[i - 2]
  }

  return sequence
}

/**
 * Custom Function 3: Check if number is prime
 * Demonstrates boolean logic and mathematical concepts
 */
function isPrime(num) {
  if (num <= 1) return false
  if (num <= 3) return true
  if (num % 2 === 0 || num % 3 === 0) return false

  for (let i = 5; i * i <= num; i += 6) {
    if (num % i === 0 || num % (i + 2) === 0) {
      return false
    }
  }
  return true
}

/**
 * Function to demonstrate all custom functions
 */
function demonstrateFunctions() {
  const numberInput = document.getElementById("numberInput")
  const number = Number.parseInt(numberInput.value) || 5

  // Increment function counter
  userStats.functionsRun++

  // Call custom functions
  const factorial = calculateFactorial(number)
  const fibonacci = generateFibonacci(number)
  const primeCheck = isPrime(number)

  // Display results
  document.getElementById("functionResults").innerHTML = `
        <h3>Function Results for Number: ${number}</h3>
        <div style="display: grid; gap: 15px;">
            <div>
                <strong>Factorial (${number}!):</strong> ${factorial}
                <br><small>Calculated using recursive function</small>
            </div>
            <div>
                <strong>Fibonacci Sequence (first ${number} numbers):</strong> 
                <br>[${fibonacci.join(", ")}]
                <br><small>Generated using iterative function</small>
            </div>
            <div>
                <strong>Prime Number Check:</strong> ${number} is ${primeCheck ? "" : "NOT "}a prime number
                <br><small>Determined using mathematical algorithm</small>
            </div>
            <div style="background: #e8f5e8; padding: 10px; border-radius: 5px;">
                <strong>Functions Run So Far:</strong> ${userStats.functionsRun}
            </div>
        </div>
    `
}

// ============================================================================
// PART 3: LOOP EXAMPLES (At least 2 required)
// ============================================================================

/**
 * Loop Example 1: For Loop demonstration
 * Creates a multiplication table and demonstrates nested loops
 */
function demonstrateForLoop() {
  userStats.loopsExecuted++

  let output = "<h3>For Loop Example - Multiplication Table (1-5):</h3>"
  output += "<table style='border-collapse: collapse; width: 100%;'>"

  // Nested for loops to create multiplication table
  for (let i = 1; i <= 5; i++) {
    output += "<tr>"
    for (let j = 1; j <= 5; j++) {
      const product = i * j
      output += `<td style='border: 1px solid #ddd; padding: 8px; text-align: center;'>${i} × ${j} = ${product}</td>`
    }
    output += "</tr>"
  }
  output += "</table>"

  // Additional for loop example with array
  const colors = ["red", "blue", "green", "yellow", "purple"]
  output += "<h4>For Loop with Array:</h4><ul>"

  for (let i = 0; i < colors.length; i++) {
    output += `<li>Color ${i + 1}: ${colors[i]}</li>`
  }
  output += "</ul>"

  document.getElementById("loopResults").innerHTML = output
}

/**
 * Loop Example 2: While Loop demonstration
 * Demonstrates while loop with counter and condition
 */
function demonstrateWhileLoop() {
  userStats.loopsExecuted++

  let output = "<h3>While Loop Example - Countdown and Powers of 2:</h3>"

  // While loop countdown
  let countdown = 10
  output += "<h4>Countdown from 10:</h4><p>"

  while (countdown > 0) {
    output += `${countdown}... `
    countdown--
  }
  output += "🚀 Blast off!</p>"

  // While loop for powers of 2
  output += "<h4>Powers of 2 (less than 1000):</h4><ul>"
  let power = 1
  let exponent = 0

  while (power < 1000) {
    output += `<li>2<sup>${exponent}</sup> = ${power}</li>`
    exponent++
    power = Math.pow(2, exponent)
  }
  output += "</ul>"

  // For...of loop example (bonus)
  const fruits = ["apple", "banana", "orange", "grape"]
  output += "<h4>For...of Loop with Fruits:</h4><ul>"

  for (const fruit of fruits) {
    output += `<li>🍎 ${fruit.charAt(0).toUpperCase() + fruit.slice(1)}</li>`
  }
  output += "</ul>"

  document.getElementById("loopResults").innerHTML = output
}

/**
 * Function to clear loop results
 */
function clearLoopResults() {
  document.getElementById("loopResults").innerHTML =
    "<p>Loop results cleared. Click the buttons above to see examples!</p>"
}

// ============================================================================
// PART 4: DOM INTERACTIONS (At least 3 required)
// ============================================================================

/**
 * DOM Interaction 1: Add tasks to a dynamic list
 * Demonstrates createElement, appendChild, and event handling
 */
function addTask() {
  const taskInput = document.getElementById("taskInput")
  const taskList = document.getElementById("taskList")
  const taskText = taskInput.value.trim()

  // Validate input
  if (taskText === "") {
    alert("Please enter a task!")
    return
  }

  // Create new list item element
  const listItem = document.createElement("li")
  listItem.innerHTML = `
        <span>${taskText}</span>
        <button class="delete-btn" onclick="removeTask(this)">Delete</button>
    `

  // Add click event to toggle completion
  listItem.addEventListener("click", function (e) {
    if (e.target.tagName !== "BUTTON") {
      this.classList.toggle("highlight")
    }
  })

  // Append to list and clear input
  taskList.appendChild(listItem)
  taskInput.value = ""
  userStats.tasksCompleted++

  // Update DOM info
  updateDOMInfo()
}

/**
 * Function to remove tasks (called by delete buttons)
 */
function removeTask(button) {
  const listItem = button.parentElement
  listItem.remove()
  userStats.tasksCompleted = Math.max(0, userStats.tasksCompleted - 1)
  updateDOMInfo()
}

/**
 * DOM Interaction 2: Change theme/styling dynamically
 * Demonstrates className manipulation and style changes
 */
function changeTheme() {
  const body = document.body

  // Toggle dark theme class
  body.classList.toggle("dark-theme")

  // Get current theme
  const isDark = body.classList.contains("dark-theme")

  // Update button text and show notification
  const themeStatus = isDark ? "Dark" : "Light"

  // Create temporary notification
  const notification = document.createElement("div")
  notification.textContent = `Switched to ${themeStatus} theme!`
  notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${isDark ? "#2c3e50" : "#3498db"};
        color: white;
        padding: 10px 20px;
        border-radius: 5px;
        z-index: 1000;
        transition: all 0.3s ease;
    `

  document.body.appendChild(notification)

  // Remove notification after 2 seconds
  setTimeout(() => {
    notification.remove()
  }, 2000)
}

/**
 * DOM Interaction 3: Count and display element information
 * Demonstrates querySelectorAll, innerHTML manipulation, and element analysis
 */
function showElementCount() {
  // Count different types of elements
  const buttons = document.querySelectorAll("button").length
  const inputs = document.querySelectorAll("input").length
  const sections = document.querySelectorAll(".demo-section").length
  const tasks = document.querySelectorAll("#taskList li").length

  // Get page dimensions
  const pageHeight = document.documentElement.scrollHeight
  const viewportHeight = window.innerHeight

  // Display comprehensive DOM information
  document.getElementById("domInfo").innerHTML = `
        <h3>DOM Analysis Results:</h3>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 15px;">
            <div>
                <strong>Element Counts:</strong>
                <ul>
                    <li>Buttons: ${buttons}</li>
                    <li>Input fields: ${inputs}</li>
                    <li>Demo sections: ${sections}</li>
                    <li>Tasks in list: ${tasks}</li>
                </ul>
            </div>
            <div>
                <strong>Page Dimensions:</strong>
                <ul>
                    <li>Total height: ${pageHeight}px</li>
                    <li>Viewport height: ${viewportHeight}px</li>
                    <li>Theme: ${document.body.classList.contains("dark-theme") ? "Dark" : "Light"}</li>
                </ul>
            </div>
            <div>
                <strong>User Statistics:</strong>
                <ul>
                    <li>Tasks completed: ${userStats.tasksCompleted}</li>
                    <li>Functions run: ${userStats.functionsRun}</li>
                    <li>Loops executed: ${userStats.loopsExecuted}</li>
                </ul>
            </div>
        </div>
    `
}

/**
 * Helper function to update DOM information
 */
function updateDOMInfo() {
  const domInfoElement = document.getElementById("domInfo")
  if (domInfoElement.innerHTML.includes("DOM Analysis Results")) {
    showElementCount() // Refresh the display if it's currently showing
  }
}

// ============================================================================
// INITIALIZATION AND EVENT LISTENERS
// ============================================================================

// Initialize the application when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  console.log("JavaScript Fundamentals Demo loaded successfully!")
  console.log("Current user:", userName)
  console.log("Learning status:", isLearning)

  // Add Enter key support for inputs
  document.getElementById("ageInput").addEventListener("keypress", (e) => {
    if (e.key === "Enter") checkAge()
  })

  document.getElementById("numberInput").addEventListener("keypress", (e) => {
    if (e.key === "Enter") demonstrateFunctions()
  })

  document.getElementById("taskInput").addEventListener("keypress", (e) => {
    if (e.key === "Enter") addTask()
  })

  // Display welcome message
  console.log(`Welcome to the JavaScript Fundamentals Demo! Today is ${new Date().toLocaleDateString()}`)
})

// ============================================================================
// ADDITIONAL UTILITY FUNCTIONS
// ============================================================================

/**
 * Utility function to format numbers with commas
 */
function formatNumber(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")
}

/**
 * Utility function to get random color
 */
function getRandomColor() {
  const colors = ["#3498db", "#e74c3c", "#2ecc71", "#f39c12", "#9b59b6", "#1abc9c"]
  return colors[Math.floor(Math.random() * colors.length)]
}

// Export functions for potential module use (if needed)
// This demonstrates modern JavaScript module concepts
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    calculateFactorial,
    generateFibonacci,
    isPrime,
    formatNumber,
    getRandomColor,
  }
}
