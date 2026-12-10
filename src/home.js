function enhanceHome(root) {
  const form = root.querySelector('#login > #f_login');
  if (!form || form.querySelector('.br-entry-field-label')) return;

  // Keep the forum's form and controls in place so its login handlers still own submission.
  const login = form.parentElement;
  if (!login.querySelector('.br-entry-heading')) {
    const heading = document.createElement('h1');
    heading.className = 'br-entry-heading';
    heading.textContent = '北邮人论坛';
    login.prepend(heading);
  }

  const fields = [
    ['input[name="id"]', 'br-entry-user', '用户名'],
    ['input[name="passwd"]', 'br-entry-password', '密码'],
    ['select[name="mode"]', 'br-entry-mode', '访问方式'],
    ['select[name="CookieDate"]', 'br-entry-session', '登录状态']
  ];

  for (const [selector, fallbackId, caption] of fields) {
    const field = form.querySelector(selector);
    if (!field || field.labels?.length) continue;
    if (!field.id) field.id = fallbackId;
    const label = document.createElement('label');
    label.className = 'br-entry-field-label';
    label.htmlFor = field.id;
    label.textContent = caption;
    form.insertBefore(label, field);
  }
}
