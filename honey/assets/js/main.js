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
  masonry  menu start
-----------------------------------*/

// $('.bdf-step-masonry').masonry();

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

  $('.bdf-experience-video').magnificPopup({
    type: 'iframe'
  });

/*---------------------------------
  magnificPopup area  end
-----------------------------------*/


/*---------------------------------
  owl-carousel area  start
-----------------------------------*/

$('.bdf-slider-area-product').owlCarousel({
  loop:true,
  margin:24,
  autoplay:true,
  autoplayTimeout:2000,
  nav:false,
  responsiveClass:true,
  responsive:{
      0:{
        dots:true,
          items:1
      },
      576:{
        dots:true,
          items:1
      },
      991:{
        dots:true,
          items:2
      },
      1199:{
        dots:true,
          items:3
      }
  }

})


$('.main-bdf-buzz-area').owlCarousel({
  loop:true,
  margin:24,
  nav:false,
  autoplayTimeout:2000,
  autoplay:true,
  responsiveClass:true,
  responsive:{
      0:{
        dots:true,
          items:1
      },
      576:{
        dots:true,
          items:1
      },
      800:{
        dots:true,
          items:2
      },
      1199:{
        dots:true,
          items:4
      }
  }

})

/*---------------------------------
  owl-carousel area  end
-----------------------------------*/




});


})(jQuery);
