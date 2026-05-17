jQuery(document).ready(function($) {

    // Main plugin tab switching (Settings / PRO Features)
    $('.wpj-main-tabs .nav-tab').on('click', function(e) {
        e.preventDefault();
        var tab = $(this).data('tab');
        $('.wpj-main-tabs .nav-tab').removeClass('nav-tab-active');
        $(this).addClass('nav-tab-active');
        $('.wpj-tab-content').hide();
        $('#' + tab).show();
    });

    // Device tab switching
    $('.device-tab').on('click', function() {
        var device = $(this).data('device');
        
        // Update active tab
        $('.device-tab').removeClass('active');
        $(this).addClass('active');
        
        // Show/hide device settings
        $('.device-settings').hide();
        $('#' + device + '-settings').show();
        
        // Update preview
        updateLivePreview();
        updateDeviceLabel(device);
    });
    
    // Reset device settings
    $('.reset-device-settings').on('click', function() {
        var device = $(this).data('device');
        var defaults = getDeviceDefaults(device);
        
        // Reset form fields
        $('input[name="' + device + '_h_position"][value="' + defaults.h_position + '"]').prop('checked', true);
        $('input[name="' + device + '_h_value"]').val(defaults.h_value);
        $('select[name="' + device + '_h_unit"]').val(defaults.h_unit);
        
        $('input[name="' + device + '_v_position"][value="' + defaults.v_position + '"]').prop('checked', true);
        $('input[name="' + device + '_v_value"]').val(defaults.v_value);
        $('select[name="' + device + '_v_unit"]').val(defaults.v_unit);
        
        $('input[name="' + device + '_width_value"]').val(defaults.width_value);
        $('select[name="' + device + '_width_unit"]').val(defaults.width_unit);
        
        $('input[name="' + device + '_height_value"]').val(defaults.height_value);
        $('select[name="' + device + '_height_unit"]').val(defaults.height_unit);
        
        updateLivePreview();
    });
    
    // Get default values for each device
    function getDeviceDefaults(device) {
        var defaults = {
            desktop: {
                h_position: 'right', h_value: 20, h_unit: 'px',
                v_position: 'bottom', v_value: 20, v_unit: 'px',
                width_value: 384, width_unit: 'px',
                height_value: 216, height_unit: 'px'
            },
            tablet: {
                h_position: 'right', h_value: 20, h_unit: 'px',
                v_position: 'bottom', v_value: 20, v_unit: 'px',
                width_value: 320, width_unit: 'px',
                height_value: 180, height_unit: 'px'
            },
            mobile: {
                h_position: 'right', h_value: 5, h_unit: 'px',
                v_position: 'bottom', v_value: 5, v_unit: 'px',
                width_value: 208, width_unit: 'px',
                height_value: 117, height_unit: 'px'
            }
        };
        
        return defaults[device] || defaults.desktop;
    }
    
    // Update device label in preview and container class
    function updateDeviceLabel(device) {
    	var label = device.charAt(0).toUpperCase() + device.slice(1) + ' Preview';
    	$('#preview-device-name').text(label);
    	
    	// Update container class for device-specific width
    	$('#live-preview-container').removeClass('preview-container-desktop preview-container-tablet preview-container-mobile');
    	$('#live-preview-container').addClass('preview-container-' + device);
    	
    	// Update right panel width
    	$('.wpj-settings-right').removeClass('preview-desktop preview-tablet preview-mobile');
    	$('.wpj-settings-right').addClass('preview-' + device);
    }
    
    // Update live preview
    function updateLivePreview() {
        var activeDevice = $('.device-tab.active').data('device');
        
        var h_pos = $('input[name="' + activeDevice + '_h_position"]:checked').val();
        var h_val = $('input[name="' + activeDevice + '_h_value"]').val();
        var h_unit = $('select[name="' + activeDevice + '_h_unit"]').val();
        
        var v_pos = $('input[name="' + activeDevice + '_v_position"]:checked').val();
        var v_val = $('input[name="' + activeDevice + '_v_value"]').val();
        var v_unit = $('select[name="' + activeDevice + '_v_unit"]').val();
        
        var width_val = $('input[name="' + activeDevice + '_width_value"]').val();
        var width_unit = $('select[name="' + activeDevice + '_width_unit"]').val();
        
        var height_val = $('input[name="' + activeDevice + '_height_value"]').val();
        var height_unit = $('select[name="' + activeDevice + '_height_unit"]').val();
        
        var previewCSS = {};
        
        // Horizontal position
        if (h_pos === 'left') {
            previewCSS.left = h_val + h_unit;
            previewCSS.right = 'auto';
        } else {
            previewCSS.right = h_val + h_unit;
            previewCSS.left = 'auto';
        }
        
        // Vertical position
        if (v_pos === 'top') {
            previewCSS.top = v_val + v_unit;
            previewCSS.bottom = 'auto';
        } else {
            previewCSS.bottom = v_val + v_unit;
            previewCSS.top = 'auto';
        }
        
        // Size
        previewCSS.width = width_val + width_unit;
        previewCSS.height = height_val + height_unit;
        
        $('#preview-video').css(previewCSS);
    }
    
    // Update preview on any input change
    $('input[type="radio"], input[type="number"], select').on('change input', function() {
        updateLivePreview();
    });
    
    // Toggle CSS preview visibility based on checkbox
    $('#wpjsv_auto_stick').on('change', function() {
    var row = $('#wpjsv_auto_play_row');
    if ($(this).is(':checked')) {
        row.css({'opacity':'1','pointer-events':'auto'});
    } else {
        row.css({'opacity':'0.4','pointer-events':'none'});
    }
});

    $('#wpjsv_load_plugin_css').on('change', function() {
    	if ($(this).is(':checked')) {
    		$('#combined-css-preview').slideUp();
    	} else {
    		$('#combined-css-preview').slideDown();
    	}
    });
    
    // Copy CSS to clipboard
    $('#copy-css-btn').on('click', function() {
    	var cssText = $('#css-code-block pre').text();
    	
    	// Create temporary textarea
    	var $temp = $('<textarea>');
    	$('body').append($temp);
    	$temp.val(cssText).select();
    	document.execCommand('copy');
    	$temp.remove();
    	
    	// Show feedback
    	var originalText = $(this).text();
    	$(this).text('✓ Copied!');
    	setTimeout(function() {
    		$('#copy-css-btn').text(originalText);
    	}, 2000);
    });
    
    // Initial preview update and setup
    var initialDevice = $('.device-tab.active').data('device') || 'desktop';
    updateDeviceLabel(initialDevice);
    updateLivePreview();
});


	// Auto Play depends on Auto Stick
	function wpjsvToggleAutoPlay() {
		var checked = jQuery('#wpjsv_auto_stick').is(':checked');
		var $row = jQuery('#wpjsv-auto-play-row');
		$row.css({ 'opacity': checked ? '1' : '0.4', 'pointer-events': checked ? '' : 'none' });
		if (!checked) { jQuery('#wpjsv_auto_play').prop('checked', false); }
	}
	jQuery('#wpjsv_auto_stick').on('change', wpjsvToggleAutoPlay);
	wpjsvToggleAutoPlay();
