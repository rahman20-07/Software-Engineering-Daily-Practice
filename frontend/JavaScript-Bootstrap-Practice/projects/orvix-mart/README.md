# ORVIX MART

A responsive mini shopping website built using HTML, Bootstrap, Bootstrap Icons, and basic JavaScript.

## Objective

To practice Bootstrap's responsive grid system, cards, and utility classes by building a mini e-commerce interface.

The project also applies basic JavaScript concepts to implement product selection, quantity validation, order confirmation, and dynamic order summaries.

## Features

- Responsive product cards organized into Electronics, Fashion, and Home Products.
- Product prices displayed in Indian Rupees.
- Quantity input through a JavaScript prompt.
- Validation of product quantity.
- Order confirmation and cancellation handling.
- Customer name collection.
- Dynamic order summary with product details and total price.
- Custom product card hover effects.

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Structures the shopping interface. |
| Bootstrap 5 | Provides responsive layouts, cards, buttons, and utility classes. |
| Bootstrap Icons | Displays shopping and interface icons. |
| CSS3 | Customizes colors and product card hover effects. |
| JavaScript | Handles product selection, quantity validation, and order processing. |

## HTML Elements

| Element | Use |
|---|---|
| `<header>` | Displays the store branding. |
| `<main>` | Contains the primary shopping content. |
| `<section>` | Groups products by category. |
| `<div>` | Organizes product cards and layout containers. |
| `<h1>`–`<h4>` | Establishes the heading hierarchy. |
| `<p>` | Displays product prices and descriptions. |
| `<button>` | Triggers the Buy Now action. |
| `<footer>` | Displays the order summary. |
| `<script>` | Loads the JavaScript functionality. |

## Bootstrap Components and Utilities

| Component / Class | Use |
|---|---|
| `container` | Provides a responsive content wrapper. |
| `row` and `col-12` | Organizes products into a responsive grid. |
| `col-md-6` | Displays two columns on medium screens. |
| `col-lg-4` | Displays three columns on large screens. |
| `card` | Structures individual product cards. |
| `btn` and `btn-primary` | Styles the Buy Now buttons. |
| `d-flex` | Creates flexible layouts. |
| `justify-content-center` | Centers content horizontally. |
| `mx-auto` | Centers buttons horizontally. |
| `mt-auto` | Pushes buttons toward the bottom of flex or grid containers. |
| `p-4` and `mb-5` | Applies padding and spacing. |
| `rounded-4` | Applies rounded corners. |
| `shadow-lg` | Adds shadows to product cards. |
| `text-center` | Centers text content. |

## JavaScript Concepts

| Method / Concept | Use |
|---|---|
| `function` | Defines the `buyProduct()` function for processing purchases. |
| `prompt()` | Collects product quantity and customer name. |
| `trim()` | Removes surrounding whitespace from user input. |
| `Number()` | Converts the quantity input into a number. |
| `Number.isInteger()` | Checks whether the quantity is a whole number. |
| `isNaN()` | Checks whether the converted quantity is numeric. |
| `if...else` | Handles validation, confirmation, and cancellation scenarios. |
| `confirm()` | Requests confirmation before placing an order. |
| `toLocaleString()` | Formats prices using the Indian number system. |
| `getElementById()` | Selects the order summary container. |
| `innerHTML` | Updates the order summary dynamically. |
| `textContent` | Inserts the customer name as text. |

## Learning Outcomes

- Practice responsive product layouts using Bootstrap.
- Apply Bootstrap cards and utility classes.
- Understand JavaScript functions and event-driven interactions.
- Validate numeric user input.
- Implement conditional order processing.
- Calculate and format product totals.
- Update page content dynamically using JavaScript.

## Project Status

Completed for the current learning stage.

This is a frontend practice project. Product selection and order confirmation are simulated, with no payment processing, backend integration, or persistent order storage.
