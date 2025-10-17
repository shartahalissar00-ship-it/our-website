
function isEnglishLettersNoSpaces(str){
    return /^[A-Za-z]+$/.test(str);
  }
  
  
  function saveApp(app){
    const list = JSON.parse(localStorage.getItem('ai_apps') || '[]');
    list.push(app);
    localStorage.setItem('ai_apps', JSON.stringify(list));
  }
  

  function loadApps(){
    return JSON.parse(localStorage.getItem('ai_apps') || '[]');
  }
  
  
  function resetForm(form){
    form.reset();
  }
  
  
  function validateAppForm(form){
    const name = form.app_name.value.trim();
    const company = form.company.value.trim();
    const url = form.website.value.trim();
    const category = form.category.value;
  
    if(!name || !isEnglishLettersNoSpaces(name)){
      alert('يجب إدخال اسم التطبيق بأحرف إنجليزية فقط وبدون فراغات');
      form.app_name.focus();
      return false;
    }
    if(!company || !isEnglishLettersNoSpaces(company)){
      alert('يجب إدخال اسم الشركة المصنِّعة بأحرف إنجليزية فقط وبدون فراغات');
      form.company.focus();
      return false;
    }
    if(!url){
      alert('أدخل رابط الموقع الإلكتروني (URL)');
      form.website.focus();
      return false;
    }
    
    try{ new URL(url); }catch(e){ alert('الرابط غير صالح'); form.website.focus(); return false; }
    if(!category){ alert('اختر مجال الاستخدام'); form.category.focus(); return false; }
    return true;
  }
  
  
  function handleAddAppSubmit(event){
    event.preventDefault();
    const form = event.target;
    if(!validateAppForm(form)) return;
  
    const app = {
      name: form.app_name.value.trim(),
      company: form.company.value.trim(),
      website: form.website.value.trim(),
      free: form.free.value,
      category: form.category.value,
      shortDesc: form.short_desc.value.trim(),
      logo: form.logo_url.value.trim(),
      media: form.media_url.value.trim(),
      createdAt: new Date().toISOString()
    };
  
    saveApp(app);
    window.location.href = 'apps.html';
  }
  
  function renderAppsTable(containerSelector){
    const apps = loadApps();
    const container = document.querySelector(containerSelector);
    if(!container) return;
    if(apps.length === 0){ container.innerHTML = '<div class="empty">لا توجد تطبيقات حتى الآن.</div>'; return; }
  
    let html = `<table class="table"><thead><tr><th>اختيار</th><th>مجاني/غير مجاني</th><th>مجال الاستخدام</th><th>اسم الشركة المطورة</th><th>اسم التطبيق</th><th>عرض التفاصيل</th></tr></thead><tbody>`;
    apps.forEach((a,idx)=>{
      html += <tr>+
              <td><input type="radio" name="selected" value="${idx}"></td>+
              <td>${a.free === 'yes' ? 'مجاني' : 'مدفوع'}</td>+
              <td>${escapeHtml(a.category)}</td>+
              <td>${escapeHtml(a.company)}</td>+
              <td>${escapeHtml(a.name)}</td>+
              <td><button type="button" class="button secondary" onclick="toggleDetails(${idx})">إظهار/إخفاء التفاصيل</button></td>+
              </tr>;
    });
    html += '</tbody></table>';
    html += '<div id="details-area"></div>';
    container.innerHTML = html;
  }
  
  
  function escapeHtml(text){
    if(!text) return '';
    return text.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  }

  function toggleDetails(index){
    const apps = loadApps();
    const a = apps[index];
    const area = document.getElementById('details-area');
    if(!area) return;
    
    if(area.dataset.shown === String(index)){
      area.innerHTML = '';
      delete area.dataset.shown;
      return;
    }
    
    area.dataset.shown = index;}