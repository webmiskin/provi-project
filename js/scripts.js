
var swiper = new Swiper(".mySwiper", {
  slidesPerView: 3,
  spaceBetween: 30,
  loop: true,
  autoplay: {
        delay: 2000,                
        disableOnInteraction: false, 
      },

    speed: 800,                   
   navigation: {
      nextEl: '.review_section .swiper-button-next',
     prevEl: '.review_section .swiper-button-prev',
    },


    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },

    // Responsive breakpoints
    
  breakpoints: {
    300: {
      slidesPerView: 1,
      spaceBetween: 20,
    },
    768: {
      slidesPerView: 2,
      spaceBetween: 30,
    },
    1024: {
      slidesPerView: 3,
      spaceBetween: 40,
    },
  },



});




