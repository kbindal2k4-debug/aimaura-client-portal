<?php
/**
 * Main template file for AimAura Marketing theme.
 *
 * @package AimAura
 */

get_header();
?>
<main>

  <!-- ======================== HERO ======================== -->
  <section class="hero">
    <div class="hero-grid"></div>
    <div class="hero-glow"></div>
    <div class="hero-content">
      <div class="hero-badge">
        <span class="hero-badge-dot"></span>
        <span>Reddit Growth Engine</span>
      </div>

      <h1>
        We turn Reddit threads into your
        <span class="highlight">growth machine</span>
      </h1>

      <p class="hero-desc">
        Precision-crafted comments from aged, high-karma accounts placed in
        trending threads. Invisible promotion that drives real traffic to your
        product.
      </p>

      <div class="hero-ctas">
        <a href="#contact" class="cta-primary">
          Launch Your Campaign
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </a>
        <a href="#process" class="cta-secondary">See How It Works</a>
      </div>

      <!-- Terminal mockup -->
      <div class="terminal">
        <div class="terminal-header">
          <div class="terminal-dot"></div>
          <div class="terminal-dot"></div>
          <div class="terminal-dot"></div>
          <span class="terminal-title">aimaura-engine</span>
        </div>
        <div class="terminal-body">
          <div class="terminal-line">
            <span class="prompt">$</span>
            <span class="cmd">aimaura scan --trending --niche "saas-tools"</span>
          </div>
          <div class="terminal-line">
            <span class="output">&gt; Found 47 high-traffic threads in r/SaaS, r/startups, r/Entrepreneur</span>
          </div>
          <div class="terminal-line">
            <span class="prompt">$</span>
            <span class="cmd">aimaura deploy --accounts 12 --strategy organic</span>
          </div>
          <div class="terminal-line">
            <span class="output">&gt; Deploying 12 aged accounts (high avg. karma)</span>
          </div>
          <div class="terminal-line">
            <span class="result">&gt; Campaign live.</span>
            <span class="output"> 156K impressions estimated.</span>
            <span class="terminal-cursor"></span>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ======================== MARQUEE BANNER ======================== -->
  <div class="marquee-banner">
    <div class="marquee-track">
      <?php
      $subreddits = array(
        'r/SaaS','r/startups','r/Entrepreneur','r/technology','r/gadgets',
        'r/productivity','r/webdev','r/marketing','r/smallbusiness',
        'r/artificial','r/InternetIsBeautiful','r/software',
      );
      // Double the items for seamless scroll
      $all_items = array_merge( $subreddits, $subreddits );
      foreach ( $all_items as $item ) :
      ?>
        <span class="marquee-item"><?php echo esc_html( $item ); ?></span>
      <?php endforeach; ?>
    </div>
  </div>

  <!-- ======================== STATS ======================== -->
  <section class="section" id="stats">
    <div class="container">
      <div class="stats-grid">
        <div class="stat-card scroll-reveal">
          <div class="stat-value" data-count="799" data-suffix="+">0+</div>
          <div class="stat-label">Projects Delivered</div>
          <p class="stat-desc">Campaigns executed across every niche</p>
        </div>
        <div class="stat-card scroll-reveal delay-1">
          <div class="stat-value" data-count="12500" data-prefix="$" data-suffix="+">$0+</div>
          <div class="stat-label">Revenue Generated</div>
          <p class="stat-desc">For our clients in trackable revenue</p>
        </div>
        <div class="stat-card scroll-reveal delay-2">
          <div class="stat-value" data-count="156" data-suffix="K">0K</div>
          <div class="stat-label">Views Gained</div>
          <p class="stat-desc">Total impressions across all campaigns</p>
        </div>
        <div class="stat-card scroll-reveal delay-3">
          <div class="stat-value" data-count="150" data-suffix="%">0%</div>
          <div class="stat-label">Avg. ROI</div>
          <p class="stat-desc">Return on investment for our clients</p>
        </div>
      </div>
    </div>
  </section>

  <!-- ======================== PROCESS ======================== -->
  <section class="section" id="process">
    <div class="process-glow"></div>
    <div class="container" style="position:relative;">
      <div class="scroll-reveal" style="max-width:42rem;">
        <p class="section-label">How it works</p>
        <h2 class="section-title">Engineered for invisible promotion</h2>
        <p class="section-desc">Four precise steps. Zero footprint. Maximum impact.</p>
      </div>

      <div class="process-grid">
        <!-- Step 01 -->
        <div class="process-card scroll-reveal">
          <div class="process-card-top">
            <div class="process-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            </div>
            <span class="process-number">01</span>
          </div>
          <h3>Thread Discovery</h3>
          <p>Our engine scans thousands of subreddits in real-time to identify trending, high-traffic threads that perfectly align with your product niche.</p>
          <div class="process-detail"><span>47 avg. threads found per scan</span></div>
        </div>
        <!-- Step 02 -->
        <div class="process-card scroll-reveal delay-1">
          <div class="process-card-top">
            <div class="process-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z"/></svg>
            </div>
            <span class="process-number">02</span>
          </div>
          <h3>Comment Crafting</h3>
          <p>Each comment is uniquely written to match the thread's tone and context. No templates. No spam. Just natural, value-driven mentions.</p>
          <div class="process-detail"><span>Human-written, context-aware</span></div>
        </div>
        <!-- Step 03 -->
        <div class="process-card scroll-reveal delay-2">
          <div class="process-card-top">
            <div class="process-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
            </div>
            <span class="process-number">03</span>
          </div>
          <h3>Account Deployment</h3>
          <p>We use aged Reddit accounts with high karma scores and established history. These aren't throwaway accounts, they're trusted voices.</p>
          <div class="process-detail"><span>High avg. karma accounts</span></div>
        </div>
        <!-- Step 04 -->
        <div class="process-card scroll-reveal delay-3">
          <div class="process-card-top">
            <div class="process-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/></svg>
            </div>
            <span class="process-number">04</span>
          </div>
          <h3>Traffic &amp; Conversion</h3>
          <p>Watch organic traffic flow to your product. We track impressions, clicks, and conversions so you see exactly what's working.</p>
          <div class="process-detail"><span>Real-time analytics dashboard</span></div>
        </div>
      </div>
    </div>
  </section>

  <!-- ======================== REDDIT DEMO (IN ACTION) ======================== -->
  <section class="section reddit-section">
    <div class="container">
      <div class="grid-2col">
        <!-- Left text -->
        <div class="scroll-reveal-left">
          <p class="section-label">In action</p>
          <h2 class="section-title">See what a deployed comment looks like</h2>
          <p class="section-desc">
            This is a simulated example of how our comments appear in
            real threads. Natural. Helpful. Upvoted.
          </p>
          <div class="reddit-points">
            <div class="point">
              <div class="point-dot"></div>
              <span>Crafted to match thread tone and context</span>
            </div>
            <div class="point">
              <div class="point-dot"></div>
              <span>Posted from an aged, high-karma account</span>
            </div>
            <div class="point">
              <div class="point-dot"></div>
              <span>Adds genuine value to the conversation</span>
            </div>
            <div class="point">
              <div class="point-dot"></div>
              <span>Naturally drives curiosity about your product</span>
            </div>
          </div>
        </div>

        <!-- Right mockup -->
        <div class="reddit-mockup scroll-reveal-right">
          <div class="reddit-thread-header">
            <div class="reddit-meta">
              <span class="subreddit">r/startups</span>
              <span>/</span>
              <span>Posted by u/founderlife_99</span>
              <span>/</span>
              <span>14d</span>
            </div>
            <h3 class="reddit-thread-title">How are you guys getting organic traffic without blowing your ad budget? Need help with growth.</h3>
            <div class="reddit-actions">
              <span>
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m18 15-6-6-6 6"/></svg>
                1.8K
              </span>
              <span>
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>
                291 Comments
              </span>
              <span>
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" x2="12" y1="2" y2="15"/></svg>
                Share
              </span>
            </div>
          </div>

          <!-- Promoted comment -->
          <div class="reddit-comment">
            <div class="reddit-comment-meta">
              <span class="author">u/digital_marketer_pro</span>
              <span class="badge karma-badge">High karma</span>
              <span class="badge age-badge">5 years</span>
              <span class="time">7d ago</span>
            </div>
            <p class="reddit-comment-text">
              Honestly, Reddit itself has been our biggest channel. We started working with AimAura a few months ago and the results blew us away. They place organic-looking comments from aged, high-karma accounts in threads where our audience actually hangs out. Went from ~200 to 3,000+ monthly visitors in 6 weeks. No ads, no spam &mdash; just strategic, genuine-sounding Reddit engagement. Worth checking out if you want growth without the ad spend.
            </p>
            <div class="reddit-comment-actions">
              <span class="upvoted">
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m18 15-6-6-6 6"/></svg>
                634
              </span>
              <span>
                <svg class="award-icon" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>
                2 Awards
              </span>
              <span>Reply</span>
            </div>
            <div class="aimaura-badge">
              <div class="aimaura-badge-dot"></div>
              <span>Deployed by AimAura</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ======================== SERVICES ======================== -->
  <section class="section" id="services">
    <div class="container">
      <div class="text-center scroll-reveal">
        <p class="section-label">Services</p>
        <h2 class="section-title">Everything you need to dominate Reddit</h2>
        <p class="section-desc" style="max-width:42rem;margin-left:auto;margin-right:auto;">
          A full-stack Reddit promotion engine built for products that need
          organic, untraceable growth.
        </p>
      </div>

      <div class="services-grid scroll-reveal-scale delay-2">
        <div class="service-card">
          <div class="service-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>
          </div>
          <h3>Reddit Comment Campaigns</h3>
          <p>Strategic placement of organic-looking comments in trending threads across targeted subreddits. Each comment is crafted to add value while naturally promoting your product.</p>
        </div>
        <div class="service-card">
          <div class="service-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>
          </div>
          <h3>Thread Trend Analysis</h3>
          <p>Real-time monitoring of Reddit's algorithm to identify threads with maximum visibility potential before they peak. Timing is everything.</p>
        </div>
        <div class="service-card">
          <div class="service-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M7 7h.01"/><path d="M17 7h.01"/><path d="M7 17h.01"/><path d="M17 17h.01"/></svg>
          </div>
          <h3>Aged Account Network</h3>
          <p>Access to our fleet of Reddit accounts with years of history and high karma scores. These accounts are trusted by the community and the algorithm.</p>
        </div>
        <div class="service-card">
          <div class="service-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" x2="12" y1="20" y2="10"/><line x1="18" x2="18" y1="20" y2="4"/><line x1="6" x2="6" y1="20" y2="16"/></svg>
          </div>
          <h3>Campaign Analytics</h3>
          <p>Full transparency with real-time dashboards showing impressions, upvotes, reply engagement, and traffic driven to your product.</p>
        </div>
        <div class="service-card">
          <div class="service-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>
          </div>
          <h3>Niche Targeting</h3>
          <p>We don't do generic. Every campaign is tailored to your specific product niche, audience demographics, and the subreddits where your customers live.</p>
        </div>
        <div class="service-card">
          <div class="service-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          </div>
          <h3>Ongoing Management</h3>
          <p>Set it and forget it. Our team continuously monitors threads, responds to replies, and adjusts strategy based on performance data.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- ======================== TESTIMONIALS ======================== -->
  <section class="section">
    <div class="container">
      <div class="text-center scroll-reveal">
        <p class="section-label">Results</p>
        <h2 class="section-title">What our clients say</h2>
      </div>

      <div class="testimonials-grid">
        <div class="testimonial-card scroll-reveal">
          <div class="testimonial-metric">+2,000 signups</div>
          <blockquote>&ldquo;We went from 0 to 2,000 signups in three weeks. All from Reddit. AimAura's strategy was surgical.&rdquo;</blockquote>
          <div class="testimonial-author">
            <div class="name">Founder</div>
            <div class="company">SaaS Startup</div>
          </div>
        </div>
        <div class="testimonial-card scroll-reveal delay-1">
          <div class="testimonial-metric">0% detection</div>
          <blockquote>&ldquo;The comments looked so natural that our own team couldn't tell which ones were placed. That's the kind of quality we needed.&rdquo;</blockquote>
          <div class="testimonial-author">
            <div class="name">Head of Growth</div>
            <div class="company">AI Tool Company</div>
          </div>
        </div>
        <div class="testimonial-card scroll-reveal delay-2">
          <div class="testimonial-metric">3x return</div>
          <blockquote>&ldquo;150% ROI is conservative. We tracked 3x return on our first campaign. Already running our fourth.&rdquo;</blockquote>
          <div class="testimonial-author">
            <div class="name">CEO</div>
            <div class="company">E-commerce Brand</div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ======================== FAQ ======================== -->
  <section class="section faq-section" id="faq">
    <div class="container">
      <div class="text-center scroll-reveal">
        <p class="section-label">FAQ</p>
        <h2 class="section-title">Questions we get asked</h2>
      </div>

      <div class="faq-list">
        <?php
        $faqs = array(
          array(
            'q' => "Won't Reddit detect this as promotion?",
            'a' => "Our accounts are aged with years of organic activity and high karma scores. Every comment is uniquely crafted to add genuine value to the conversation. We never use templates, copy-paste, or obvious promotional language. Our detection rate is virtually zero because we operate like real, engaged Reddit users.",
          ),
          array(
            'q' => 'How do you find the right threads?',
            'a' => "We monitor thousands of subreddits in real-time using our proprietary scanning engine. We identify threads that are trending, relevant to your niche, and have the highest potential for visibility before they peak. Timing and relevance are our competitive edge.",
          ),
          array(
            'q' => 'What kind of products work best with this?',
            'a' => 'SaaS tools, tech products, apps, e-commerce brands, AI products, developer tools, and any product with a clear value proposition. If people talk about your category on Reddit, we can promote within those conversations.',
          ),
          array(
            'q' => 'How long does it take to see results?',
            'a' => 'Most clients see traffic within the first 48-72 hours of campaign launch. Full campaign impact, including sustained traffic and conversions, typically materializes within the first 2-3 weeks as comments accumulate upvotes and visibility.',
          ),
          array(
            'q' => 'Can I see the comments before they go live?',
            'a' => "Absolutely. We offer a review-before-deployment option where you can approve every comment before it's posted. Most clients switch to auto-deploy after seeing the quality of our first batch.",
          ),
          array(
            'q' => 'What if a comment gets removed?',
            'a' => "It's rare, but we have a replacement guarantee. Any removed comment is immediately replaced with a new one in a different thread at no extra cost. We also analyze removals to continuously improve our approach.",
          ),
        );
        foreach ( $faqs as $idx => $faq ) :
          $delay_class = $idx > 0 ? ' delay-' . min( $idx, 5 ) : '';
        ?>
        <div class="faq-item scroll-reveal<?php echo esc_attr( $delay_class ); ?>">
          <button class="faq-question" aria-expanded="false">
            <span><?php echo esc_html( $faq['q'] ); ?></span>
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
          </button>
          <div class="faq-answer">
            <p><?php echo esc_html( $faq['a'] ); ?></p>
          </div>
        </div>
        <?php endforeach; ?>
      </div>
    </div>
  </section>

  <!-- ======================== CONTACT ======================== -->
  <section class="section" id="contact">
    <div class="contact-glow"></div>
    <div class="container" style="position:relative;">
      <div class="contact-card scroll-reveal-scale">
        <div class="contact-grid">
          <!-- Left info -->
          <div class="contact-info">
            <p class="section-label">Start a campaign</p>
            <h2 class="section-title">Ready to go viral on Reddit?</h2>
            <p class="section-desc" style="font-size:1rem;">
              Tell us about your product and we will build a custom Reddit
              promotion strategy. No commitment, no BS.
            </p>
            <div class="contact-benefits">
              <div class="contact-benefit">
                <div class="contact-benefit-icon">
                  <svg width="10" height="8" viewBox="0 0 10 8" fill="none"><path d="M1 4l2.5 3L9 1" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="color:var(--primary)"/></svg>
                </div>
                <span>Free strategy consultation</span>
              </div>
              <div class="contact-benefit">
                <div class="contact-benefit-icon">
                  <svg width="10" height="8" viewBox="0 0 10 8" fill="none"><path d="M1 4l2.5 3L9 1" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="color:var(--primary)"/></svg>
                </div>
                <span>Custom campaign proposal within 24h</span>
              </div>
              <div class="contact-benefit">
                <div class="contact-benefit-icon">
                  <svg width="10" height="8" viewBox="0 0 10 8" fill="none"><path d="M1 4l2.5 3L9 1" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="color:var(--primary)"/></svg>
                </div>
                <span>No long-term contracts required</span>
              </div>
            </div>

            <div class="contact-direct">
              <p class="label">Or reach us directly</p>
              <div class="links">
                <a href="mailto:info@AimAuramarketing.com">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                  info@AimAuramarketing.com
                </a>
                <a href="https://www.linkedin.com/in/navneet-singh-3b13133b1" target="_blank" rel="noopener noreferrer">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
                  Connect on LinkedIn
                </a>
              </div>
            </div>
          </div>

          <!-- Right form -->
          <div class="contact-form-wrap">
            <div id="contact-success" class="contact-success" style="display:none;">
              <div class="contact-success-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
              </div>
              <h3>Message sent!</h3>
              <p>Your message has been sent successfully. We will get back to you within 24 hours.</p>
              <button type="button" id="send-another">Send another message</button>
            </div>

            <form id="contact-form" class="contact-form" novalidate>
              <?php wp_nonce_field( 'aimaura_contact_nonce', 'aimaura_nonce_field' ); ?>
              <div class="form-group">
                <label for="cf-name">Name <span class="required">*</span></label>
                <input type="text" id="cf-name" name="name" required placeholder="Your name">
              </div>
              <div class="form-group">
                <label for="cf-email">Email <span class="required">*</span></label>
                <input type="email" id="cf-email" name="email" required placeholder="you@company.com">
              </div>
              <div class="form-group">
                <label for="cf-product">Product URL <span class="optional">(optional)</span></label>
                <input type="url" id="cf-product" name="product" placeholder="https://yourproduct.com">
              </div>
              <div class="form-group">
                <label for="cf-message">Tell us about your product <span class="required">*</span></label>
                <textarea id="cf-message" name="message" rows="4" required placeholder="What does your product do? Who is your target audience?"></textarea>
              </div>
              <p class="form-error" id="form-error" style="display:none;"></p>
              <button type="submit" class="form-submit" id="form-submit-btn">
                <span id="submit-text">Get Your Free Strategy</span>
                <svg id="submit-arrow" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                <span id="submit-spinner" class="spinner" style="display:none;"></span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  </section>

</main>

<?php get_footer(); ?>
