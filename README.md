# Greek Letter to Number Converter

A modern web application that converts Greek letters to their ancient numerical values using the Greek numeral system (isopsephy/gematria) with advanced scale-based combining logic.

## Features

- **Real-time conversion** as you type Greek letters
- **Clickable letter grid** for easy input without Greek keyboard
- **Traditional gematria sum** display
- **Scale-based number combining** with 3-digit padding
- **Modern, responsive UI** with beautiful design
- **Support for all Greek letters** with proper numerical values

## How It Works

The app converts Greek letters to numbers according to the ancient Greek numeral system:

| Letter | Value | Letter | Value | Letter | Value |
|--------|-------|--------|-------|--------|-------|
| Α      | 1     | Κ      | 20    | Ρ      | 100   |
| Β      | 2     | Λ      | 30    | Σ      | 200   |
| Γ      | 3     | Μ      | 40    | Τ      | 300   |
| Δ      | 4     | Ν      | 50    | Υ      | 400   |
| Ε      | 5     | Ξ      | 60    | Φ      | 500   |
| Ϛ      | 6     | Ο      | 70    | Χ      | 600   |
| Ζ      | 7     | Π      | 80    | Ψ      | 700   |
| Η      | 8     | Ϟ      | 90    | Ω      | 800   |
| Θ      | 9     |        |       | Ϡ      | 900   |
| Ι      | 10    |        |       |        |       |

### Scale-Based Combining Logic

The app uses an advanced combining algorithm:

1. **First pass**: Combines adjacent pairs where:
   - First number > second number
   - They are on different scales (≥1 order of magnitude difference)

2. **Second pass**: Combines remaining pairs where:
   - First number > second number
   - They are on significantly different scales (≥2 orders of magnitude difference)

3. **3-digit padding**: Each result is padded to 3 digits and concatenated

## Examples

| Greek Word | Letter Values | Traditional Sum | Scale-Based Result |
|------------|---------------|-----------------|-------------------|
| ΦΟΒΙΑ      | 500, 70, 2, 10, 1 | 583 | 572011 |
| ΕΡΓΟ       | 5, 100, 3, 70 | 178 | 5103070 |
| ΟΡΑΝ       | 70, 100, 1, 50 | 221 | 70101050 |
| ΟΝΑΡ       | 70, 50, 1, 100 | 221 | 70051100 |

## Usage

1. Open `index.html` in your web browser
2. Type Greek letters in the input field, or
3. Click on letters from the reference grid
4. See both the traditional sum and scale-based combining result

## Files

- `index.html` - Main HTML structure
- `style.css` - Modern CSS styling with responsive design
- `script.js` - JavaScript logic for conversion and combining

## Browser Support

Works in all modern browsers that support:
- ES6+ JavaScript features
- CSS Grid and Flexbox
- HTML5 input elements

## License

MIT License - feel free to use and modify as needed.
