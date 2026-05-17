
//v1.0.9
console.log('[WPJ Sticky Video FREE]v1.0.9 loaded');
jQuery(document).on('ready',function(){

	// Wrap video iframes — use unique wpj- classes to avoid conflicts with theme/page .video classes
	jQuery('body').find('iframe[src*="youtube"], iframe[src*="youtu.be"], iframe[src*="vimeo"], iframe[src*="/embed/"]').each(function() {
		if (!jQuery(this).closest('.wpj-video-wrap').length) {
			// Add enablejsapi=1 to YouTube iframes so we can send pause command on close
			var src = jQuery(this).attr('src') || '';
			if ((src.indexOf('youtube') !== -1 || src.indexOf('youtu.be') !== -1) && src.indexOf('enablejsapi') === -1) {
				var sep = src.indexOf('?') !== -1 ? '&' : '?';
				jQuery(this).attr('src', src + sep + 'enablejsapi=1');
			}
			jQuery(this).wrap('<div class="video-wrap wpj-video-wrap"><div class="video wpj-video"></div></div>');
		}
	});

	// Auto Play: add autoplay params to iframe src
	if (typeof wpjsv_css_prop !== 'undefined' && wpjsv_css_prop.auto_play === '1') {
		jQuery('iframe[src*="youtube"], iframe[src*="youtu.be"]').each(function() {
			var src = jQuery(this).attr('src') || '';
			var sep = src.indexOf('?') !== -1 ? '&' : '?';
			jQuery(this).attr('src', src + sep + 'autoplay=1&mute=1');
		});
		jQuery('iframe[src*="vimeo"]').each(function() {
			var src = jQuery(this).attr('src') || '';
			var sep = src.indexOf('?') !== -1 ? '&' : '?';
			jQuery(this).attr('src', src + sep + 'autoplay=1&muted=1');
		});
	}

	var wpj_window = jQuery(window);

	// Scope to FIRST video WE wrapped — wpj-video-wrap/wpj-video classes prevent
	// conflicts with any existing .video / .video-wrap classes on the page or theme
	var videoWrap = jQuery('.wpj-video-wrap').first();
	var video     = jQuery('.wpj-video').first();

	if (videoWrap.length === 0) return; // no videos found

	var flag = 0;
	var manuallyClosed = false;

	var videoHeight             = 0;
	var originalVideoWrapHeight = 0;
	var originalVideoBottom     = 0;

	function calculateVideoPosition() {
		if (flag !== 0) return;

		var wrapHeight   = videoWrap.outerHeight();
		var innerHeight  = video.outerHeight();
		var $iframe      = video.find('iframe');
		var iframeHeight = $iframe.length ? $iframe.outerHeight() : 0;

		var h = iframeHeight > 10 ? iframeHeight
		      : innerHeight  > 10 ? innerHeight
		      : wrapHeight   > 10 ? wrapHeight
		      : Math.round((videoWrap.outerWidth() || 640) * 9 / 16);

		videoHeight             = h;
		originalVideoWrapHeight = wrapHeight > 0 ? wrapHeight : h;
		originalVideoBottom     = videoWrap.offset().top + originalVideoWrapHeight;
	}

	calculateVideoPosition();
	setTimeout(calculateVideoPosition, 300);
	setTimeout(calculateVideoPosition, 1000);
	setTimeout(calculateVideoPosition, 2500);

	jQuery('iframe').on('load', function() {
		setTimeout(calculateVideoPosition, 100);
	});

	function applyStickPosition() {
		function getDeviceType() {
			var width = jQuery(window).width();
			if (width <= 768) return 'mobile';
			if (width <= 1024) return 'tablet';
			return 'desktop';
		}
		var deviceType     = getDeviceType();
		var deviceSettings = (typeof wpjsv_css_prop !== 'undefined') ? (wpjsv_css_prop[deviceType] || {}) : {};
		var check = {};

		if (deviceSettings.top && parseInt(deviceSettings.top)) {
			check.top    = parseInt(deviceSettings.top) + 'px';
			check.bottom = 'auto';
		} else if (deviceSettings.bottom && parseInt(deviceSettings.bottom)) {
			check.top    = 'auto';
			check.bottom = parseInt(deviceSettings.bottom) + 'px';
		} else {
			check.top    = 'auto';
			check.bottom = (deviceType === 'mobile') ? '10px' : '20px';
		}

		if (deviceSettings.left && parseInt(deviceSettings.left)) {
			check.left  = parseInt(deviceSettings.left) + 'px';
			check.right = 'auto';
		} else if (deviceSettings.right && parseInt(deviceSettings.right)) {
			check.left  = 'auto';
			check.right = parseInt(deviceSettings.right) + 'px';
		} else {
			check.left  = 'auto';
			check.right = (deviceType === 'mobile') ? '10px' : '20px';
		}

		if (deviceSettings.width && parseInt(deviceSettings.width)) {
			check.width = parseInt(deviceSettings.width) + 'px';
		} else {
			check.width = (deviceType === 'mobile') ? '250px' : (deviceType === 'tablet') ? '300px' : '400px';
		}

		if (deviceSettings.height && parseInt(deviceSettings.height)) {
			check.height = parseInt(deviceSettings.height) + 'px';
		} else {
			check.height = (deviceType === 'mobile') ? '140px' : (deviceType === 'tablet') ? '150px' : '200px';
		}

		video.css({
			'position': 'fixed', 'z-index': '999999',
			'top': check.top, 'bottom': check.bottom,
			'left': check.left, 'right': check.right,
			'width': check.width, 'height': check.height,
			'opacity': '1', 'display': 'block', 'visibility': 'visible',
			'transform': 'translateY(0)', 'animation': 'fade-in-up 0.25s ease forwards'
		});
		video.find('iframe').css({
			'position': 'relative', 'top': '0', 'left': '0',
			'width': '100%', 'height': '100%', 'display': 'block'
		});
	}

	function makeSticky() {
		if (flag === 1 || manuallyClosed) return;
		var wrapH = originalVideoWrapHeight > 0 ? originalVideoWrapHeight : videoWrap.outerHeight();
		videoWrap.data('original-height', wrapH);
		videoWrap.height(videoHeight > 0 ? videoHeight : wrapH);
		video.addClass('stuck');
		if (!video.find('.wpj-close-btn').length) {
			video.prepend('<button type="button" class="wpj-close-btn" title="Close video" aria-label="Close sticky video"></button>');
		}
		flag = 1;
		applyStickPosition();
	}

	function removeSticky() {
		if (flag !== 1) return;
		video.removeClass('stuck');

		var storedHeight = videoWrap.data('original-height');
		if (storedHeight) {
			videoWrap.css('height', storedHeight + 'px');
		} else if (originalVideoWrapHeight > 0) {
			videoWrap.css('height', originalVideoWrapHeight + 'px');
		} else {
			videoWrap.css('height', 'auto');
		}

		video.css({
			position: '', width: '', height: '', top: '', bottom: '',
			left: '', right: '', transform: '', animation: '', zIndex: '', opacity: ''
		});
		video.find('iframe').css({
			position: '', top: '', left: '', width: '', height: ''
		});

		flag = 0;
	}

	var hasScrolledToVideo = false;

	if (typeof wpjsv_css_prop !== 'undefined' && wpjsv_css_prop.auto_stick === '1') {
		setTimeout(function() {
			calculateVideoPosition();
			hasScrolledToVideo = true;
			makeSticky();
			applyStickPosition();
		}, 300);
	}

	wpj_window.on('scroll', function() {
		if (manuallyClosed) return;

		if (originalVideoBottom === 0) {
			calculateVideoPosition();
			if (originalVideoBottom === 0) return;
		}

		var windowScrollTop = wpj_window.scrollTop();
		var windowHeight    = wpj_window.height();
		var videoTop        = originalVideoBottom - originalVideoWrapHeight;

		if (!hasScrolledToVideo && (windowScrollTop + windowHeight >= videoTop)) {
			hasScrolledToVideo = true;
		}
		if (!hasScrolledToVideo) return;

		var videoInView = (windowScrollTop < originalVideoBottom) && (windowScrollTop + windowHeight > videoTop);

		if (videoInView) {
			removeSticky();
		} else {
			makeSticky();
		}

		if (flag === 1) applyStickPosition();
	});

	// Close button — scoped to our video only
	jQuery(document).on('click', '.wpj-close-btn', function(e) {
		e.preventDefault();
		e.stopPropagation();

		// Only respond if this close button belongs to our managed video
		if (!jQuery(this).closest('.wpj-video').length) return;

		// Pause video before closing
		video.find('iframe').each(function() {
			var src = jQuery(this).attr('src') || '';
			if (src.indexOf('youtube') !== -1 || src.indexOf('youtu.be') !== -1) {
				this.contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'pauseVideo', args: [] }), '*');
			} else if (src.indexOf('vimeo') !== -1) {
				this.contentWindow.postMessage(JSON.stringify({ method: 'pause' }), '*');
			}
		});
		manuallyClosed = true;
		removeSticky();
	});

});