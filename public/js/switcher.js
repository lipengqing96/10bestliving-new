(function() {
  'use strict';
  const STORAGE_KEY = 'site-lang';
  const COOKIE_NAME = 'lang-preference';

  // 内置 i18n 词典（繁中 / 英文 对照）
  const DICT = {
    'zh-TW': {
      nav_home: '首頁', nav_blog: '評測文章', nav_about: '關於我們', nav_contact: '聯絡我們',
      nav_browse: '瀏覽評測',
      expert_reviews: '專家評論', trusted: '值得信賴', reviews_title: '的產品評測',
      hero_subtitle: '每篇評測均由獨立研究與測試完成。我們只推薦真正相信的產品——因為您的信任比任何佣金更重要。',
      browse_review: '瀏覽評測', browse_all: '查看所有評測',
      hero_title_part1: '值得信賴', hero_title_part2: '的產品評測',
      hero_tagline: '專家評測與排行', hero_btn_browse: '瀏覽評測',
      featured_title: '精選評測',
      footer_desc: '為講究品味的生活精選頂級產品評測。專業洞察、公正評分、永恆之選。',
      footer_quick_links: '快速連結', footer_home: '首頁', footer_recent_posts: '最新文章',
      footer_about: '關於我們', footer_contact: '聯絡我們', footer_all_categories: '商品分類',
      category_home_kitchen: '居家與廚房', category_fitness_health: '健身與健康',
      category_smart_home: '智能家居', category_beauty: '美容護理', category_outdoor: '戶外與旅行',
      footer_legal_info: '法律資訊', cookie_policy_link: '隱私權政策', footer_terms: '服務條款',
      footer_affiliate: '聯盟披露',
      affiliate_note: '作為Amazon聯盟會員，我們從符合資格的購買中獲得佣金。所有推薦均獨立且公正。',
      footer_copyright: '© 2026 PickProDeals. 版權所有。',
      share: '分享此評測：',
      page_not_found_title: '頁面未找到',
      page_not_found_desc: '讓我們帶您回到首頁，那裡有更多精彩的評測等著您。',
      btn_back_home: '返回首頁',
      newsletter_title: '訂閱我們的電子報', newsletter_desc: '每週精選評測與獨家優惠，直送您的收件箱。',
      newsletter_placeholder: '您的電子郵件', newsletter_btn: '訂閱',
      newsletter_tagline: '精選內容，免費訂閱', newsletter_privacy: '我們尊重您的隱私，隨時可取消訂閱。',
      trust_products: '值得信賴的產品', fair_ranking: '公正排行',
      back_to_reviews: '返回評測文章', btn_top: '回到頂端', cookie_text: '我們使用 Cookie 來提升您的體驗並分析網站流量。繼續瀏覽即表示您同意我們的', cookie_privacy: '隱私權政策', cookie_accept: '同意',
    },
    'en': {
      nav_home: 'Home', nav_blog: 'Reviews', nav_about: 'About Us', nav_contact: 'Contact',
      nav_browse: 'Browse Reviews',
      expert_reviews: 'Expert Reviews', trusted: 'Trusted', reviews_title: 'Product Reviews',
      hero_subtitle: "Every review is based on independent research and testing. We only recommend products we truly believe in — because your trust matters more than any commission.",
      browse_review: 'Read Review', browse_all: 'View All Reviews',
      hero_title_part1: 'Trusted', hero_title_part2: 'Product Reviews',
      hero_tagline: 'Expert Reviews & Rankings', hero_btn_browse: 'Browse Reviews',
      featured_title: 'Featured Reviews',
      footer_desc: "Curated top product reviews for a refined lifestyle. Expert insights, fair ratings, timeless picks.",
      footer_quick_links: 'Quick Links', footer_home: 'Home', footer_recent_posts: 'Latest Posts',
      footer_about: 'About Us', footer_contact: 'Contact Us', footer_all_categories: 'Categories',
      category_home_kitchen: 'Home & Kitchen', category_fitness_health: 'Fitness & Health',
      category_smart_home: 'Smart Home', category_beauty: 'Beauty Care', category_outdoor: 'Outdoor & Travel',
      footer_legal_info: 'Legal', cookie_policy_link: 'Privacy Policy', footer_terms: 'Terms of Service',
      footer_affiliate: 'Affiliate Disclosure',
      affiliate_note: 'As an Amazon Associate we earn from qualifying purchases. All recommendations are independent and unbiased.',
      footer_copyright: '© 2026 PickProDeals. All rights reserved.',
      share: 'Share this review:',
      page_not_found_title: 'Page Not Found',
      page_not_found_desc: "Let's take you back home, where more great reviews await.",
      btn_back_home: 'Back to Home',
      newsletter_title: 'Subscribe to Our Newsletter', newsletter_desc: "Weekly curated reviews and exclusive deals, delivered to your inbox.",
      newsletter_placeholder: 'Your email address', newsletter_btn: 'Subscribe',
      newsletter_tagline: 'Curated content, free subscription', newsletter_privacy: "We respect your privacy — unsubscribe anytime.",
      trust_products: 'Trusted Products', fair_ranking: 'Fair Rankings',
      back_to_reviews: 'Back to Reviews', btn_top: 'Back to Top', cookie_text: 'We use cookies to enhance your experience and analyze site traffic. By continuing to browse, you agree to our ', cookie_privacy: 'Privacy Policy', cookie_accept: 'Accept',
    },
  };
  let dict = DICT;

  function getLang() {
    try {
      return localStorage.getItem(STORAGE_KEY) ||
             (document.cookie.match('(?:^|; )' + COOKIE_NAME + '=([^;]*)') || [])[1] ||
             'zh-TW';
    } catch(e) { return 'zh-TW'; }
  }

  function setLang(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
      document.cookie = COOKIE_NAME + '=' + lang + ';path=/;max-age=31536000';
    } catch(e) {}
    applyLang(lang);
  }

  function applyLang(lang) {
    const d = dict[lang] || {};
    document.documentElement.lang = lang === 'zh-TW' ? 'zh-TW' : 'en';

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (key && d[key] !== undefined) el.innerHTML = d[key];
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (key && d[key] !== undefined) el.placeholder = d[key];
    });

    document.querySelectorAll('[data-i18n-title]').forEach(el => {
      const key = el.getAttribute('data-i18n-title');
      if (key && d[key] !== undefined) el.title = d[key];
    });

    document.querySelectorAll('[data-i18n-label]').forEach(el => {
      const key = el.getAttribute('data-i18n-label');
      if (key && d[key] !== undefined) el.setAttribute('aria-label', d[key]);
    });

    document.querySelectorAll('[data-i18n-feat]').forEach(el => {
      const fidx = parseInt(el.getAttribute('data-i18n-feat'));
      const ftype = el.getAttribute('data-i18n-type');
      const key = 'feat_' + (fidx + 1) + '_' + ftype;
      if (d[key] !== undefined) el.textContent = d[key];
    });

    document.querySelectorAll('[data-lang-btn]').forEach(btn => {
      const btnLang = btn.getAttribute('data-lang');
      if (btnLang === lang) {
        btn.classList.add('bg-gold', 'text-dark');
        btn.classList.remove('text-text-muted', 'text-gray-300');
      } else {
        btn.classList.remove('bg-gold', 'text-dark');
        btn.classList.add('text-text-muted');
      }
    });

    document.querySelectorAll("[data-lang-content]").forEach(el => {
      const match = el.dataset.langContent === lang;
      if (match) {
        el.classList.remove('hidden');
        el.removeAttribute('style');
      } else {
        el.classList.add('hidden');
        el.style.display = 'none';
      }
    });
  }

  function init() {
    document.querySelectorAll('[data-lang-btn]').forEach(btn => {
      btn.addEventListener('click', function() {
        setLang(btn.getAttribute('data-lang'));
      });
    });
    applyLang(getLang());
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
