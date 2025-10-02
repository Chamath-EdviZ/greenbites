document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
    const slogans = [
        "Nourish to <span class='highlight'>Flourish</span>",
        "Eat Well, <span class='highlight'>Live Well</span>",
        "Your Health is an <span class='highlight'>Investment</span>",
        "Sweat, Smile, <span class='highlight'>Repeat</span>"
    ];
    let currentSloganIndex = 0;
    const heroSloganElement = document.getElementById('hero-slogan');
    
    if (heroSloganElement) {
        setInterval(() => {
            currentSloganIndex = (currentSloganIndex + 1) % slogans.length;
            heroSloganElement.innerHTML = slogans[currentSloganIndex];
        }, 4000); 
    }
    const tips = [
        "Stay hydrated! Aim for 8 glasses of water today.",
        "Incorporate 30 minutes of walking into your daily routine.",
        "Add a source of lean protein to every meal to stay full longer.",
        "Practice mindful eating: chew slowly and savor every bite.",
        "Take short breaks to stretch if you sit for long periods.",
        "Ensure you get 7-8 hours of quality sleep for recovery and health.",
        "Fill half your plate with colorful vegetables at lunch and dinner."
    ];
    const dayOfYear = Math.floor((new Date() - new Date(new Date().getFullYear(), 0, 0)) / (1000 * 60 * 60 * 24));
    const tipIndex = dayOfYear % tips.length;
    const dailyTipElement = document.getElementById('daily-tip-text');
    
    if (dailyTipElement) {
        dailyTipElement.textContent = `💡 Tip of the Day: ${tips[tipIndex]}`;
    }
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = document.getElementById('emailInput');
            if (emailInput.value && /\S+@\S+\.\S+/.test(emailInput.value)) {
                localStorage.setItem('newsletter_email', emailInput.value);
                alert('Thank you for subscribing!');
                emailInput.value = '';
            } else {
                alert('Please enter a valid email address.');
            }
        });
    }
});