// Array of gradient backgrounds
const gradients = [
    'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
    'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
    'linear-gradient(135deg, #30cfd0 0%, #330867 100%)',
    'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
    'linear-gradient(135deg, #ff9a56 0%, #ff6a88 100%)'
];

let currentGradientIndex = 0;

// Get the button element
const changeColorBtn = document.getElementById('changeColorBtn');

// Add click event listener
changeColorBtn.addEventListener('click', () => {
    // Move to next gradient
    currentGradientIndex = (currentGradientIndex + 1) % gradients.length;

    // Apply new gradient
    document.body.style.background = gradients[currentGradientIndex];

    // Add a little animation feedback
    changeColorBtn.style.transform = 'scale(0.95)';
    setTimeout(() => {
        changeColorBtn.style.transform = 'scale(1)';
    }, 100);
});

// Add a welcome message to console
console.log('Welcome to the Hello World App! 👋');
