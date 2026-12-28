/* Shared, privacy-preserving portfolio assistant. No API keys, tracking or network requests. */
(function () {
  'use strict';
  const topics = [
    {key:'documents',label:'Résumé and CV downloads',link:'documents',patterns:[/\b(resume|résumé|cv|curriculum vitae|download\w*)\b/i],answer:'You can download Surafel’s updated one-page professional résumé and two-page curriculum vitae as PDFs. Both include his current ICT leadership role, academic background and technical expertise. Use the download buttons on the portfolio.'},
    {key:'contact',label:'Contact Surafel',link:'contact',patterns:[/\b(contact|email|mail|phone|telephone|call|reach|linkedin|github|message|hire|freelance|collaborat\w*)\b/i],answer:'You can contact Surafel at suraatte@gmail.com or +251 964 589 077. For professional opportunities, use the contact form or LinkedIn: linkedin.com/in/surafel-tariku-81b0ab252.'},
    {key:'patient',label:'Patient engagement app',link:'projects',patterns:[/patient.*(app|engagement|appointment|record)|hospital.*app|appointment booking|medical record|\b(ui\/?ux|sole developer)\b/i],answer:'Surafel independently designed and developed the complete Kadisco General Hospital patient engagement mobile application, including UI/UX, appointment booking, medical record access and notifications.'},
    {key:'research',label:'Research interests',link:'education',patterns:[/\b(research|academic interest|machine learning|artificial intelligence|explainable ai|data science|predictive|ml|ai|data engineering|data analysis)\b/i],answer:'His research interests are Data engineering, AI, ML, Data Analysis, Data Science & intelligent healthcare systems. He is interested in scalable data pipelines, healthcare data interoperability, predictive analytics and explainable AI for reliable decision support in resource-constrained environments.'},
    {key:'education',label:'Education and GPA',link:'education',patterns:[/\b(education|degree|gpa|cgpa|university|haramaya|bachelor|graduat\w*|academic background)\b/i],answer:'Surafel earned a BSc in Software Engineering from Haramaya University (September 2019 – July 2024) with a 3.97/4.00 cumulative GPA. He won first place in a Fundamental Distributed System course project competition in 2022.'},
    {key:'certificates',label:'Training and certificates',link:'education',patterns:[/\b(certificate\w*|certification\w*|training|cisco|hcia|huawei)\b/i],answer:'His training includes Cisco Introduction to Cybersecurity, Huawei HCIA-Storage and HCIA-Cloud Service courses, Database Security for Cyber Professionals, and Dereja Employability Skills and Job Readiness.'},
    {key:'leadership',label:'Leadership experience',link:'experience',patterns:[/\b(leadership|leader|management style|mentoring|mentor|team management|team leadership|ict head)\b/i],answer:'As Senior Developer & ICT Head at Kadisco General Hospital since June 2026, Surafel leads software development and ICT operations, coordinates the ICT team, prioritizes work, supports staff development and collaborates with clinical, finance and administrative departments.'},
    {key:'healthcare',label:'Healthcare systems',link:'projects',patterns:[/\b(hmis|lis|pacs|healthcare|laboratory|radiology|clinical|pharmacy|erpnext|erp)\b/i],answer:'Surafel works with HMIS, LIS (Laboratory Information Systems), PACS (Picture Archiving and Communication Systems), ERPNext, clinical systems integration, pharmacy workflows, and hospital information systems.'},
    {key:'infra',label:'ICT infrastructure',link:'skills',patterns:[/\b(infrastructure|server\w*|vmware|virtualization|zabbix|meshcentral|wazuh|active directory|network\w*|backup\w*|siem|cybersecurity|security monitoring)\b/i],answer:'His ICT infrastructure skills include server installation, configuration and management, VMware virtualization, networking, Active Directory, Zabbix infrastructure monitoring, MeshCentral remote endpoint management, Wazuh security monitoring and backups. His self-assessed ICT infrastructure proficiency is 90%.'},
    {key:'analytics',label:'Data analytics',link:'skills',patterns:[/\b(sql|metabase|superset|database\w*|dashboard\w*|analytics|mis|postgresql|mongodb|xampp)\b/i],answer:'He builds MIS reports and executive dashboards with SQL, Metabase and Apache Superset. His database skills include PostgreSQL, MongoDB and XAMPP, with a self-assessed database proficiency of 75%.'},
    {key:'skills',label:'Technical skills',link:'skills',patterns:[/\b(skills?|technolog\w*|stack|programming|frontend|front end|backend|back end|flutter|django|node|javascript|php|wordpress|cms|python|developer tools|mobile|web development|proficiency|rating)\b/i],answer:'His technical skills cover front-end development (90%), back-end development (90%), ICT infrastructure (90%), Flutter/mobile development (80%), development tools (80%), database management (75%) and WordPress/CMS (55%). He also works with healthcare systems, data analytics, cybersecurity and ICT leadership. Ratings are self-assessed.'},
    {key:'experience',label:'Professional experience',link:'experience',patterns:[/\b(experience|career|job|role|position|work|employment|kadisco|employer|intern|ssgi|administrator)\b/i],answer:'Surafel is Senior Developer & ICT Head at Kadisco General Hospital (June 2026–present). Previously, he was System and Network Administrator there (August 2024–May 2026) and Software Engineer Intern at the Space Science and Geospatial Institute (April–July 2023).'},
    {key:'projects',label:'Projects',link:'projects',patterns:[/\b(project\w*|portfolio|satellite|catalogue|agricultural|plagiarism|navigation|resource center)\b/i],answer:'His notable projects and focus areas include the hospital patient engagement app (sole designer and developer), HMIS/LIS/PACS integration, ERPNext, executive dashboards, VMware, Zabbix, MeshCentral, Wazuh, the Satellite Image Catalogue, agricultural machinery rental platform, plagiarism detection, navigation app and resource center management system.'},
    {key:'facts',label:'Career highlights',link:'facts',patterns:[/\b(client\w*|hour\w*|facts|milestone\w*|achievement\w*|how many|statistics|team collaborations)\b/i],answer:'His portfolio lists 8 happy clients, 15 completed projects, 4,000+ coding hours and work with 4 different teams, along with a 3.97 CGPA.'},
    {key:'languages',label:'Languages',link:'education',patterns:[/\b(language\w*|amharic|afaan oromo|oromiffa|english)\b/i],answer:'Surafel speaks Amharic, Afaan Oromo and English.'},
    {key:'testimonials',label:'Testimonials',link:'testimonials',patterns:[/\b(testimonial\w*|recommendation\w*|review\w*|reference\w*)\b/i],answer:'His portfolio includes testimonials from Ismael Khalifa, Bereket Teketel, Gizachew B, Abubeker and Yosef Ayalew. You can read them in the Testimonials section.'},
    {key:'about',label:'About Surafel',link:'about',patterns:[/\b(surafel|who|about|introduce|background|bio|name|location|ethiopia|addis)\b/i],answer:'Surafel Tariku Fanta is a software engineer and Senior Developer & ICT Head in Addis Ababa, Ethiopia. He specializes in healthcare information systems, software development, enterprise ICT infrastructure, data analytics, and team leadership.'}
  ];
  function answer(question) {
    const q=String(question||'').trim().slice(0,350);
    if (!q) return {text:'Ask me about Surafel’s work, skills, education, projects or contact details.',links:[]};
    if (/^(hi|hello|hey|good (morning|afternoon|evening))[!.\s]*$/i.test(q)) return {text:'Hello! I’m Surafel’s portfolio assistant. What would you like to know about his experience, education, skills or projects?',links:[]};
    if (/^(thanks|thank you|thank you so much)[!.\s]*$/i.test(q)) return {text:'You’re welcome! Feel free to ask another portfolio question.',links:[]};
    const matched=topics.filter(t=>t.patterns.some(p=>p.test(q)));
    if (!matched.length) return {text:'I don’t have information about that in Surafel’s public portfolio. Try asking about his projects, technical skills, professional experience, education or research interests, or contact him directly.',links:[{label:'Contact Surafel',link:'contact'}]};
    // Specific topics take priority over generic portfolio terms; combine two explicit topics.
    const specific=matched.filter(t=>!['about','experience','projects','skills'].includes(t.key));
    const chosen=(specific.length?specific:matched).slice(0,2);
    return {text:chosen.map(x=>x.answer).join('\n\n'),links:chosen.map(x=>({label:'View '+x.label.toLowerCase(),link:x.link}))};
  }
  if (typeof module !== 'undefined' && module.exports) module.exports={answer,topics};
  if (typeof document === 'undefined') return;
  const classic=!!document.querySelector('#hero') && !!document.querySelector('#resume');
  const anchors={projects:classic?'portfolio':'projects',experience:classic?'resume':'experience',education:classic?'resume':'education'};
  function init(){
    if(document.querySelector('#st-portfolio-assistant'))return;
    const host=document.createElement('div');host.id='st-portfolio-assistant';document.body.append(host);
    const root=host.attachShadow({mode:'open'});
    root.innerHTML=`<style>
      :host{all:initial;position:fixed;right:18px;bottom:${classic?'70px':'20px'};z-index:12000;font-family:system-ui,-apple-system,"Segoe UI",Arial,sans-serif;color:#173b6c}
      *{box-sizing:border-box}button,input{font:inherit}button{cursor:pointer}button:focus-visible,input:focus-visible,a:focus-visible{outline:3px solid #149ddd;outline-offset:3px}
      .launch{display:flex;align-items:center;gap:9px;border:0;border-radius:999px;background:#0879b0;color:#fff;font-size:14px;font-weight:750;padding:14px 19px;box-shadow:0 8px 25px #040b1440;min-height:48px}
      .launch:hover{background:#075e90}.launch svg{width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:1.9px}
      .panel{position:absolute;right:0;bottom:62px;width:min(370px,calc(100vw - 32px));height:min(570px,calc(100dvh - 105px));background:#fff;border:1px solid #dce5ef;border-radius:17px;overflow:hidden;display:flex;flex-direction:column;box-shadow:0 16px 55px #040b1440}
      .panel[hidden]{display:none}.header{background:#040b14;color:white;display:flex;align-items:center;padding:17px 15px;gap:10px;flex:none}
      .avatar{width:39px;height:39px;border-radius:12px;background:#149ddd;color:white;display:grid;place-items:center;font-weight:800;letter-spacing:-.04em}
      .headcopy{flex:1;min-width:0}.title{font-weight:750;font-size:15px;line-height:1.25}.sub{font-size:11px;color:#c6d6e8;margin-top:4px}
      .close{border:0;background:#24405a;color:white;width:32px;height:32px;border-radius:8px;display:grid;place-items:center;font-size:23px;line-height:1}
      .history{overflow:auto;flex:1;min-height:65px;padding:15px 13px;display:flex;flex-direction:column;gap:12px;background:#f3f7fc;scroll-behavior:smooth}
      .bubble{align-self:flex-start;max-width:94%;background:#fff;border:1px solid #dce5ef;border-radius:4px 13px 13px 13px;padding:10px 12px;font-size:13px;line-height:1.55;white-space:pre-wrap;overflow-wrap:anywhere;color:#233959}
      .bubble.user{align-self:flex-end;background:#0879b0;color:#fff;border:0;border-radius:13px 4px 13px 13px}
      .source{display:block;margin-top:8px;color:#056d9e;font-size:12px;font-weight:650;text-decoration:underline;text-underline-offset:2px}
      .quick{display:flex;flex-wrap:wrap;gap:6px;padding:10px 12px;background:white;border-top:1px solid #e3eaf2;flex:none}
      .quick button{background:#f3f7fc;color:#173b6c;border:1px solid #dce5ef;border-radius:999px;font-size:11px;font-weight:650;padding:6px 9px}
      .quick button:hover{background:#dceffa}
      form{padding:10px 12px;display:flex;gap:8px;background:white;border-top:1px solid #e3eaf2;flex:none}
      input{width:100%;min-width:0;border:1px solid #c6d6e8;color:#173b6c;border-radius:9px;padding:10px 11px;font-size:13px;background:#fff}
      .send{background:#0879b0;color:#fff;border:0;border-radius:9px;padding:9px 13px;font-size:13px;font-weight:700}.send:hover{background:#075e90}
      .note{font-size:10px;color:#526174;background:#fff;padding:0 12px 11px;text-align:center;flex:none}
      @media(max-width:480px){:host{right:12px;bottom:${classic?'62px':'14px'}}.panel{width:min(370px,calc(100vw - 24px));height:min(555px,calc(100dvh - ${classic?'144px':'100px'}))}.launch{padding:12px 15px}.history{padding:12px 10px}.quick{padding:8px 10px}}
      @media print{:host{display:none}}
    </style>
    <button class="launch" type="button" aria-expanded="false" aria-controls="chat-panel"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11.5a8 8 0 0 1-8.5 8L4 21l1.5-5A8 8 0 1 1 20 11.5Z"/><path d="M8 11h8M8 14h5"/></svg>Ask Surafel</button>
    <section class="panel" id="chat-panel" aria-labelledby="chat-title" hidden><div class="header"><span class="avatar" aria-hidden="true">ST.</span><div class="headcopy"><div class="title" id="chat-title">Surafel’s Portfolio Assistant</div><div class="sub">Explore his experience and skills</div></div><button type="button" class="close" aria-label="Close chat">×</button></div>
    <div class="history" role="log" aria-label="Conversation" aria-live="polite" aria-relevant="additions"></div>
    <div class="quick" aria-label="Suggested questions"></div><form><input maxlength="350" aria-label="Your question" placeholder="Ask a question…" autocomplete="off" required><button type="submit" class="send">Send</button></form>
    <div class="note">Portfolio information only · No messages are sent or stored.</div></section>`;
    const panel=root.querySelector('.panel'),launcher=root.querySelector('.launch'),close=root.querySelector('.close'),history=root.querySelector('.history'),input=root.querySelector('input'),quick=root.querySelector('.quick');
    function append(text,user,links=[]){
      const bubble=document.createElement('div');bubble.className='bubble'+(user?' user':'');bubble.textContent=text;
      for(const item of links){const id=anchors[item.link]||item.link;if(!document.getElementById(id))continue;const a=document.createElement('a');a.className='source';a.href='#'+id;a.textContent=item.label+' ↗';a.addEventListener('click',()=>{setOpen(false,false)});bubble.append(a)}
      history.append(bubble);history.scrollTop=history.scrollHeight;
    }
    function ask(q){q=String(q||'').trim();if(!q)return;append(q,true);input.value='';const result=answer(q);append(result.text,false,result.links)}
    function setOpen(open,focus=true){panel.hidden=!open;launcher.setAttribute('aria-expanded',String(open));if(focus)(open?input:launcher).focus()}
    append('Hi! I’m Surafel’s portfolio assistant. Ask me about his work, technical skills, education, research or how to contact him.',false);
    ['Current role','ICT infrastructure','Patient engagement app','Research interests','Education and GPA','Contact Surafel'].forEach(q=>{const b=document.createElement('button');b.type='button';b.textContent=q;b.addEventListener('click',()=>ask(q));quick.append(b)});
    launcher.addEventListener('click',()=>setOpen(panel.hidden));close.addEventListener('click',()=>setOpen(false));root.querySelector('form').addEventListener('submit',e=>{e.preventDefault();ask(input.value);input.focus()});
    root.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){e.preventDefault();setOpen(false)}});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
