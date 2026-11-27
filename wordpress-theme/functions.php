<?php
/**
 * S.Tech Group Bhilwara (Manipal Edition) - WordPress Theme Functions
 * Enqueues Google Fonts, style.css, animations.css, and main.js
 */

if ( ! defined( 'ABSPATH' ) ) {
  exit;
}

function stech_manipal_theme_setup() {
  add_theme_support( 'title-tag' );
  add_theme_support( 'post-thumbnails' );
  add_theme_support( 'custom-logo', array(
    'height'      => 112,
    'width'       => 340,
    'flex-height' => true,
    'flex-width'  => true,
  ) );
  register_nav_menus( array(
    'primary' => __( 'Primary Manipal Mega Menu', 'stech-bhilwara' ),
    'footer'  => __( 'Footer Institutions Menu', 'stech-bhilwara' ),
  ) );
}
add_action( 'after_setup_theme', 'stech_manipal_theme_setup' );

function stech_manipal_enqueue_assets() {
  wp_enqueue_style(
    'stech-google-fonts',
    'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,700;1,600&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap',
    array(),
    null
  );

  wp_enqueue_style(
    'stech-main-style',
    get_template_directory_uri() . '/assets/css/style.css',
    array( 'stech-google-fonts' ),
    '2.5.0'
  );

  wp_enqueue_style(
    'stech-animations',
    get_template_directory_uri() . '/assets/css/animations.css',
    array( 'stech-main-style' ),
    '2.5.0'
  );

  wp_enqueue_script(
    'stech-main-js',
    get_template_directory_uri() . '/assets/js/main.js',
    array(),
    '2.5.0',
    true
  );
}
add_action( 'wp_enqueue_scripts', 'stech_manipal_enqueue_assets' );
