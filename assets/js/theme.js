$(function() {
            
            if ($(".swipeshow").length) $(".swipeshow").slick({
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
            // Loading画面はwindow loadで消すが、リロード時にloadが
            // 完了しない/取りこぼすと残り続けるため、保険を入れる
            setTimeout(function() {
                $('section#loading').fadeOut(400);
            }, 3000);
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
