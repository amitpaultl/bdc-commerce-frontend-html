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
  Refreshment  menu start
-----------------------------------*/

$('.bdf-sip-slider-main').owlCarousel({
  margin:24,
  responsiveClass:true,
  nav:false,
  autoplay:true,
  loop:true,
  responsive:{
      0:{
          items:1,
          dots:true,
      },
      425:{
          items:2,
          dots:true,
      },
      768:{
          items:3,
          dots:false,
      },
      1000:{
          items:4,
          dots:false,
          
      }
  }
})

/*---------------------------------
  Refreshment  menu end
-----------------------------------*/


/*---------------------------------
  Refreshment  menu start
-----------------------------------*/

$('.bdf-testimonials-slider').owlCarousel({
  loop:true,
  margin:24,
  responsiveClass:true,
  nav:false,
  autoplay:true,
  items:1,
  
})

/*---------------------------------
  Refreshment  menu end
-----------------------------------*/


/*---------------------------------
  magnificPopup area  start
-----------------------------------*/

  $('.bdf-gallery-img').magnificPopup({
      delegate: 'a', 
      type: 'image',
      gallery: {
        enabled: true
      },

  });

/*---------------------------------
  magnificPopup area  end
-----------------------------------*/

});


})(jQuery);
