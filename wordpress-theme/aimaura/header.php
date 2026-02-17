<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
  <meta charset="<?php bloginfo( 'charset' ); ?>">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#0a0a12">
  <meta name="description" content="We infiltrate trending Reddit threads with precision-crafted comments from aged, high-karma accounts. 799+ projects delivered. Average 150% ROI.">
  <?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>

<!-- Navbar -->
<nav class="navbar" id="navbar" role="navigation" aria-label="Main navigation">
  <div class="container">
    <div class="navbar-inner">
      <a href="#" class="navbar-logo">
        <div class="navbar-logo-icon"><span>A</span></div>
        <span class="navbar-logo-text">AimAura</span>
      </a>

      <ul class="navbar-links">
        <li><a href="#process">Process</a></li>
        <li><a href="#stats">Stats</a></li>
        <li><a href="#services">Services</a></li>
        <li><a href="#faq">FAQ</a></li>
      </ul>

      <div class="navbar-cta">
        <a href="#contact">
          Get Started
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </a>
      </div>

      <button class="navbar-mobile-toggle" id="mobile-toggle" aria-label="Open menu" aria-expanded="false">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
      </button>
    </div>
  </div>
  <div class="navbar-mobile-menu" id="mobile-menu">
    <a href="#process" class="mobile-link">Process</a>
    <a href="#stats" class="mobile-link">Stats</a>
    <a href="#services" class="mobile-link">Services</a>
    <a href="#faq" class="mobile-link">FAQ</a>
    <a href="#contact" class="mobile-cta mobile-link">Get Started</a>
  </div>
</nav>
