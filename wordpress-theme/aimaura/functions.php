<?php
/**
 * AimAura Marketing Theme Functions
 *
 * @package AimAura
 * @since 1.0.0
 */

if ( ! defined( 'ABSPATH' ) ) exit;

/* ─── Theme Setup ─── */
function aimaura_setup() {
    add_theme_support( 'title-tag' );
    add_theme_support( 'post-thumbnails' );
    add_theme_support( 'html5', array( 'search-form', 'comment-form', 'gallery', 'caption', 'style', 'script' ) );
}
add_action( 'after_setup_theme', 'aimaura_setup' );

/* ─── Enqueue Styles & Scripts ─── */
function aimaura_enqueue_assets() {
    // Google Fonts
    wp_enqueue_style(
        'aimaura-fonts',
        'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&display=swap',
        array(),
        null
    );

    // Main stylesheet
    wp_enqueue_style(
        'aimaura-style',
        get_stylesheet_uri(),
        array( 'aimaura-fonts' ),
        wp_get_theme()->get( 'Version' )
    );

    // Main JS
    wp_enqueue_script(
        'aimaura-main',
        get_template_directory_uri() . '/assets/js/main.js',
        array(),
        wp_get_theme()->get( 'Version' ),
        true
    );

    // Pass admin-ajax URL and nonce to JS
    wp_localize_script( 'aimaura-main', 'aimaura_ajax', array(
        'ajax_url' => admin_url( 'admin-ajax.php' ),
        'nonce'    => wp_create_nonce( 'aimaura_contact_nonce' ),
    ) );
}
add_action( 'wp_enqueue_scripts', 'aimaura_enqueue_assets' );

/* ─── Contact Form AJAX Handler ─── */
function aimaura_handle_contact() {
    check_ajax_referer( 'aimaura_contact_nonce', 'nonce' );

    $name    = sanitize_text_field( $_POST['name'] ?? '' );
    $email   = sanitize_email( $_POST['email'] ?? '' );
    $product = esc_url_raw( $_POST['product'] ?? '' );
    $message = sanitize_textarea_field( $_POST['message'] ?? '' );

    if ( empty( $name ) || empty( $email ) || empty( $message ) ) {
        wp_send_json_error( array( 'message' => 'Name, email, and message are required.' ), 400 );
    }

    if ( ! is_email( $email ) ) {
        wp_send_json_error( array( 'message' => 'Please enter a valid email address.' ), 400 );
    }

    // Get the admin email (or use a custom one set via Customizer)
    $to = get_theme_mod( 'aimaura_contact_email', get_option( 'admin_email' ) );

    $subject = sprintf( 'New Strategy Request from %s', $name );

    $body  = "Name: {$name}\n";
    $body .= "Email: {$email}\n";
    $body .= "Product URL: " . ( $product ? $product : 'Not provided' ) . "\n\n";
    $body .= "Message:\n{$message}\n\n";
    $body .= "---\nSent from AimAura website contact form";

    $headers = array(
        'Content-Type: text/plain; charset=UTF-8',
        "Reply-To: {$name} <{$email}>",
    );

    $sent = wp_mail( $to, $subject, $body, $headers );

    if ( $sent ) {
        wp_send_json_success( array( 'message' => 'Message sent successfully!' ) );
    } else {
        wp_send_json_error( array( 'message' => 'Failed to send email. Please try again or email us directly.' ), 500 );
    }
}
add_action( 'wp_ajax_aimaura_contact', 'aimaura_handle_contact' );
add_action( 'wp_ajax_nopriv_aimaura_contact', 'aimaura_handle_contact' );

/* ─── Customizer Settings ─── */
function aimaura_customize_register( $wp_customize ) {
    $wp_customize->add_section( 'aimaura_settings', array(
        'title'    => __( 'AimAura Settings', 'aimaura' ),
        'priority' => 30,
    ) );

    // Contact email
    $wp_customize->add_setting( 'aimaura_contact_email', array(
        'default'           => get_option( 'admin_email' ),
        'sanitize_callback' => 'sanitize_email',
    ) );
    $wp_customize->add_control( 'aimaura_contact_email', array(
        'label'   => __( 'Contact Form Email', 'aimaura' ),
        'description' => __( 'Email address where contact form submissions will be sent.', 'aimaura' ),
        'section' => 'aimaura_settings',
        'type'    => 'email',
    ) );
}
add_action( 'customize_register', 'aimaura_customize_register' );
