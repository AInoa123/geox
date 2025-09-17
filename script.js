// Matrix-style Greek letter to number mapping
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

// Matrix characters for rain effect
const matrixChars = '01ΑΒΓΔΕΖΗΘΙΚΛΜΝΞΟΠΡΣΤΥΦΧΨΩαβγδεζηθικλμνξοπρστυφχψωϚϛςϞϟϠϡ';
const matrixNumbers = '0123456789';

// Matrix rain effect
class MatrixRain {
    constructor() {
        this.canvas = null;
        this.ctx = null;
        this.drops = [];
        this.init();
    }

    init() {
        this.canvas = document.createElement('canvas');
        this.canvas.style.position = 'fixed';
        this.canvas.style.top = '0';
        this.canvas.style.left = '0';
        this.canvas.style.width = '100%';
        this.canvas.style.height = '100%';
        this.canvas.style.pointerEvents = 'none';
        this.canvas.style.zIndex = '-1';
        this.canvas.style.opacity = '0.05';
        document.body.appendChild(this.canvas);

        this.ctx = this.canvas.getContext('2d');
        this.resize();
        this.createDrops();
        this.animate();

        window.addEventListener('resize', () => this.resize());
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    createDrops() {
        const columns = Math.floor(this.canvas.width / 20);
        this.drops = Array(columns).fill(1);
    }

    animate() {
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        this.ctx.fillStyle = '#00ff41';
        this.ctx.font = '15px Share Tech Mono';

        for (let i = 0; i < this.drops.length; i++) {
            const text = matrixChars[Math.floor(Math.random() * matrixChars.length)];
            this.ctx.fillText(text, i * 20, this.drops[i] * 20);

            if (this.drops[i] * 20 > this.canvas.height && Math.random() > 0.975) {
                this.drops[i] = 0;
            }
            this.drops[i]++;
        }

        requestAnimationFrame(() => this.animate());
    }
}

// Terminal typing effect
class TerminalTyper {
    constructor(element, text, speed = 50) {
        this.element = element;
        this.text = text;
        this.speed = speed;
        this.currentIndex = 0;
    }

    start() {
        this.element.textContent = '';
        this.type();
    }

    type() {
        if (this.currentIndex < this.text.length) {
            this.element.textContent += this.text.charAt(this.currentIndex);
            this.currentIndex++;
            setTimeout(() => this.type(), this.speed);
        }
    }
}

// Glitch effect
function addGlitchEffect(element) {
    element.classList.add('glitch-effect');
    setTimeout(() => {
        element.classList.remove('glitch-effect');
    }, 300);
}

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

// Initialize the Matrix app
document.addEventListener('DOMContentLoaded', function() {
    const input = document.getElementById('greekInput');
    const breakdown = document.getElementById('breakdown');
    const total = document.getElementById('total');
    const letterGrid = document.getElementById('letterGrid');
    const pronounceBtn = document.getElementById('pronounceBtn');
    
    // Check if speech synthesis is supported
    const speechSupported = 'speechSynthesis' in window;
    
    if (!speechSupported) {
        pronounceBtn.style.display = 'none';
    }
    
    // Initialize Matrix rain effect
    const matrixRain = new MatrixRain();
    
    // Add Matrix-style startup sequence
    setTimeout(() => {
        const title = document.querySelector('.matrix-title');
        addGlitchEffect(title);
    }, 1000);
    
    // Create the letter grid with Matrix effects
    createLetterGrid();
    
    // Add Matrix-style event listeners
    input.addEventListener('input', function() {
        addGlitchEffect(this);
        convertGreekToNumbers();
        updatePronounceButton();
    });
    
    input.addEventListener('focus', function() {
        this.style.boxShadow = '0 0 30px rgba(0, 255, 65, 0.7), inset 0 0 30px rgba(0, 255, 65, 0.3)';
    });
    
    input.addEventListener('blur', function() {
        this.style.boxShadow = '0 0 8px rgba(0, 255, 65, 0.2), inset 0 0 8px rgba(0, 255, 65, 0.05)';
    });
    
    // Add keyboard sound effects (visual feedback)
    input.addEventListener('keydown', function(e) {
        if (e.key.length === 1) {
            addGlitchEffect(this);
        }
    });
    
    // Add pronunciation button event listener
    pronounceBtn.addEventListener('click', function() {
        addGlitchEffect(this);
        pronounceWord();
    });
    
    // Initial conversion with Matrix effect
    setTimeout(() => {
        convertGreekToNumbers();
        updatePronounceButton();
    }, 500);
    
    function convertGreekToNumbers() {
        const inputText = input.value.trim();
        
        if (inputText === '') {
            breakdown.innerHTML = '<div class="empty-state">> ENTER GREEK LETTERS TO INITIALIZE NUMERICAL ANALYSIS</div>';
            total.innerHTML = '<div>TOTAL: 0</div><div style="margin-top: 10px; font-size: 1.2rem;">COMBINED: 0</div>';
            return;
        }
        
        let totalValue = 0;
        let breakdownHTML = '';
        let numbers = [];
        
        // Process each character with Matrix styling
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
                breakdownHTML += '<span class="letter-item" style="background: transparent; box-shadow: none; border: none;">&nbsp;</span>';
            } else {
                // Handle non-Greek characters with Matrix error styling
                breakdownHTML += `<span class="letter-item" style="background: rgba(255, 0, 0, 0.1); color: #ff0000; border-color: #ff0000;">
                    <span class="letter">${char}</span>
                    <span class="value">= ERROR</span>
                </span>`;
            }
        }
        
        // Apply the new combining logic
        const combinedNumbers = combineNumbers(numbers);
        const combinedString = combinedNumbers.join('');
        
        // Add Matrix-style effects to results
        breakdown.innerHTML = breakdownHTML;
        
        // Add glitch effect to total when updating
        addGlitchEffect(total);
        
        total.innerHTML = `
            <div>TOTAL: ${totalValue}</div>
            <div style="margin-top: 10px; font-size: 1.2rem;">
                COMBINED: ${combinedString}
            </div>
            <div style="margin-top: 5px; font-size: 0.9rem; opacity: 0.8;">
                (${combinedNumbers.join(' + ')})
            </div>
        `;
        
        // Add Matrix-style scanning effect to letter items
        const letterItems = document.querySelectorAll('.letter-item');
        letterItems.forEach((item, index) => {
            setTimeout(() => {
                item.style.animation = 'scan 0.5s ease-in-out';
                setTimeout(() => {
                    item.style.animation = '';
                }, 500);
            }, index * 100);
        });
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
        
        // Create letter grid with Matrix-style staggered loading
        letterGrid.innerHTML = letters.map((item, index) => 
            `<div class="letter-item-grid clickable-letter" data-letter="${item.letter}" style="animation-delay: ${index * 50}ms;">
                <span class="letter">${item.letter}</span>
                <span class="value">${item.value}</span>
            </div>`
        ).join('');
        
        // Add Matrix-style click event listeners with effects
        const clickableLetters = document.querySelectorAll('.clickable-letter');
        clickableLetters.forEach((letterElement, index) => {
            // Staggered appearance animation
            setTimeout(() => {
                letterElement.style.opacity = '1';
                letterElement.style.transform = 'translateY(0)';
            }, index * 50);
            
            letterElement.addEventListener('click', function() {
                const letter = this.getAttribute('data-letter');
                
                // Add Matrix click effects
                addGlitchEffect(this);
                this.style.background = 'rgba(0, 255, 65, 0.3)';
                this.style.boxShadow = '0 0 20px rgba(0, 255, 65, 0.5)';
                
                setTimeout(() => {
                    this.style.background = '';
                    this.style.boxShadow = '';
                }, 300);
                
                addLetterToInput(letter);
            });
            
            // Add hover effects
            letterElement.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-3px) scale(1.05)';
                this.style.boxShadow = '0 5px 20px rgba(0, 255, 65, 0.4)';
            });
            
