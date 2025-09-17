// Greek letter to number mapping
const greekLetterValues = {
    'Α': 1, 'α': 1,
    'Β': 2, 'β': 2,
    'Γ': 3, 'γ': 3,
    'Δ': 4, 'δ': 4,
    'Ε': 5, 'ε': 5,
    'Ϛ': 6, 'ϛ': 6, 'ς': 6, // Alternative forms of 6
    'Ζ': 7, 'ζ': 7,
    'Η': 8, 'η': 8,
    'Θ': 9, 'θ': 9,
    'Ι': 10, 'ι': 10,
    'Κ': 20, 'κ': 20,
    'Λ': 30, 'λ': 30,
    'Μ': 40, 'μ': 40,
    'Ν': 50, 'ν': 50,
    'Ξ': 60, 'ξ': 60,
    'Ο': 70, 'ο': 70,
    'Π': 80, 'π': 80,
    'Ϟ': 90, 'ϟ': 90, // Alternative forms of 90
    'Ρ': 100, 'ρ': 100,
    'Σ': 200, 'σ': 200,
    'Τ': 300, 'τ': 300,
    'Υ': 400, 'υ': 400,
    'Φ': 500, 'φ': 500,
    'Χ': 600, 'χ': 600,
    'Ψ': 700, 'ψ': 700,
    'Ω': 800, 'ω': 800,
    'Ϡ': 900, 'ϡ': 900 // Alternative forms of 900
};

// Function to determine the scale of a number
function getScale(number) {
    if (number >= 1 && number <= 9) return 'units';
    if (number >= 10 && number <= 90) return 'tens';
    if (number >= 100 && number <= 900) return 'hundreds';
    return 'unknown';
}

// Function to combine numbers based on scale logic (left to right, adjacent pairs only)
function combineNumbers(numbers) {
    if (numbers.length === 0) return [];
    
    // First, convert each number to 3 digits
    const paddedNumbers = numbers.map(num => num.toString().padStart(3, '0'));
    
    // Process numbers from left to right, combining adjacent pairs where first > second
    let current = [...paddedNumbers];
    let result = [];
    
    // First pass: combine adjacent pairs where first > second and they are on different scales
    let i = 0;
    while (i < current.length) {
        if (i + 1 < current.length && parseInt(current[i]) > parseInt(current[i + 1])) {
            // Check if they are on different scales
            const currentMagnitude = Math.floor(Math.log10(parseInt(current[i]))) + 1;
            const nextMagnitude = Math.floor(Math.log10(parseInt(current[i + 1]))) + 1;
            
            if (Math.abs(currentMagnitude - nextMagnitude) >= 1) {
                // Different scales - can combine this pair
                const sum = parseInt(current[i]) + parseInt(current[i + 1]);
                result.push(sum.toString().padStart(3, '0'));
                i += 2; // Skip both numbers since they've been used
            } else {
                // Same scale - can't combine
                result.push(current[i]);
                i++;
            }
        } else {
            // Can't combine - keep the number as is
            result.push(current[i]);
            i++;
        }
    }
    
    // Second pass: combine remaining numbers in pairs where first > second and different scales
    // But only if the first number is significantly larger (at least 2 orders of magnitude)
    let finalResult = [];
    let j = 0;
    while (j < result.length) {
        if (j + 1 < result.length && parseInt(result[j]) > parseInt(result[j + 1])) {
            // Check if they are on different scales
            const currentMagnitude = Math.floor(Math.log10(parseInt(result[j]))) + 1;
            const nextMagnitude = Math.floor(Math.log10(parseInt(result[j + 1]))) + 1;
            
            if (Math.abs(currentMagnitude - nextMagnitude) >= 2) {
                // Significantly different scales - can combine this pair
                const sum = parseInt(result[j]) + parseInt(result[j + 1]);
                finalResult.push(sum.toString().padStart(3, '0'));
                j += 2; // Skip both numbers since they've been used
            } else {
                // Not significantly different scales - can't combine
                finalResult.push(result[j]);
                j++;
            }
        } else {
            // Can't combine - keep the number as is
            finalResult.push(result[j]);
            j++;
        }
    }
    
    // Concatenate results and remove leading zeros
    const finalString = finalResult.join('').replace(/^0+/, '');
    return [finalString];
}

