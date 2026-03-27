// Update the Clock
function updateClock() {
    const clockElement = document.getElementById('clock');
    const now = new Date();
    const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const dateString = now.toLocaleDateString([], { month: 'short', day: 'numeric' });
    clockElement.innerText = `${timeString} \n ${dateString}`;
}

setInterval(updateClock, 1000);
updateClock();

// Taskbar Animations
const icons = document.querySelectorAll('.icon-wrapper');

icons.forEach(icon => {
    icon.addEventListener('click', () => {
        // Simple scale effect on click
        icon.style.transform = 'scale(0.85)';
        setTimeout(() => {
            icon.style.transform = 'translateY(-2px) scale(1)';
        }, 150);
    });
});

// Desktop Shortcut reveal animation
window.onload = () => {
    const shortcuts = document.querySelectorAll('.shortcut');
    shortcuts.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(10px)';
        el.style.transition = 'all 0.5s ease forwards';
        
        setTimeout(() => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, 100 * index);
    });
};