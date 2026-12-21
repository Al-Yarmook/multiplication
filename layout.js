// layout.js - الرأس والتذييل الموحدان لمنصة فرسان جدول الضرب
// أي تعديل على اسم المنصة أو التذييل أو تنسيقهما يتم هنا فقط،
// وينعكس تلقائياً على جميع الصفحات التي تستدعي هذا الملف.
(function () {
    var PLATFORM_NAME = '⚔️ منصة فرسان جدول الضرب';
    var HOME_PAGE = 'index.html';
    var FOOTER_TEXT = 'إعداد أ. صادق القلعاوي | مدرسة اليرموك الابتدائية للبنين 🏫✨';

    // نفس ثيم المنصة السابق: خط Cairo، اللون الأساسي الوردي، خلفية بيضاء
    var style = document.createElement('style');
    style.textContent = [
        'body { padding-top: 84px !important; padding-bottom: 64px !important; box-sizing: border-box; }',
        'body.site-has-subtitle { padding-top: 118px !important; }',
        '.game-container { height: calc(100vh - 148px) !important; min-height: 0 !important; }',
        '@media print { .site-header, .site-footer { display: none !important; } body { padding-top: 0 !important; padding-bottom: 0 !important; } }',
        '.site-header {',
        '    display: block; margin: 0; border-radius: 0; border-top: none;',
        '    position: fixed; top: 0; left: 0; width: 100%;',
        '    background: #ffffff; padding: 15px 20px;',
        '    box-shadow: 0 4px 15px rgba(0,0,0,0.08);',
        '    border-bottom: 5px solid var(--primary, #d81b60);',
        '    z-index: 1000; text-align: center;',
        "    font-family: 'Cairo', sans-serif;",
        '}',
        '.site-header a { text-decoration: none; }',
        '.site-header h1 {',
        '    color: var(--primary, #d81b60); font-size: 22px;',
        '    font-weight: 900; margin-bottom: 2px;',
        '}',
        '.site-header p { color: #64748b; font-size: 12px; margin: 0; }',
        '.site-footer {',
        '    margin: 0;',
        '    position: fixed !important; bottom: 0 !important; left: 0; right: 0; width: 100%;',
        '    text-align: center; padding: 12px; font-size: 13px;',
        '    color: #ffffff; border-top: 3px solid var(--primary-hover, #ad1457);',
        '    background: var(--primary, #d81b60); font-weight: bold; z-index: 9999;',
        '    box-shadow: 0 -2px 10px rgba(216,27,96,0.35);',
        "    font-family: 'Cairo', sans-serif;",
        '}'
    ].join('\n');
    document.head.appendChild(style);

    // الرأس الموحد: اسم المنصة رابطاً إلى الصفحة الرئيسية،
    // مع نص فرعي اختياري تحدده كل صفحة عبر data-subtitle
    var headerSlot = document.getElementById('site-header');
    if (headerSlot) {
        var subtitle = headerSlot.getAttribute('data-subtitle') || '';
        if (subtitle) document.body.classList.add('site-has-subtitle');
        headerSlot.innerHTML =
            '<header class="site-header">' +
                '<a href="' + HOME_PAGE + '" title="العودة للصفحة الرئيسية">' +
                    '<h1>' + PLATFORM_NAME + '</h1>' +
                '</a>' +
                (subtitle ? '<p id="headerSubtext">' + subtitle + '</p>' : '') +
            '</header>';
    }

    // التذييل الموحد: يضاف تلقائياً في نهاية الصفحة
    function addFooter() {
        if (document.querySelector('.site-footer')) return;
        var footer = document.createElement('footer');
        footer.className = 'site-footer author-footer';
        footer.textContent = FOOTER_TEXT;
        document.body.appendChild(footer);
    }
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', addFooter);
    } else {
        addFooter();
    }
})();
