function init() {
    gsap.registerPlugin(ScrollTrigger);

    // Using Locomotive Scroll from Locomotive https://github.com/locomotivemtl/locomotive-scroll

    const locoScroll = new LocomotiveScroll({
        el: document.querySelector(".main"),
        smooth: true
    });
    // each time Locomotive Scroll updates, tell ScrollTrigger to update too (sync positioning)
    locoScroll.on("scroll", ScrollTrigger.update);

    // tell ScrollTrigger to use these proxy methods for the ".main" element since Locomotive Scroll is hijacking things
    ScrollTrigger.scrollerProxy(".main", {
        scrollTop(value) {
            return arguments.length ? locoScroll.scrollTo(value, 0, 0) : locoScroll.scroll.instance.scroll.y;
        }, // we don't have to define a scrollLeft because we're only scrolling vertically.
        getBoundingClientRect() {
            return { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight };
        },
        // LocomotiveScroll handles things completely differently on mobile devices - it doesn't even transform the container at all! So to get the correct behavior and avoid jitters, we should pin things with position: fixed on mobile. We sense it by checking to see if there's a transform applied to the container (the LocomotiveScroll-controlled element).
        pinType: document.querySelector(".main").style.transform ? "transform" : "fixed"
    });



    // each time the window updates, we should refresh ScrollTrigger and then update LocomotiveScroll. 
    ScrollTrigger.addEventListener("refresh", () => locoScroll.update());

    // after everything is set up, refresh() ScrollTrigger and update LocomotiveScroll because padding may have been added for pinning, etc.
    ScrollTrigger.refresh();

}

init()

var main = document.querySelector(".main")

// function page2Animation() {
//     gsap.from(".elem h1",{
//         y:120, 
//         stagger: 0.2,
//         ScrollTrigger:{
//             trigger:".page2",
//             scroller: ".main",
//             start : "top 47%",
//             end: "top 46%",
//             markers: true,
//             scrub: 2
//         }
//     })
// }

// page2Animation()


function loader() {
    var swiper = new Swiper(".mySwiper", {
        slidesPerView: 4,
        spaceBetween: 30,
        freeMode: true,
        loop: true,
        pagination: {
            el: ".swiper-pagination",
            clickable: true,
        },
    });
    
    var tl = gsap.timeline()
    
    tl.from(".loader h3", {
        opacity:0,
        x:40,
        duration:1, 
        stagger: 0.1
    })
    tl.to(".loader h3", {
        opacity:0,
        x:-40,
        duration:1, 
        stagger: -0.1
    })
    
    tl.to(".loader",{
        opacity:0
    })
    
    tl.to(".loader",{
        display: "none"
    })
    
    tl.from(".page1-content h1 span",{
        y:100,
        opacity:0,
        stagger:0.2, 
        duration:0.5
    })
}

loader()


// Page4 Animation
function initPage4() {
    const page4 = document.querySelector(".page4");
    const titles = document.querySelectorAll(".page4-title span");
    const paragraphs = document.querySelectorAll(".page4-para");
    const statNumbers = document.querySelectorAll(".stat-number");
    const statLabels = document.querySelectorAll(".stat-label");
    
    if (!page4 || titles.length === 0) {
        setTimeout(initPage4, 300);
        return;
    }
    
    // Set initial states with GSAP immediately
    gsap.set(titles, { opacity: 0, y: 150 });
    gsap.set(paragraphs, { opacity: 0, y: 50 });
    // Set initial horizontal positions for paragraphs
    paragraphs.forEach((para, i) => {
        gsap.set(para, { x: i % 2 === 0 ? -150 : 150 });
    });
    gsap.set(statNumbers, { opacity: 0, scale: 0.3 });
    gsap.set(statLabels, { opacity: 0, y: 30 });
    
    // Create animation timeline with ScrollTrigger
    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: page4,
            scroller: ".main",
            start: "top 80%",
            toggleActions: "play none none none"
        }
    });
    
    // Animate titles
    titles.forEach((title, i) => {
        tl.to(title, {
            opacity: 1,
            y: 0,
            duration: 1.2,
            ease: "power4.out"
        }, i * 0.15);
    });
    
    // Animate paragraphs
    paragraphs.forEach((para, i) => {
        tl.to(para, {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out"
        }, 0.8 + i * 0.2);
    });
    
    // Horizontal scroll effect for paragraphs - smooth horizontal movement
    paragraphs.forEach((para, i) => {
        // Animate horizontally based on scroll (after initial fade-in)
        gsap.to(para, {
            x: i % 2 === 0 ? 150 : -150, // Alternate direction for visual interest
            scrollTrigger: {
                trigger: page4,
                scroller: ".main",
                start: "top 60%",
                end: "bottom 40%",
                scrub: 1.5, // Smooth scrubbing tied to scroll
                ease: "none"
            }
        });
    });
    
    // Animate stat numbers
    statNumbers.forEach((stat, i) => {
        tl.to(stat, {
            opacity: 1,
            scale: 1,
            duration: 1,
            ease: "back.out(2)"
        }, 1.4 + i * 0.15);
    });
    
    // Animate stat labels
    statLabels.forEach((label, i) => {
        tl.to(label, {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out"
        }, 1.8 + i * 0.1);
    });
    
    ScrollTrigger.refresh();
}

// Initialize after page loads
window.addEventListener('load', () => {
    setTimeout(initPage4, 1000);
});