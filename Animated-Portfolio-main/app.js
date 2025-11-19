const video1 = document.getElementById('projectVideo1');
const video2 = document.getElementById('projectVideo2');
const video3 = document.getElementById('projectVideo3');

// Sidebar elements
const sideBar = document.querySelector('.sidebar');
const menu = document.querySelector('.menu-icon');
const closeIcon = document.querySelector('.close-icon');
const hoverSign = document.querySelector('.hover-sign');

console.log('Sidebar element:', sideBar);
console.log('Menu element:', menu);
console.log('Close icon element:', closeIcon);

const videoList = [video1, video2, video3];

// Video hover play/pause
videoList.forEach(function(video){
    if(video) {
        video.addEventListener("mouseover", function(){
            video.play();
            if(hoverSign) hoverSign.classList.add("active");
        });
        
        video.addEventListener("mouseout", function(){
            video.pause();
            if(hoverSign) hoverSign.classList.remove("active");
        });
    }
});

// Sidebar open - FIXED
if(menu) {
    menu.addEventListener("click", function(){
        console.log('Menu clicked!');
        if(sideBar) {
            console.log('Opening sidebar...');
            sideBar.classList.remove("close-sidebar");
            sideBar.classList.add("open-sidebar");
            console.log('Sidebar classes:', sideBar.className);
        } else {
            console.log('Sidebar not found!');
        }
    });
}

// Sidebar close - FIXED
if(closeIcon) {
    closeIcon.addEventListener("click", function(){
        console.log('Close icon clicked!');
        if(sideBar) {
            console.log('Closing sidebar...');
            sideBar.classList.remove("open-sidebar");
            sideBar.classList.add("close-sidebar");
            console.log('Sidebar classes:', sideBar.className);
        }
    });
}

// SCROLL BLUR EFFECT
const blurElements = document.querySelectorAll('.autoBlur');

function handleScrollBlur() {
    const windowHeight = window.innerHeight;
    const centerY = windowHeight / 2;
    
    blurElements.forEach(el => {
        const rect = el.getBoundingClientRect();
        const elementTop = rect.top;
        const elementBottom = rect.bottom;
        const elementCenter = (elementTop + elementBottom) / 2;
        
        const distanceFromCenter = Math.abs(elementCenter - centerY);
        
        if(distanceFromCenter < 300) {
            el.classList.remove('blur');
        } else {
            el.classList.add('blur');
        }
    });
}

// FADEIN LEFT ANIMATION
const fadeinElements = document.querySelectorAll('.fadein-left');

function handleFadeinLeft() {
    const windowHeight = window.innerHeight;
    
    fadeinElements.forEach(el => {
        const rect = el.getBoundingClientRect();
        const elementTop = rect.top;
        const elementBottom = rect.bottom;
        const elementCenter = (elementTop + elementBottom) / 2;
        
        const progress = 1 - Math.abs(elementCenter - windowHeight / 2) / (windowHeight / 2);
        
        if(progress > 0 && progress < 1) {
            const opacity = Math.max(0, Math.min(1, progress * 2));
            const translateX = -500 + (500 * Math.min(1, progress * 1.5));
            const scale = 0.2 + (0.8 * Math.min(1, progress * 1.5));
            const blur = 10 - (10 * Math.min(1, progress * 1.5));
            
            el.style.opacity = opacity;
            el.style.transform = `translateX(${translateX}px) scale(${scale})`;
            el.style.filter = `blur(${blur}px)`;
        } else if(progress >= 1) {
            el.style.opacity = 1;
            el.style.transform = 'translateX(0) scale(1)';
            el.style.filter = 'blur(0)';
        }
    });
}

window.addEventListener('scroll', function() {
    handleScrollBlur();
    handleFadeinLeft();
});

handleScrollBlur();
handleFadeinLeft();