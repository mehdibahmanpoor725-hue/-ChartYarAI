const fileInput = document.querySelector('#chartFile');
const preview = document.querySelector('#preview');
const analyze = document.querySelector('#analyze');
const status = document.querySelector('#status');
const output = document.querySelector('#output');
let selectedFile = null;

fileInput.addEventListener('change', () => {
  selectedFile = fileInput.files?.[0] || null;
  if (!selectedFile) return;
  preview.src = URL.createObjectURL(selectedFile);
  preview.hidden = false;
  analyze.disabled = false;
  status.textContent = 'تصویر آماده است. برای تحلیل آنلاین، اتصال امن هوش مصنوعی باید تنظیم شود.';
  output.textContent = '';
});

analyze.addEventListener('click', async () => {
  if (!selectedFile) return;
  const endpoint = localStorage.getItem('CHARTYAR_API_ENDPOINT');
  if (!endpoint) {
    status.textContent = 'اتصال هوش مصنوعی هنوز تنظیم نشده است.';
    output.textContent = 'این نسخه، پوسته اولیه و قابل ساخت اندروید است. برای فعال شدن تحلیل واقعی باید یک سرور امن به آن وصل شود. کلید API را داخل برنامه قرار نده؛ این کار می‌تواند باعث سرقت کلید شود.';
    return;
  }
  analyze.disabled = true;
  status.textContent = 'در حال ارسال تصویر برای تحلیل…';
  output.textContent = '';
  try {
    const form = new FormData();
    form.append('image', selectedFile);
    form.append('market', document.querySelector('#market').value);
    form.append('symbol', document.querySelector('#symbol').value);
    const response = await fetch(endpoint, { method: 'POST', body: form });
    if (!response.ok) throw new Error(`خطای سرور: ${response.status}`);
    const data = await response.json();
    status.textContent = 'تحلیل دریافت شد';
    output.textContent = data.analysis || data.result || JSON.stringify(data, null, 2);
  } catch (e) {
    status.textContent = 'اتصال ناموفق بود';
    output.textContent = e.message;
  } finally {
    analyze.disabled = false;
  }
});