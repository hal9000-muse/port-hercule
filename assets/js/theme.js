$(function() {
            
            $(".swipeshow").slick({
                autoplay: true,
                autoplaySpeed: 3500,
                speed: 750,
                fade: true,
                cssEase: 'linear',
                accessibility: true,
                dots: true,
                arrows: false,
            });
            
            
            
            
            /* mobile only */
            $('.hamburger').click(function(){
                $('.hamburger').toggleClass('active');
                $("html,body").animate({scrollTop:$('nav#menu').offset().top});
        	    $('nav#menu ul#itemlist').toggleClass('active');
                $('section#posts').toggleClass('hide');
            });
            $('section#itemlistbackground.active').click(function(){
                console.log('section#itemlistbackground.active is clicked.')
            });
            
            var offset;
            var window_width;
            var window_height;
            
            $(window).on('resize', function() {
                console.log('Event(resize) fired.')
                window_width  = $(window).width();
                window_height = $(window).height();
                console.log('WindowWidth:%d[px]',window_width);
                console.log('WindowHeight:%d[px]',window_height);
            });

            // follow‐up control
            $(window).on('load', function() {
                console.log('Event(load) fired.')
                window_width  = $(window).width();
                window_height = $(window).height();
                console.log('WindowWidth:%d[px]',window_width);
                console.log('WindowHeight:%d[px]',window_height);

                
                offset = $('div#navigation-wrapper').offset().top;
                
                objectFitImages('header#header .swipeshow div img'); // For IE/Edge

                
                $('section#loading').delay(100).fadeOut(400);
                
            });

            $(window).on('scroll touchmove', function() {
                var scroll = $(window).scrollTop();

                /* Navigationの固定 */
                if( offset < scroll ) {
                    $('div#navigation-wrapper').addClass('fix');
                } else {
                    $('div#navigation-wrapper').removeClass('fix');
                }

                
        	});
        });
$("body").append('<div class="pswp" tabindex="-1" role="dialog" aria-hidden="true"><div class="pswp__bg"></div><div class="pswp__scroll-wrap"><div class="pswp__container"><div class="pswp__item"></div><div class="pswp__item"></div><div class="pswp__item"></div></div><div class="pswp__ui pswp__ui--hidden"><div class="pswp__top-bar"><div class="pswp__counter"></div><button class="pswp__button pswp__button--close" title="Close (Esc)"></button><button class="pswp__button pswp__button--share" title="Share"></button><button class="pswp__button pswp__button--fs" title="Toggle fullscreen"></button><button class="pswp__button pswp__button--zoom" title="Zoom in/out"></button><div class="pswp__preloader"><div class="pswp__preloader__icn"><div class="pswp__preloader__cut"><div class="pswp__preloader__donut"></div></div></div></div></div><div class="pswp__share-modal pswp__share-modal--hidden pswp__single-tap"><div class="pswp__share-tooltip"></div></div><button class="pswp__button pswp__button--arrow--left" title="Previous (arrow left)"></button><button class="pswp__button pswp__button--arrow--right" title="Next (arrow right)"></button><div class="pswp__caption"><div class="pswp__caption__center"></div></div></div></div></div>');
