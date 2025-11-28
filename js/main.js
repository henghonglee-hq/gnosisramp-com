// Tab switching
const tabs = document.querySelectorAll('.tab');
const commands = [
    'npm install @gnosisramp/sdk',
    'curl -X POST https://api.gnosisramp.com/intent'
];

tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        document.querySelector('.command').textContent = commands[index];
    });
});

// Copy command
const copyBtn = document.querySelector('.copy-btn');
const command = document.querySelector('.command');
copyBtn.addEventListener('click', () => {
    const text = command.textContent.trim();
    navigator.clipboard.writeText(text).then(() => {
        copyBtn.style.color = 'var(--accent-100)';
        setTimeout(() => {
            copyBtn.style.color = '';
        }, 1000);
    });
});

// Intersection Observer for animations
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target); // Only animate once
        }
    });
}, observerOptions);

document.querySelectorAll('.animate-on-scroll').forEach(el => {
    observer.observe(el);
});