            letterElement.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1)';
                this.style.boxShadow = '';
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
        
        // Add Matrix-style input effect
        addGlitchEffect(input);
        
        // Focus back to input and trigger conversion
        input.focus();
        convertGreekToNumbers();
        updatePronounceButton();
    }
    
    function updatePronounceButton() {
        const inputText = input.value.trim();
        pronounceBtn.disabled = !inputText || !speechSupported;
    }
    
    function pronounceWord() {
        const inputText = input.value.trim();
        
        if (!inputText || !speechSupported) {
            return;
        }
        
        // Stop any current speech
        speechSynthesis.cancel();
        
        // Create speech utterance
        const utterance = new SpeechSynthesisUtterance(inputText);
        
        // Try to find a Greek voice, otherwise use default
        const voices = speechSynthesis.getVoices();
        const greekVoice = voices.find(voice => 
            voice.lang.startsWith('el') || 
            voice.name.toLowerCase().includes('greek') ||
            voice.name.toLowerCase().includes('hellenic')
        );
        
        if (greekVoice) {
            utterance.voice = greekVoice;
            utterance.lang = 'el-GR';
        } else {
            // Fallback to English pronunciation
            utterance.lang = 'en-US';
        }
        
        // Configure speech settings
        utterance.rate = 0.8;
        utterance.pitch = 1.0;
        utterance.volume = 1.0;
        
        // Update button state during speech with Matrix styling
        pronounceBtn.disabled = true;
        pronounceBtn.textContent = '🔊';
        pronounceBtn.style.background = 'rgba(0, 255, 65, 0.2)';
        
        utterance.onend = function() {
            pronounceBtn.disabled = false;
            pronounceBtn.textContent = '🔊';
            pronounceBtn.style.background = '';
        };
        
        utterance.onerror = function() {
            pronounceBtn.disabled = false;
            pronounceBtn.textContent = '🔊';
            pronounceBtn.style.background = '';
            console.log('Speech synthesis error');
        };
        
        // Speak the word
        speechSynthesis.speak(utterance);
    }
    
    // Add Matrix-style keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        // Ctrl+Alt+M for Matrix mode toggle (visual effect)
        if (e.ctrlKey && e.altKey && e.key === 'm') {
            e.preventDefault();
            const body = document.body;
            body.classList.toggle('matrix-mode');
            
            // Add glitch effect to all elements
            const allElements = document.querySelectorAll('*');
            allElements.forEach((el, index) => {
                setTimeout(() => {
                    addGlitchEffect(el);
                }, index * 10);
            });
        }
        
        // Escape key to clear input with Matrix effect
        if (e.key === 'Escape') {
            const input = document.getElementById('greekInput');
            input.value = '';
            addGlitchEffect(input);
            convertGreekToNumbers();
            updatePronounceButton();
        }
    });
    
    // Add Matrix-style loading animation for letter grid
    const letterItems = document.querySelectorAll('.letter-item-grid');
    letterItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = 'all 0.3s ease';
    });
});