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
  
  /*---------------------------------
    mousemove menu start
  -----------------------------------*/

  
  /*---------------------------------
    mousemove  menu end
  -----------------------------------*/


  

      // Wow Animation
      new WOW().init();

/*---------------------------------
  masonry  menu start
-----------------------------------*/

$('.bdf-step-masonry').masonry();

/*---------------------------------
  masonry  menu end
-----------------------------------*/


/*---------------------------------
  magnificPopup area  start
-----------------------------------*/

  $('.bdf-magnific-img').magnificPopup({
      delegate: 'a', 
      type: 'image',
      gallery: {
        enabled: true
      },

  });

/*---------------------------------
  magnificPopup area  end
-----------------------------------*/


/*---------------------------------
  owl-carousel area  start
-----------------------------------*/

$('.bdf-about-slider').owlCarousel({
  loop:true,
  margin:24,
  nav:true,
  responsiveClass:true,
  navText: ['<i class="ri-arrow-left-s-line"></i>', '<i class="ri-arrow-right-s-line"></i>'],
  responsive:{
      0:{
          items:1,
          nav:false
      },
      576:{
          items:1,
          nav:true
      },
      991:{
          items:2,
          nav:true,
      },
      1199:{
          items:3,
          nav:true,
      }
  }

})

/*---------------------------------
  owl-carousel area  end
-----------------------------------*/



});


})(jQuery);
