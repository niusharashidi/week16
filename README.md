# Autocomplete City Suggestion

This project is a simple React application built with Vite that provides city name suggestions based on the user's input. The input field dynamically updates the suggestions as the user types and highlights whether the input is valid or invalid using different border colors.

## Features

- Autocomplete city suggestions based on user input
- Displays a list of suggestions as you type
- Changes input border color to green for valid city names and red for invalid ones
- Clean and responsive UI with basic styling

## Installation

To run this project locally, follow these steps:

### 1. Clone the repository

```bash
git clone https://gitlab.com/bootcamp3962433/autocomplete-city-suggestion.git
```

### 2. Navigate to the project directory

```bash
cd autocomplete-city-suggestion
```

### 3. Install dependencies

Make sure you have Node.js installed, then run the following command:

```bash
npm install
```

### 4. Run the development server

```bash
npm run dev
```

The app should now be running at http://localhost:xxxx.

## Usage

1. Start typing the name of a city in the input field.
2. The closest match is shown inline as grey text after your caret (matching is **case-sensitive**: `N` suggests *Naperville*, `n` suggests nothing). Names that merely contain your input are also found, e.g. `Franci` finds *San Francisco* (listed in the dropdown after the names that start with it).
3. Press `Tab`, `Enter` or `→` to accept the inline suggestion.
4. Use `↑` / `↓` to browse all matching cities in the dropdown, click one to autofill, `Esc` to close it.
5. The border turns green for a valid city and red when no city matches.

## License

This project is open-source and available under the [MIT License](./LICENSE).