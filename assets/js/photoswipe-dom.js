$("body").append('<div class="pswp" tabindex="-1" role="dialog" aria-hidden="true"><div class="pswp__bg"></div><div class="pswp__scroll-wrap"><div class="pswp__container"><div class="pswp__item"></div><div class="pswp__item"></div><div class="pswp__item"></div></div><div class="pswp__ui pswp__ui--hidden"><div class="pswp__top-bar"><div class="pswp__counter"></div><button class="pswp__button pswp__button--close" title="Close (Esc)"></button><button class="pswp__button pswp__button--share" title="Share"></button><button class="pswp__button pswp__button--fs" title="Toggle fullscreen"></button><button class="pswp__button pswp__button--zoom" title="Zoom in/out"></button><div class="pswp__preloader"><div class="pswp__preloader__icn"><div class="pswp__preloader__cut"><div class="pswp__preloader__donut"></div></div></div></div></div><div class="pswp__share-modal pswp__share-modal--hidden pswp__single-tap"><div class="pswp__share-tooltip"></div></div><button class="pswp__button pswp__button--arrow--left" title="Previous (arrow left)"></button><button class="pswp__button pswp__button--arrow--right" title="Next (arrow right)"></button><div class="pswp__caption"><div class="pswp__caption__center"></div></div></div></div></div>');

// お知らせ写真のライトボックス（元はTumblr側JSが担っていた分）
$(document).on('click', 'a.post_media_photo_anchor', function (e) {
    e.preventDefault();
    var $anchors = $(this).closest('article').find('a.post_media_photo_anchor');
    var index = $anchors.index(this);
    var items = $anchors.map(function () {
        return {
            src: $(this).attr('data-big-photo'),
            w: parseInt($(this).attr('data-big-photo-width'), 10),
            h: parseInt($(this).attr('data-big-photo-height'), 10),
            title: $(this).find('img').attr('alt') || ''
        };
    }).get();
    var gallery = new PhotoSwipe(
        document.querySelectorAll('.pswp')[0],
        PhotoSwipeUI_Default,
        items,
        { index: index, history: false, shareEl: false }
    );
    gallery.init();
});
