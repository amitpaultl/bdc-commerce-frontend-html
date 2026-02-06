(function ($) {
    "use strict";

    
  /*-------------------------------------------
  preloader Start
  --------------------------------------------- */

    $(window).on('load',function () {
      $('#bdfLoader').fadeOut();
      $('#bdfPreloaderBg')
          .delay(350)
          .fadeOut('slow');
      $('body')
          .delay(350)
    });

  /*------------------
  Preloader End
  ---------------------*/


$(document).ready(function () {

      // Wow Animation
      new WOW().init();


/*---------------------------------
  owl-carousel area  start
-----------------------------------*/


new Swiper(".bdf-readers-main-slider", {
  centeredSlides: true,
  loop: true,
  spaceBetween: 30,
  pagination: {
    el: ".swiper-pagination",
  },
  breakpoints: {
    991: {
      slidesPerView: 1,
      navigation: false,
      
    },
    1024: {
      slidesPerView: 1.4,
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
    },
  },

});




/*---------------------------------
  owl-carousel area  end
-----------------------------------*/




});


})(jQuery);
