
// Hero Animations (On Load)
gsap.from(".logo", { duration: 1, y: -50, opacity: 0, ease: "power3.out" });
gsap.from(".navbar nav a", { duration: 1, y: -50, opacity: 0, stagger: 0.1, ease: "power3.out", delay: 0.2 });

gsap.from(".hero-content > *", { 
    duration: 1, 
    y: 50, 
    opacity: 0, 
    stagger: 0.2, 
    ease: "power3.out", 
    delay: 0.5 
});

// Scroll Animations for Cards
gsap.utils.toArray('.card').forEach(card => {
    gsap.from(card, {
        scrollTrigger: {
            trigger: card,
            start: "top 85%", // Start animation when top of card hits 85% of viewport height
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out"
    });
});