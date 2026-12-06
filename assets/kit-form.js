// 擺攤週報表單：用 AJAX 送到 Kit，留在原頁顯示結果
document.querySelectorAll('form.newsletter-form').forEach(function (form) {
  form.removeAttribute('target');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var btn = form.querySelector('button[type="submit"]');
    var note = form.querySelector('.form-disclaimer');
    var label = btn.textContent;
    btn.disabled = true;
    btn.textContent = '送出中…';
    fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (j.status === 'quarantined' && j.url) { window.location.href = j.url; return; }
        if (j.status !== 'success') throw new Error('kit');
        form.querySelector('.form-row').style.display = 'none';
        note.style.fontSize = '1rem';
        note.style.color = '#fff';
        note.textContent = '訂閱成功！請到信箱收確認信，點「確認訂閱並下載指南」就能下載 30 頁避坑指南。沒看到的話，請查一下垃圾郵件或促銷內容。';
        if (window.gtag) gtag('event', 'newsletter_signup');
      })
      .catch(function () {
        btn.disabled = false;
        btn.textContent = label;
        note.textContent = '送出失敗，請確認 email 後再試一次。';
      });
  });
});
