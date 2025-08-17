var tl = gsap.timeline()

tl.from(".logo, ul li", {

    y: -30,
    opacity: 0,
    duration: 1,
    delay: 0.2,
    stagger: 0.2
})

tl.from(".hero-section-left h1", {

    x: -100,
    opacity: 0,
    duration: 0.3,
    delay: 0.1,


})

tl.from(".hero-section-left p", {

    x: -100,
    opacity: 0,
    duration: 0.3,
    delay: 0.1,


})

tl.from(".hero-section-left button", {


    opacity: 0,
    delay: 0.1,


})


tl.from(".hero-section-right img", {


    opacity: 0,
    delay: 0.1,


}, "-=0.5")


tl.from(".company img", {

    y: -30,
    opacity: 0,
    duration: 1,
    delay: 0.2,
    stagger: 0.2


})

var tl2 = gsap.timeline({

    scrollTrigger: {

        trigger: ".Services",
        start: "top 80%", //hen .box enters viewport
        end: "top 20%", //en .box leaves viewport   
        scrub: true,       // smooth scrubbing

    }
})



tl2.from(".Services .Servicestext", {

    y: 50,
    opacity: 0,
    duration: 1,
    delay: 1,

})


tl2.from(".Services .card1", {

    x: -300,
    opacity: 0,
    duration: 1,
    delay: 1,
    easy: "power1.inOut"

}, "atonces")

tl2.from(".Services .card2", {

    x: 300,
    opacity: 0,
    duration: 1,
    delay: 1,
    easy: "power1.inOut"

}, "atonces")


tl2.from(".Services .card3", {

    x: -300,
    opacity: 0,
    duration: 2,
    delay: 1,
    easy: "power1.inOut"

}, "atonces1")

tl2.from(".Services .card4", {

    x: 300,
    opacity: 0,
    duration: 2,
    delay: 1,
    easy: "power1.inOut"

}, "atonces1")

