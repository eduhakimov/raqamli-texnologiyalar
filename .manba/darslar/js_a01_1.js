
  (function(){
    var w=document.getElementById('a01-kat'); if(!w) return;
    var B=[
      [1,'Sadikova F.S.','Raqamli axborot texnologiyalari','o‘zbek','o‘quv qo‘llanma',2023,'axborot texnologiyalari','Buxoro: «Sadriddin Salim Buxoriy», 288 b.'],
      [2,'Badalxodjayev T.I.','Axborot texnologiyalari','o‘zbek','darslik',2024,'axborot texnologiyalari','Andijon'],
      [3,'Arabbayev A.X.','Texnik tizimlarda axborot texnologiyalari','o‘zbek','o‘quv qo‘llanma',2025,'axborot texnologiyalari','T.: «Universitet», 199 b.'],
      [4,'Murodova G.B.','Ma’lumotlar bazasini boshqarish tizimlari','o‘zbek','o‘quv qo‘llanma',2024,'ma’lumotlar bazasi','Buxoro, 148 b.'],
      [5,'Narzullayeva F.S.','Iqtisodiyotda axborot-kommunikatsion texnologiyalar va tizimlar','o‘zbek','o‘quv qo‘llanma',2023,'iqtisodiyotda AKT','Buxoro: «Durdona»'],
      [6,'Imomova Sh.M.','Iqtisodiyotda axborot-kommunikatsion texnologiyalar va tizimlar','o‘zbek','o‘quv qo‘llanma',2022,'iqtisodiyotda AKT','Buxoro: «Durdona»'],
      [7,'Nechitaylo A.A. va boshq.','Информация и информационная культура','rus','o‘quv qo‘llanma',2024,'axborot texnologiyalari','Samara universiteti, 68 b.'],
      [8,'Vostokin S.V.','Архитектура операционных систем','rus','o‘quv qo‘llanma',2023,'operatsion tizimlar','Samara universiteti, 84 b.'],
      [9,'Agafonov A.A., Belov A.M.','Основы технологий баз данных','rus','o‘quv qo‘llanma',2023,'ma’lumotlar bazasi','Samara universiteti, 304 b.'],
      [10,'Xaritonov A., Djamankulov A.','Компьютерные сети и протоколы передачи данных','rus','o‘quv qo‘llanma',2023,'tarmoqlar','ITMO universiteti, 136 b.'],
      [11,'Roy S., Daniel C., Agrawal M.','Fundamentals of Information Technology','ingliz','ochiq darslik',2023,'axborot texnologiyalari','University of South Florida'],
      [12,'Bolling T. va boshq.','Workplace Software and Skills','ingliz','ochiq darslik',2023,'ofis dasturlari','Houston: OpenStax'],
      [13,'Bentley D.','Current & Emerging Computing Technology','ingliz','ochiq darslik',2022,'axborot texnologiyalari','BCcampus'],
      [14,'Bobojonova M.A.','Python dasturlash tili','o‘zbek','o‘quv qo‘llanma',2023,'dasturlash','Buxoro, 108 b.'],
      [15,'Bo‘ronova G.Yo.','Virtual robototexnika asoslari','o‘zbek','o‘quv qo‘llanma',2023,'robototexnika','Buxoro, 140 b.'],
      [16,'Jmurov D.B., Jukov S.V.','Программно-аппаратные средства защиты информации','rus','o‘quv qo‘llanma',2022,'axborot xavfsizligi','Samara universiteti, 80 b.'],
      [17,'Frické M.','Artificial Intelligence and Librarianship: Notes for Teaching','ingliz','o‘quv qo‘llanma',2024,'sun’iy intellekt','SoftOption, 3-nashr']
    ];
    var M=[
      {n:'1-topshiriq',t:'Ma’lumotlar bazalari mavzusidagi <b>o‘zbek tilidagi</b> o‘quv qo‘llanmani toping (3-ma’ruzaga tayyorgarlik uchun).',id:4},
      {n:'2-topshiriq',t:'<b>Ingliz tilidagi</b> ochiq darsliklardan ofis dasturlari (Word, Excel) bo‘yicha qo‘llanmani toping.',id:12},
      {n:'3-topshiriq',t:'Sun’iy intellektning kutubxona ishidagi o‘rni haqidagi <b>eng yangi</b> manbani toping (18-ma’ruza uchun).',id:17},
      {n:'4-topshiriq',t:'<b>Rus tilidagi</b>, axborotni himoyalash vositalariga oid qo‘llanmani toping (15-ma’ruza uchun).',id:16}
    ];
    var cur=0, done={}, COL={'o‘zbek':'#99F6E4','rus':'#C4B5FD','ingliz':'#FDE68A'};
    var ms=w.querySelector('.a01-ms'), task=w.querySelector('.a01-task'), res=w.querySelector('.a01-r'), fb=w.querySelector('.a01-fb');
    M.forEach(function(m,i){ var b=document.createElement('button'); b.type='button'; b.textContent=m.n; b.addEventListener('click',function(){ cur=i; ui(); }); ms.appendChild(b); });
    function ui(){ [].forEach.call(ms.children,function(b,i){ b.className=(i===cur?'on':'')+(done[i]?' done':''); }); task.innerHTML='🎯 '+M[cur].t; fb.textContent=''; }
    function v(s){ return w.querySelector(s).value; }
    function norm(s){ return s.toLowerCase().replace(/[‘’ʻʼ`']/g,"'"); }
    function render(){
      var q=norm(v('.k-q').trim()), t=v('.k-t'), y=v('.k-y'), a=+v('.k-a'), m=v('.k-m');
      var R=B.filter(function(b){ return (!q || norm(b[1]+' '+b[2]).indexOf(q)>=0) && (!t||b[3]===t) && (!y||b[4]===y) && (!a||b[5]>=a) && (!m||b[6]===m); });
      res.innerHTML='';
      R.forEach(function(b){ var d=document.createElement('div'); d.className='a01-it'; d.innerHTML='<span class="a01-cv" style="background:'+COL[b[3]]+'">📘</span><span><b>'+b[2]+'</b><small>'+b[1]+' · '+b[5]+' · '+b[4]+' · '+b[3]+' tili · '+b[7]+'</small></span><button class="btn sm" type="button">✔ Shu manba</button>'; d.querySelector('button').addEventListener('click',function(){ pick(b); }); res.appendChild(d); });
      w.querySelector('.k-n').textContent='Katalogda topildi: '+R.length+' ta';
    }
    function pick(b){
      if(b[0]===M[cur].id){ done[cur]=1; fb.innerHTML='✅ <b>To‘g‘ri!</b> Bibliografik tavsif: '+b[1]+' '+b[2]+'. – '+b[7]+', '+b[5]+'.'; var n=Object.keys(done).length; if(window.KG&&window.KG.setScore) window.KG.setScore('a01-kat',n,M.length,'Elektron katalog'); ui(); fb.innerHTML='✅ <b>To‘g‘ri!</b> Bibliografik tavsif: '+b[1]+' '+b[2]+'. – '+b[7]+', '+b[5]+'.'; }
      else fb.innerHTML='❌ Bu manba topshiriq shartiga mos emas. Shartni qayta o‘qing: til, tur, yil va mavzu filtrlarini tekshiring.';
    }
    ['.k-q','.k-t','.k-y','.k-a','.k-m'].forEach(function(s){ w.querySelector(s).addEventListener('input',render); w.querySelector(s).addEventListener('change',render); });
    ui(); render();
  })();
  