// Function to pad number to 3 digits
function padToThreeDigits(number) {
    return number.toString().padStart(3, '0');
}

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    const input = document.getElementById('greekInput');
    const breakdown = document.getElementById('breakdown');
    const total = document.getElementById('total');
    const letterGrid = document.getElementById('letterGrid');
    
    // Create the letter grid
    createLetterGrid();
    
    // Add event listener for real-time conversion
    input.addEventListener('input', function() {
        convertGreekToNumbers();
    });
    
    // Initial conversion
    convertGreekToNumbers();
    
    function convertGreekToNumbers() {
        const inputText = input.value.trim();
        
        if (inputText === '') {
            breakdown.innerHTML = '<div class="empty-state">Enter Greek letters to see their numerical values</div>';
            total.textContent = 'Total: 0';
            return;
        }
        
        let totalValue = 0;
        let breakdownHTML = '';
        let numbers = [];
        
        // Process each character
        for (let i = 0; i < inputText.length; i++) {
            const char = inputText[i];
            const value = greekLetterValues[char];
            
            if (value !== undefined) {
                totalValue += value;
                numbers.push(value);
                breakdownHTML += `<span class="letter-item">
                    <span class="letter">${char}</span>
                    <span class="value">= ${value}</span>
                </span>`;
            } else if (char === ' ') {
                // Handle spaces
                breakdownHTML += '<span class="letter-item" style="background: transparent; box-shadow: none;">&nbsp;</span>';
            } else {
                // Handle non-Greek characters
                breakdownHTML += `<span class="letter-item" style="background: #ffebee; color: #c62828;">
                    <span class="letter">${char}</span>
                    <span class="value">= ?</span>
                </span>`;
            }
        }
        
        // Apply the new combining logic
        const combinedNumbers = combineNumbers(numbers);
        const combinedString = combinedNumbers.join('');
        
        breakdown.innerHTML = breakdownHTML;
        total.innerHTML = `
            <div>Total: ${totalValue}</div>
            <div style="margin-top: 10px; font-size: 1.2rem;">
                Combined: ${combinedString}
            </div>
            <div style="margin-top: 5px; font-size: 0.9rem; opacity: 0.8;">
                (${combinedNumbers.join(' + ')})
            </div>
        `;
    }
    
    function createLetterGrid() {
        const letters = [
            { letter: 'Α', value: 1 },
            { letter: 'Β', value: 2 },
            { letter: 'Γ', value: 3 },
            { letter: 'Δ', value: 4 },
            { letter: 'Ε', value: 5 },
            { letter: 'Ϛ', value: 6 },
            { letter: 'Ζ', value: 7 },
            { letter: 'Η', value: 8 },
            { letter: 'Θ', value: 9 },
            { letter: 'Ι', value: 10 },
            { letter: 'Κ', value: 20 },
            { letter: 'Λ', value: 30 },
            { letter: 'Μ', value: 40 },
            { letter: 'Ν', value: 50 },
            { letter: 'Ξ', value: 60 },
            { letter: 'Ο', value: 70 },
            { letter: 'Π', value: 80 },
            { letter: 'Ϟ', value: 90 },
            { letter: 'Ρ', value: 100 },
            { letter: 'Σ', value: 200 },
            { letter: 'Τ', value: 300 },
            { letter: 'Υ', value: 400 },
            { letter: 'Φ', value: 500 },
            { letter: 'Χ', value: 600 },
            { letter: 'Ψ', value: 700 },
            { letter: 'Ω', value: 800 },
            { letter: 'Ϡ', value: 900 }
        ];
        
        letterGrid.innerHTML = letters.map(item => 
            `<div class="letter-item-grid clickable-letter" data-letter="${item.letter}">
                <span class="letter">${item.letter}</span>
                <span class="value">${item.value}</span>
            </div>`
        ).join('');
        
        // Add click event listeners to each letter
        const clickableLetters = document.querySelectorAll('.clickable-letter');
        clickableLetters.forEach(letterElement => {
            letterElement.addEventListener('click', function() {
                const letter = this.getAttribute('data-letter');
                addLetterToInput(letter);
            });
        });
    }
    
    function addLetterToInput(letter) {
        const input = document.getElementById('greekInput');
        const currentValue = input.value;
        const cursorPosition = input.selectionStart;
        
        // Insert the letter at the cursor position
        const newValue = currentValue.slice(0, cursorPosition) + letter + currentValue.slice(cursorPosition);
        input.value = newValue;
        
        // Move cursor to after the inserted letter
        const newCursorPosition = cursorPosition + 1;
        input.setSelectionRange(newCursorPosition, newCursorPosition);
        
        // Focus back to input and trigger conversion
        input.focus();
        convertGreekToNumbers();
    }
});
i