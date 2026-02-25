'use strict';

// STATE
const State = {
  user: null, devices: [], dashPeriod: 'week', analyticsPeriod: 'week',
  challenges: [], settings: {}, leaderboard: [], searchIndex: [],
  init() {
    const u = localStorage.getItem('cleaen_user'); if (u) this.user = JSON.parse(u);
    const d = localStorage.getItem('cleaen_devices'); if (d) this.devices = JSON.parse(d); else this.devices = defaultDevices();
    const s = localStorage.getItem('cleaen_settings'); if (s) this.settings = JSON.parse(s); else this.settings = defaultSettings();
    this.challenges = defaultChallenges(); this.leaderboard = defaultLeaderboard(); this.buildSearchIndex();
  },
  save() {
    if (this.user) localStorage.setItem('cleaen_user', JSON.stringify(this.user));
    localStorage.setItem('cleaen_devices', JSON.stringify(this.devices));
    localStorage.setItem('cleaen_settings', JSON.stringify(this.settings));
  },
  buildSearchIndex() {
    this.searchIndex = [
      { label:'Dashboard', icon:'🏠', page:'dashboard', keywords:'home energy usage overview stats' },
      { label:'Analytics', icon:'📊', page:'analytics', keywords:'charts graphs data trends weekly monthly' },
      { label:'Devices', icon:'💡', page:'devices', keywords:'appliances lights smart home manage' },
      { label:'Challenges', icon:'🏆', page:'challenges', keywords:'goals achievements rewards points' },
      { label:'Leaderboard', icon:'🥇', page:'leaderboard', keywords:'rankings score compare community' },
      { label:'Settings', icon:'⚙️', page:'settings', keywords:'profile account notifications security billing' },
      { label:'Energy Score', icon:'⚡', page:'dashboard', keywords:'cleaen score efficiency rating' },
      { label:'Eco Mode', icon:'🌿', page:'dashboard', keywords:'eco green save energy reduce' },
      { label:'Weather Impact', icon:'🌤️', page:'dashboard', keywords:'solar weather temperature forecast' },
      ...this.devices.map(d => ({ label: d.name, icon: d.icon, page: 'devices', keywords: d.room + ' ' + d.name + ' ' + d.category }))
    ];
  }
};

function defaultDevices() {
  return [
    { id:1, name:'Living Room AC', icon:'❄️', room:'Living Room', on:true, locked:false, usage:2.4, limit:5.0, category:'climate' },
    { id:2, name:'Smart TV', icon:'📺', room:'Living Room', on:true, locked:false, usage:0.3, limit:2.0, category:'entertainment' },
    { id:3, name:'Kitchen Fridge', icon:'🧊', room:'Kitchen', on:true, locked:true, usage:1.8, limit:3.0, category:'appliance' },
    { id:4, name:'Washing Machine', icon:'🫧', room:'Laundry', on:false, locked:false, usage:0.0, limit:4.0, category:'appliance' },
    { id:5, name:'Bedroom Lights', icon:'💡', room:'Bedroom', on:true, locked:false, usage:0.1, limit:1.0, category:'lighting' },
    { id:6, name:'Office PC', icon:'🖥️', room:'Office', on:true, locked:false, usage:0.6, limit:2.5, category:'entertainment' },
    { id:7, name:'EV Charger', icon:'🔋', room:'Garage', on:false, locked:false, usage:0.0, limit:11.0, category:'transport' },
    { id:8, name:'Water Heater', icon:'🚿', room:'Bathroom', on:true, locked:false, usage:3.2, limit:6.0, category:'climate' },
    { id:9, name:'Garden Lights', icon:'🌿', room:'Exterior', on:true, locked:false, usage:0.2, limit:1.5, category:'lighting' },
    { id:10, name:'Smart Oven', icon:'🍳', room:'Kitchen', on:false, locked:false, usage:0.0, limit:5.0, category:'appliance' },
  ];
}

function defaultSettings() {
  return {
    notifications: { email:true, push:true, weekly:true, alerts:true },
    privacy: { shareData:false, analytics:true },
    preferences: { ecoMode:false, darkMode:true, units:'kwh', currency:'USD' },
    alerts: { highUsage:true, threshold:80, tips:true }
  };
}

function defaultChallenges() {
  return [
    { id:1, title:'Peak Saver', desc:'Reduce peak-hour consumption by 20% for 7 days straight.', icon:'⚡', color:'#22c55e', progress:65, target:7, current:4.5, unit:'days', reward:500, deadline:'5 days left', category:'daily', joined:true },
    { id:2, title:'Solar Champion', desc:'Generate 50 kWh of solar energy this month and track every watt.', icon:'☀️', color:'#f59e0b', progress:40, target:50, current:20, unit:'kWh', reward:1200, deadline:'18 days left', category:'monthly', joined:true },
    { id:3, title:'Night Owl Buster', desc:'Keep nighttime energy under 0.5 kWh for 14 consecutive nights.', icon:'🦉', color:'#3b82f6', progress:28, target:14, current:4, unit:'nights', reward:800, deadline:'10 days left', category:'weekly', joined:false },
    { id:4, title:'Zero Idle', desc:'Eliminate standby power waste across all devices for a full week.', icon:'🔌', color:'#8b5cf6', progress:80, target:7, current:5.6, unit:'days', reward:600, deadline:'2 days left', category:'weekly', joined:true },
    { id:5, title:'Green Streak', desc:'Maintain a Cleaen Score above 85 for 30 consecutive days.', icon:'🌿', color:'#22c55e', progress:53, target:30, current:16, unit:'days', reward:2000, deadline:'14 days left', category:'monthly', joined:false },
    { id:6, title:'Device Master', desc:'Turn off all non-essential devices every night for a week.', icon:'💡', color:'#ec4899', progress:14, target:7, current:1, unit:'nights', reward:400, deadline:'6 days left', category:'weekly', joined:false },
  ];
}

function defaultLeaderboard() {
  return [
    { rank:1, name:'Aria Chen', location:'Singapore', score:9840, badge:'🏆', change:0, avatar:'AC' },
    { rank:2, name:'Marco Reyes', location:'Barcelona', score:9720, badge:'🌟', change:2, avatar:'MR' },
    { rank:3, name:'Sarah Kimura', location:'Tokyo', score:9650, badge:'⚡', change:-1, avatar:'SK' },
    { rank:4, name:'Liam Okafor', location:'Lagos', score:9580, badge:'🌿', change:1, avatar:'LO' },
    { rank:5, name:'Nina Petrova', location:'Berlin', score:9420, badge:'🔋', change:-1, avatar:'NP' },
    { rank:6, name:'Kai Nakamura', location:'Osaka', score:9300, badge:'☀️', change:3, avatar:'KN' },
    { rank:7, name:'You', location:'Your City', score:8742, badge:'🏅', change:4, avatar:'??' },
    { rank:8, name:'Elena Vasquez', location:'Mexico City', score:8640, badge:'', change:-2, avatar:'EV' },
    { rank:9, name:'Omar Al-Rashid', location:'Dubai', score:8590, badge:'', change:0, avatar:'OA' },
    { rank:10, name:'Priya Sharma', location:'Mumbai', score:8450, badge:'', change:-1, avatar:'PS' },
  ];
}

// ROUTER
const Router = {
  history: [],
  go(pageId, skipHistory=false) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    const target = document.getElementById('page-' + pageId);
    if (!target) return;
    if (!skipHistory) this.history.push(pageId);
    target.classList.add('active');
    document.querySelectorAll('[data-page]').forEach(el => el.classList.toggle('active', el.dataset.page === pageId));
    document.querySelectorAll('.sidebar-item[data-page]').forEach(el => el.classList.toggle('active', el.dataset.page === pageId));
    Pages[pageId]?.init?.();
    window.scrollTo(0, 0);
    target.style.opacity = 0;
    requestAnimationFrame(() => { target.style.transition = 'opacity 0.3s ease'; target.style.opacity = 1; });
  },
  back() {
    if (this.history.length > 1) { this.history.pop(); this.go(this.history[this.history.length-1], true); }
    else this.go('dashboard');
  }
};

// TOAST
function toast(title, msg='', type='success') {
  const icons = { success:'✅', error:'❌', warning:'⚠️', info:'ℹ️' };
  const c = document.getElementById('toast-container'); if (!c) return;
  const el = document.createElement('div');
  el.className = `toast toast-${type}`;
  el.innerHTML = `<span class="toast-icon">${icons[type]||'ℹ️'}</span><div class="toast-content"><div class="toast-title">${title}</div>${msg?`<div class="toast-msg">${msg}</div>`:''}</div>`;
  c.appendChild(el);
  setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 400); }, 3500);
}

// MODALS
function openModal(id) {
  const m = document.getElementById('modal-'+id); if (!m) return;
  m.classList.add('open'); document.body.style.overflow = 'hidden';
}
function closeModal(id) {
  const m = document.getElementById('modal-'+id); if (!m) return;
  m.classList.remove('open'); document.body.style.overflow = '';
}
function closeAllModals() {
  document.querySelectorAll('.modal-overlay.open').forEach(m => m.classList.remove('open'));
  document.body.style.overflow = '';
}

// CHARTS
function makeAreaChart(canvasId, labels, data, unit='kWh') {
  const ctx = document.getElementById(canvasId); if (!ctx) return;
  if (ctx._chart) ctx._chart.destroy();
  ctx._chart = new Chart(ctx, {
    type: 'line',
    data: { labels, datasets: [{
      label: unit, data,
      borderColor: '#22c55e',
      backgroundColor: (c) => { const g = c.chart.ctx.createLinearGradient(0,0,0,250); g.addColorStop(0,'rgba(34,197,94,0.25)'); g.addColorStop(1,'rgba(34,197,94,0)'); return g; },
      fill: true, borderWidth: 2.5, pointRadius: 0, pointHoverRadius: 6,
      pointHoverBackgroundColor: '#22c55e', pointHoverBorderColor: '#fff', pointHoverBorderWidth: 2, tension: 0.4
    }] },
    options: {
      responsive: true, maintainAspectRatio: false,
      interaction: { mode:'index', intersect:false },
      plugins: {
        legend: { display:false },
        tooltip: { backgroundColor:'#141f14', borderColor:'rgba(34,197,94,0.3)', borderWidth:1, titleFont:{family:'DM Sans',size:13,weight:'600'}, bodyFont:{family:'DM Sans',size:12}, callbacks:{ label: c => ` ${c.raw.toFixed(1)} ${unit}` } }
      },
      scales: {
        x: { grid:{color:'rgba(34,197,94,0.05)'}, ticks:{color:'#4b7a53',font:{family:'DM Sans',size:12}} },
        y: { grid:{color:'rgba(34,197,94,0.05)'}, ticks:{color:'#4b7a53',font:{family:'DM Sans',size:12}, callback: v => v+' '+unit} }
      }
    }
  });
}

function makeBarChart(canvasId, labels, datasets) {
  const ctx = document.getElementById(canvasId); if (!ctx) return;
  if (ctx._chart) ctx._chart.destroy();
  ctx._chart = new Chart(ctx, {
    type: 'bar',
    data: { labels, datasets: datasets.map(d => ({ ...d, borderRadius:6, borderSkipped:false })) },
    options: {
      responsive:true, maintainAspectRatio:false,
      plugins: { legend:{labels:{color:'#4b7a53',font:{family:'DM Sans'}}}, tooltip:{backgroundColor:'#141f14',borderColor:'rgba(34,197,94,0.3)',borderWidth:1,titleFont:{family:'DM Sans'},bodyFont:{family:'DM Sans'}} },
      scales: {
        x: { grid:{display:false}, ticks:{color:'#4b7a53',font:{family:'DM Sans',size:12}} },
        y: { grid:{color:'rgba(34,197,94,0.05)'}, ticks:{color:'#4b7a53',font:{family:'DM Sans',size:12}} }
      }
    }
  });
}

function makeDoughnut(canvasId, labels, data, colors) {
  const ctx = document.getElementById(canvasId); if (!ctx) return;
  if (ctx._chart) ctx._chart.destroy();
  ctx._chart = new Chart(ctx, {
    type: 'doughnut',
    data: { labels, datasets:[{ data, backgroundColor:colors, borderWidth:0, hoverOffset:8 }] },
    options: {
      responsive:true, maintainAspectRatio:false, cutout:'72%',
      plugins: {
        legend:{ position:'bottom', labels:{color:'#4b7a53',font:{family:'DM Sans',size:11},padding:12,boxWidth:10} },
        tooltip:{ backgroundColor:'#141f14', borderColor:'rgba(34,197,94,0.3)', borderWidth:1, titleFont:{family:'DM Sans'}, bodyFont:{family:'DM Sans'}, callbacks:{ label: c => ` ${c.label}: ${c.raw.toFixed(1)} kWh` } }
      }
    }
  });
}

function getEnergyData(period) {
  if (period==='day') return { labels:['12am','2am','4am','6am','8am','10am','12pm','2pm','4pm','6pm','8pm','10pm'], data:[0.3,0.2,0.1,0.2,1.2,2.1,2.8,3.2,3.5,4.1,3.8,2.4] };
  if (period==='week') return { labels:['Mon','Tue','Wed','Thu','Fri','Sat','Sun'], data:[18.4,22.1,19.8,25.3,21.5,16.2,14.8] };
  return { labels:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'], data:[320,290,265,240,215,230,280,310,270,245,220,198] };
}

function getDeviceBreakdown() {
  const on = State.devices.filter(d => d.on);
  return { labels:on.map(d=>d.name), data:on.map(d=>d.usage), colors:['#22c55e','#4ade80','#86efac','#16a34a','#166534','#15803d','#4ade80','#22c55e'] };
}

// PAGE CONTROLLERS
const Pages = {
  landing: {
    init() {
      document.querySelectorAll('.faq-question').forEach(q => {
        q.onclick = () => { const item = q.closest('.faq-item'); const was = item.classList.contains('open'); document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open')); if (!was) item.classList.add('open'); };
      });
      document.querySelectorAll('[data-scroll]').forEach(el => {
        el.onclick = () => { const t = document.getElementById(el.dataset.scroll); if (t) t.scrollIntoView({behavior:'smooth'}); };
      });
      const pt = document.getElementById('pricing-toggle');
      if (pt) pt.onchange = () => {
        const ann = pt.checked;
        document.querySelectorAll('.price-monthly').forEach(e => e.style.display = ann?'none':'');
        document.querySelectorAll('.price-annual').forEach(e => e.style.display = ann?'':'none');
      };
      setTimeout(() => this.animateCounters(), 400);
    },
    animateCounters() {
      document.querySelectorAll('[data-count]').forEach(el => {
        const target = parseFloat(el.dataset.count), suffix = el.dataset.suffix||'';
        let cur = 0; const step = target/60;
        const update = () => { cur = Math.min(cur+step, target); el.textContent = (Number.isInteger(target)?Math.round(cur):cur.toFixed(1))+suffix; if(cur<target) requestAnimationFrame(update); };
        requestAnimationFrame(update);
      });
    }
  },
  login: { init() {} },
  signup: {
    init() {
      const p = document.getElementById('signup-pwd');
      if (p) p.addEventListener('input', updatePasswordStrength);
    }
  },
  onboarding: {
    step: 1, data: {},
    init() { this.showStep(1); },
    showStep(n) {
      this.step = n;
      document.querySelectorAll('.ob-step-panel').forEach((p,i) => p.style.display = i+1===n?'':'none');
      document.querySelectorAll('.ob-step').forEach((s,i) => { s.classList.toggle('active',i+1===n); s.classList.toggle('done',i+1<n); s.textContent = i+1<n?'✓':i+1; });
      document.querySelectorAll('.ob-connector').forEach((c,i) => c.classList.toggle('done',i+1<n));
    },
    next() { if(this.step<4) this.showStep(this.step+1); else this.finish(); },
    prev() { if(this.step>1) this.showStep(this.step-1); },
    finish() {
      if (!State.user) State.user = { name:'Energy Pro', email:'user@cleaen.io', avatar:'EP', points:8742 };
      State.save(); localStorage.setItem('cleaen_onboarded','1');
      toast('Welcome to Cleaen! 🎉','Your smart energy journey begins.','success');
      setTimeout(() => Router.go('dashboard'), 800);
    }
  },
  dashboard: {
    _interval: null,
    init() {
      this.updateGreeting(); this.renderStatCards(); this.renderChart(); this.renderDevices();
      this.renderQuickActions(); this.renderActivityFeed(); this.renderTips(); this.renderScore(); this.renderWeather(); this.setupSearch();
      clearInterval(this._interval); this._interval = setInterval(() => this.tick(), 5000);
    },
    updateGreeting() {
      const h = new Date().getHours(), greet = h<12?'Good morning':h<17?'Good afternoon':'Good evening';
      const name = (State.user?.name||'there').split(' ')[0];
      const el = document.getElementById('dash-greeting'); if (el) el.textContent = `${greet}, ${name} 👋`;
      const de = document.getElementById('dash-date'); if (de) de.textContent = new Date().toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric'});
    },
    renderStatCards() {
      const d = getEnergyData(State.dashPeriod), total = d.data.reduce((a,b)=>a+b,0), cost = total*0.14, carbon = total*0.233;
      const onCount = State.devices.filter(d=>d.on).length;
      const el = document.getElementById('stat-cards'); if (!el) return;
      el.innerHTML = `
        <div class="stat-card" onclick="openModal('energy-detail')"><span class="stat-icon">⚡</span><div class="stat-label">Total Consumption</div><div class="stat-value">${total.toFixed(1)}<small style="font-size:16px;color:var(--text-muted)"> kWh</small></div><div class="stat-change up">↑ 3.2% vs last ${State.dashPeriod}</div></div>
        <div class="stat-card" onclick="openModal('cost-detail')"><span class="stat-icon">💰</span><div class="stat-label">Estimated Cost</div><div class="stat-value">$${cost.toFixed(2)}</div><div class="stat-change down">↓ 8.1% savings</div></div>
        <div class="stat-card" onclick="openModal('carbon-detail')"><span class="stat-icon">🌿</span><div class="stat-label">Carbon Output</div><div class="stat-value">${carbon.toFixed(1)}<small style="font-size:16px;color:var(--text-muted)"> kg</small></div><div class="stat-change up">↓ 5.4% CO₂ saved</div></div>
        <div class="stat-card" onclick="Pages.dashboard.openDevicesModal()"><span class="stat-icon">💡</span><div class="stat-label">Active Devices</div><div class="stat-value">${onCount}<small style="font-size:16px;color:var(--text-muted)">/${State.devices.length}</small></div><div class="stat-change up">↑ ${onCount} online now</div></div>`;
    },
    renderChart() { const d = getEnergyData(State.dashPeriod); makeAreaChart('dash-main-chart', d.labels, d.data, 'kWh'); },
    renderDevices() {
      const el = document.getElementById('dash-devices'); if (!el) return;
      el.innerHTML = State.devices.slice(0,6).map(d => deviceCard(d, true)).join('');
    },
    renderQuickActions() {
      const el = document.getElementById('quick-actions'); if (!el) return;
      const eco = State.settings.preferences?.ecoMode;
      el.innerHTML = `
        <div class="quick-action ${eco?'active-state':''}" onclick="Pages.dashboard.toggleEco(this)"><div class="qa-icon">🌿</div><div class="qa-label">Eco Mode</div><div class="qa-value">${eco?'Active':'Off'}</div></div>
        <div class="quick-action" onclick="Pages.dashboard.sleepMode(this)"><div class="qa-icon">😴</div><div class="qa-label">Sleep Mode</div><div class="qa-value">Tap to activate</div></div>
        <div class="quick-action" onclick="Pages.dashboard.awayMode(this)"><div class="qa-icon">🏃</div><div class="qa-label">Away Mode</div><div class="qa-value">Minimal usage</div></div>
        <div class="quick-action" onclick="Pages.dashboard.boostMode(this)"><div class="qa-icon">🚀</div><div class="qa-label">Power Boost</div><div class="qa-value">All devices on</div></div>
        <div class="quick-action" onclick="openModal('schedule')"><div class="qa-icon">📅</div><div class="qa-label">Schedule</div><div class="qa-value">Set timers</div></div>
        <div class="quick-action" onclick="Pages.dashboard.generateReport()"><div class="qa-icon">📊</div><div class="qa-label">Report</div><div class="qa-value">Generate now</div></div>`;
    },
    toggleEco(el) {
      State.settings.preferences.ecoMode = !State.settings.preferences.ecoMode; State.save();
      el.classList.toggle('active-state', State.settings.preferences.ecoMode);
      el.querySelector('.qa-value').textContent = State.settings.preferences.ecoMode ? 'Active' : 'Off';
      if (State.settings.preferences.ecoMode) { State.devices.forEach(d => { if(d.category==='lighting') d.usage = Math.max(0.05, d.usage*0.7); }); State.save(); toast('Eco Mode Active 🌿','Lighting optimized. Est. saving: 12%','success'); }
      else toast('Eco Mode Off','Normal power restored.','info');
      this.renderDevices(); this.renderStatCards(); this.renderScore();
    },
    sleepMode(el) {
      el.classList.add('active-state');
      State.devices.forEach(d => { if(['entertainment','lighting'].includes(d.category)) { d.on=false; d.usage=0; } });
      State.save(); this.renderDevices(); this.renderStatCards(); this.renderScore();
      toast('Sleep Mode Active 😴','Entertainment & lighting powered down.','success');
      setTimeout(() => el.classList.remove('active-state'), 2000);
    },
    awayMode(el) {
      el.classList.add('active-state');
      State.devices.forEach(d => { if(!d.locked && d.category!=='appliance') { d.on=false; d.usage=0; } });
      State.save(); this.renderDevices(); this.renderStatCards(); this.renderScore();
      toast('Away Mode Active 🏃','Non-essentials powered down.','success');
      setTimeout(() => el.classList.remove('active-state'), 2000);
    },
    boostMode(el) {
      el.classList.add('active-state');
      State.devices.forEach(d => { d.on=true; if(d.usage===0) d.usage = +(Math.random()*1.5+0.3).toFixed(1); });
      State.save(); this.renderDevices(); this.renderStatCards(); this.renderScore();
      toast('Power Boost Active 🚀','All devices powered on.','warning');
      setTimeout(() => el.classList.remove('active-state'), 2000);
    },
    generateReport() {
      toast('Generating Report...','Preparing your energy summary.','info');
      setTimeout(() => toast('Report Ready 📊','Navigate to Analytics for full details.','success'), 2000);
    },
    renderActivityFeed() {
      const el = document.getElementById('activity-feed'); if (!el) return;
      const acts = [
        {type:'success',text:'Kitchen Fridge hit daily efficiency target',time:'2 min ago'},
        {type:'warning',text:'Living Room AC running above average this hour',time:'18 min ago'},
        {type:'success',text:'You completed the "Night Owl Buster" milestone',time:'1 hr ago'},
        {type:'info',text:'EV Charger scheduled for 11 PM — off-peak rates',time:'3 hrs ago'},
        {type:'success',text:'Solar generation exceeded forecast by 8%',time:'5 hrs ago'},
        {type:'warning',text:'Water Heater nearing daily usage limit (82%)',time:'6 hrs ago'},
      ];
      el.innerHTML = acts.map(a => `<div class="activity-item"><div class="activity-dot ${a.type==='warning'?'warning':a.type==='error'?'error':''}"></div><div class="activity-info"><div class="activity-text">${a.text}</div><div class="activity-time">${a.time}</div></div></div>`).join('');
    },
    renderTips() {
      const el = document.getElementById('energy-tips'); if (!el) return;
      const tips = [
        {icon:'🌙',title:'Night Shifting',desc:'Run dishwashers after 10 PM to save 23% on utility rates.',saving:'Save ~$18/mo'},
        {icon:'🌡️',title:'Thermostat Trick',desc:'Set AC 2°C warmer when away — negligible comfort loss, big savings.',saving:'Save ~$31/mo'},
        {icon:'🔌',title:'Kill Phantom Load',desc:'Unplug chargers & idle devices — standby drains up to 10% of your bill.',saving:'Save ~$8/mo'},
      ];
      el.innerHTML = tips.map((t,i) => `<div class="tip-card" onclick="Pages.dashboard.expandTip(${i})"><div class="tip-icon">${t.icon}</div><div class="tip-title">${t.title}</div><div class="tip-desc">${t.desc}</div><div class="tip-saving">${t.saving}</div></div>`).join('');
    },
    expandTip(i) {
      const fullTips = [
        {icon:'🌙',title:'Night Shifting',body:'Utility companies charge lower rates during off-peak hours (10 PM–7 AM). By scheduling heavy loads like dishwashers, washing machines, and EV chargers to run overnight, you can cut electricity costs by up to 23%. Cleaen can automate this scheduling for you with a single tap.'},
        {icon:'🌡️',title:'Smart Thermostat Strategy',body:'For every 1°C increase in your cooling setpoint, you save approximately 3–5% on cooling. Setting your AC 2°C warmer while away is virtually unnoticeable on return but delivers consistent monthly savings. Combine with Cleaen\'s Away Mode for automatic management.'},
        {icon:'🔌',title:'Eliminating Phantom Load',body:'Standby power accounts for 5–10% of the average home electricity bill. Common culprits: phone chargers left plugged in, smart TVs on standby, game consoles, and cable boxes. Use smart power strips or enable Cleaen\'s Eco Mode to automatically cut phantom loads.'},
      ];
      const t = fullTips[i];
      const m = document.getElementById('modal-tip'); if (!m) return;
      m.querySelector('.modal-title').textContent = t.title;
      m.querySelector('.modal-body').innerHTML = `<div style="text-align:center;font-size:64px;margin-bottom:var(--sp-5)">${t.icon}</div><p style="font-size:15px;color:var(--text-muted);line-height:1.7;margin-bottom:var(--sp-6)">${t.body}</p><button class="btn btn-primary btn-lg w-full" onclick="toast('Tip applied!','We will factor this into your schedule.','success');closeModal('tip')">Apply This Tip</button>`;
      openModal('tip');
    },
    renderScore() {
      const on = State.devices.filter(d=>d.on), total = on.reduce((s,d)=>s+d.usage,0), max = State.devices.reduce((s,d)=>s+d.limit,0);
      const score = Math.max(40, Math.min(100, Math.round(100-(total/max*60))));
      const fill = document.getElementById('score-fill'); if (fill) { const off = 283-(score/100*283); fill.style.strokeDashoffset = off; }
      const num = document.getElementById('score-number'); if (num) num.textContent = score;
      const grade = score>=90?'Excellent':score>=75?'Great':score>=60?'Good':'Fair';
      const gradeEl = document.getElementById('score-grade'); if (gradeEl) gradeEl.textContent = grade;
    },
    renderWeather() {
      const el = document.getElementById('weather-widget'); if (!el) return;
      const h = new Date().getHours();
      const wx = h>=6&&h<12?{icon:'☀️',temp:29,desc:'Clear & Sunny',impact:'High Solar ☀️',impactColor:'#f59e0b'}
        :h>=12&&h<18?{icon:'⛅',temp:26,desc:'Partly Cloudy',impact:'Moderate Solar',impactColor:'#86efac'}
        :{icon:'🌙',temp:22,desc:'Clear Night',impact:'No Solar',impactColor:'#4b7a53'};
      el.innerHTML = `<div class="weather-icon">${wx.icon}</div><div><div class="weather-temp">${wx.temp}°C</div><div class="weather-desc">${wx.desc}</div><div class="weather-location">📍 Lagos, NG</div></div><div style="margin-left:auto;text-align:right"><div style="font-size:11px;color:var(--text-muted);margin-bottom:4px">Solar Impact</div><div style="font-size:16px;font-weight:800;color:${wx.impactColor}">${wx.impact}</div></div>`;
    },
    changePeriod(period) {
      State.dashPeriod = period;
      document.querySelectorAll('#dash-period .period-btn').forEach(b => b.classList.toggle('active', b.dataset.period===period));
      this.renderChart(); this.renderStatCards();
    },
    tick() {
      State.devices.forEach(d => { if(d.on) d.usage = Math.max(0.05, d.usage+(Math.random()-0.5)*0.1); });
      State.save(); this.renderStatCards(); this.renderScore();
    },
    openDevicesModal() {
      const el = document.getElementById('modal-all-devices'); if (!el) return;
      el.querySelector('.modal-body').innerHTML = `<div style="display:flex;flex-direction:column;gap:var(--sp-3)">${State.devices.map(d => `
        <div class="device-card ${d.on?'on':'off'}" id="alldev-${d.id}" style="padding:var(--sp-4)">
          <div style="display:flex;align-items:center;justify-content:space-between">
            <div style="display:flex;align-items:center;gap:var(--sp-3)"><div class="device-icon">${d.icon}</div><div><div class="device-name">${d.name}</div><div class="device-room">${d.room}</div></div></div>
            <div style="display:flex;align-items:center;gap:var(--sp-3)"><div style="font-size:13px;color:${d.on?'var(--green-primary)':'var(--text-muted)'};font-weight:600">${d.on?d.usage.toFixed(1)+' kWh':'Off'}</div>
            ${d.locked?'<span class="badge badge-amber">🔒 Locked</span>':`<label class="toggle"><input type="checkbox" ${d.on?'checked':''} onchange="Pages.dashboard.toggleDeviceAll(${d.id},this.checked)"><div class="toggle-track"></div></label>`}
            </div>
          </div>
        </div>`).join('')}</div>`;
      openModal('all-devices');
    },
    toggleDeviceAll(id, on) {
      const d = State.devices.find(d=>d.id===id); if (!d||d.locked) { toast('Locked','Unlock device first.','warning'); return; }
      d.on=on; d.usage=on?+(Math.random()*2+0.3).toFixed(1):0; State.save();
      this.renderDevices(); this.renderStatCards(); this.renderScore();
      const card = document.getElementById('alldev-'+id);
      if (card) { card.className = `device-card ${d.on?'on':'off'}`; card.querySelector('.device-name+div+div .device-room')?.parentElement; }
      toast(on?`${d.name} on`:`${d.name} off`,'','success');
    },
    setupSearch() {
      const input = document.getElementById('dash-search'), results = document.getElementById('search-results');
      if (!input||!results) return;
      input.addEventListener('input', () => {
        const q = input.value.toLowerCase().trim();
        if (!q) { results.classList.remove('show'); return; }
        const matches = State.searchIndex.filter(item => item.label.toLowerCase().includes(q)||item.keywords.toLowerCase().includes(q)).slice(0,6);
        if (!matches.length) { results.classList.remove('show'); return; }
        results.innerHTML = matches.map(m => `<div class="search-result-item" onclick="Router.go('${m.page}');input.value='';results.classList.remove('show')"><span class="search-result-icon">${m.icon}</span><div><div>${m.label}</div><div class="search-result-page">${m.page}</div></div></div>`).join('');
        results.classList.add('show');
      });
      document.addEventListener('click', e => { if (!e.target.closest('.search-wrap')) results.classList.remove('show'); });
    }
  },
  analytics: {
    init() { this.renderCharts(); this.renderInsights(); this.renderBreakdown(); this.renderHourlyHeatmap(); },
    renderCharts() {
      const d = getEnergyData(State.analyticsPeriod);
      makeAreaChart('analytics-main-chart', d.labels, d.data, 'kWh');
      const comp = d.data.map(v => +(v*(0.8+Math.random()*0.4)).toFixed(1));
      const ctx = document.getElementById('analytics-compare-chart'); if (!ctx) return;
      if (ctx._chart) ctx._chart.destroy();
      ctx._chart = new Chart(ctx, {
        type:'bar', data:{ labels:d.labels, datasets:[
          {label:'This Period',data:d.data,backgroundColor:'rgba(34,197,94,0.7)',borderRadius:6,borderSkipped:false},
          {label:'Last Period',data:comp,backgroundColor:'rgba(34,197,94,0.2)',borderRadius:6,borderSkipped:false}
        ]},
        options:{ responsive:true, maintainAspectRatio:false, plugins:{ legend:{labels:{color:'#4b7a53',font:{family:'DM Sans'}}}, tooltip:{backgroundColor:'#141f14',borderColor:'rgba(34,197,94,0.3)',borderWidth:1,titleFont:{family:'DM Sans'},bodyFont:{family:'DM Sans'}} }, scales:{ x:{grid:{display:false},ticks:{color:'#4b7a53',font:{family:'DM Sans',size:12}}}, y:{grid:{color:'rgba(34,197,94,0.05)'},ticks:{color:'#4b7a53',font:{family:'DM Sans',size:12}}} } }
      });
      const bd = getDeviceBreakdown();
      makeDoughnut('device-breakdown-chart', bd.labels, bd.data, bd.colors);
    },
    renderInsights() {
      const el = document.getElementById('analytics-insights'); if (!el) return;
      const d = getEnergyData(State.analyticsPeriod), total = d.data.reduce((a,b)=>a+b,0), avg = total/d.data.length, peak = Math.max(...d.data), pi = d.data.indexOf(peak);
      el.innerHTML = `<div class="card"><div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:var(--text-muted);margin-bottom:var(--sp-5)">Summary</div><div style="display:flex;flex-direction:column;gap:var(--sp-4)">
        <div><div style="font-size:26px;font-weight:800;font-family:var(--font-display)">${total.toFixed(1)} kWh</div><div style="font-size:12px;color:var(--text-muted)">Total this ${State.analyticsPeriod}</div></div><div class="divider"></div>
        <div><div style="font-size:26px;font-weight:800;font-family:var(--font-display)">${avg.toFixed(1)} kWh</div><div style="font-size:12px;color:var(--text-muted)">Daily average</div></div><div class="divider"></div>
        <div><div style="font-size:26px;font-weight:800;font-family:var(--font-display);color:var(--amber)">${peak.toFixed(1)} kWh</div><div style="font-size:12px;color:var(--text-muted)">Peak: ${d.labels[pi]}</div></div><div class="divider"></div>
        <div><div style="font-size:26px;font-weight:800;font-family:var(--font-display);color:var(--green-primary)">$${(total*0.14).toFixed(2)}</div><div style="font-size:12px;color:var(--text-muted)">Estimated cost</div></div>
      </div></div>`;
    },
    renderBreakdown() {
      const el = document.getElementById('analytics-breakdown-list'); if (!el) return;
      const on = State.devices.filter(d=>d.on), total = on.reduce((s,d)=>s+d.usage,0);
      el.innerHTML = on.slice(0,8).map(d => `<div style="display:flex;align-items:center;gap:var(--sp-3);margin-bottom:var(--sp-3)"><span style="font-size:18px">${d.icon}</span><div style="flex:1"><div style="display:flex;justify-content:space-between;margin-bottom:4px"><span style="font-size:13px;font-weight:500">${d.name}</span><span style="font-size:13px;color:var(--green-primary);font-weight:600">${d.usage.toFixed(1)} kWh</span></div><div class="progress-track"><div class="progress-fill" style="width:${total>0?(d.usage/total*100).toFixed(0):0}%"></div></div></div></div>`).join('');
    },
    renderHourlyHeatmap() {
      const el = document.getElementById('analytics-heatmap'); if (!el) return;
      const days = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
      const hours = [0,3,6,9,12,15,18,21];
      el.innerHTML = `<div style="display:grid;grid-template-columns:40px repeat(${hours.length},1fr);gap:4px;font-size:11px;color:var(--text-muted)">
        <div></div>${hours.map(h=>`<div style="text-align:center">${h}:00</div>`).join('')}
        ${days.map(day=>`<div style="display:flex;align-items:center;padding-right:8px">${day}</div>${hours.map(()=>{const v=Math.random();return`<div style="height:28px;border-radius:4px;background:rgba(34,197,94,${(v*0.7+0.05).toFixed(2)});cursor:pointer" title="${(v*5).toFixed(1)} kWh"></div>`;}).join('')}`).join('')}
      </div>`;
    },
    changePeriod(period) {
      State.analyticsPeriod = period;
      document.querySelectorAll('#analytics-period .period-btn').forEach(b => b.classList.toggle('active', b.dataset.period===period));
      this.renderCharts(); this.renderInsights();
    }
  },
  devices: {
    filter: 'all',
    init() { this.renderDevices(); },
    renderDevices() {
      const el = document.getElementById('devices-grid'); if (!el) return;
      const filtered = this.filter==='all'?State.devices:this.filter==='on'?State.devices.filter(d=>d.on):this.filter==='off'?State.devices.filter(d=>!d.on):State.devices.filter(d=>d.category===this.filter);
      el.innerHTML = filtered.length ? filtered.map(d => deviceCard(d, false)).join('') : `<div style="grid-column:1/-1;text-align:center;padding:var(--sp-16);color:var(--text-muted)"><div style="font-size:48px;margin-bottom:var(--sp-4)">🔍</div><div>No devices match this filter.</div></div>`;
      const stats = document.getElementById('devices-stats'); if (!stats) return;
      const on = State.devices.filter(d=>d.on), totalU = on.reduce((s,d)=>s+d.usage,0);
      stats.innerHTML = `<div class="card" style="text-align:center"><div style="font-size:28px;font-weight:800;font-family:var(--font-display)">${on.length}<span style="font-size:14px;color:var(--text-muted)">/${State.devices.length}</span></div><div style="font-size:13px;color:var(--text-muted)">Active / Total</div></div><div class="card" style="text-align:center"><div style="font-size:28px;font-weight:800;font-family:var(--font-display);color:var(--green-primary)">${totalU.toFixed(1)}</div><div style="font-size:13px;color:var(--text-muted)">kWh/hr live</div></div><div class="card" style="text-align:center"><div style="font-size:28px;font-weight:800;font-family:var(--font-display);color:var(--amber)">$${(totalU*0.14).toFixed(2)}</div><div style="font-size:13px;color:var(--text-muted)">Hourly cost</div></div>`;
    },
    setFilter(f) { this.filter=f; document.querySelectorAll('.filter-chip').forEach(c => c.classList.toggle('active', c.dataset.filter===f)); this.renderDevices(); }
  },
  challenges: {
    init() { this.renderChallenges(); this.renderLeaderboardPreview(); this.renderStats(); },
    renderChallenges() {
      const el = document.getElementById('challenges-grid'); if (!el) return;
      el.innerHTML = State.challenges.map(c => `
        <div class="challenge-card">
          <div class="challenge-header"><div class="challenge-icon" style="background:${c.color}22;border:1px solid ${c.color}44">${c.icon}</div>
            <div><div class="challenge-title">${c.title}</div><div class="challenge-desc">${c.desc}</div>
              <div class="challenge-meta"><span class="challenge-reward">🏆 ${c.reward} pts</span><span class="challenge-deadline" style="margin-left:var(--sp-4)">⏰ ${c.deadline}</span></div>
            </div>
          </div>
          <div class="challenge-progress"><div style="display:flex;justify-content:space-between;margin-bottom:var(--sp-2)"><span style="font-size:13px;color:var(--text-muted)">${c.current} / ${c.target} ${c.unit}</span><span style="font-size:13px;font-weight:600;color:${c.color}">${c.progress}%</span></div>
            <div class="progress-track"><div class="progress-fill" style="width:${c.progress}%;background:linear-gradient(90deg,${c.color},${c.color}99)"></div></div>
          </div>
          <div style="margin-top:var(--sp-4);display:flex;gap:var(--sp-2)">
            <button class="btn ${c.joined?'btn-ghost':'btn-primary'} btn-sm" onclick="Pages.challenges.toggleJoin(${c.id})">${c.joined?'✓ Joined':'Join Challenge'}</button>
            ${c.joined?`<button class="btn btn-ghost btn-sm" onclick="Pages.challenges.viewChallenge(${c.id})">Details →</button>`:''}
          </div>
        </div>`).join('');
    },
    toggleJoin(id) {
      const c = State.challenges.find(c=>c.id===id); if (!c) return;
      c.joined = !c.joined; this.renderChallenges();
      toast(c.joined?`Joined: ${c.title}`:`Left: ${c.title}`, c.joined?`Earn ${c.reward} pts!`:'', c.joined?'success':'info');
    },
    viewChallenge(id) {
      const c = State.challenges.find(c=>c.id===id); if (!c) return;
      const m = document.getElementById('modal-challenge'); if (!m) return;
      m.querySelector('.modal-title').textContent = c.title;
      m.querySelector('.modal-body').innerHTML = `<div style="text-align:center;font-size:72px;margin-bottom:var(--sp-6)">${c.icon}</div>
        <p style="color:var(--text-muted);line-height:1.7;margin-bottom:var(--sp-6)">${c.desc}</p>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:var(--sp-4);margin-bottom:var(--sp-6)">
          <div class="card" style="text-align:center"><div style="font-size:24px;font-weight:800;font-family:var(--font-display);color:var(--amber)">🏆 ${c.reward}</div><div style="font-size:13px;color:var(--text-muted)">Points reward</div></div>
          <div class="card" style="text-align:center"><div style="font-size:24px;font-weight:800;font-family:var(--font-display);color:var(--green-primary)">${c.progress}%</div><div style="font-size:13px;color:var(--text-muted)">Completed</div></div>
        </div>
        <div class="progress-track" style="margin-bottom:var(--sp-3)"><div class="progress-fill" style="width:${c.progress}%;background:linear-gradient(90deg,${c.color},${c.color}99)"></div></div>
        <p style="font-size:13px;color:var(--text-muted)">${c.current} of ${c.target} ${c.unit} · ${c.deadline}</p>`;
      openModal('challenge');
    },
    renderLeaderboardPreview() {
      const el = document.getElementById('challenge-lb-preview'); if (!el) return;
      el.innerHTML = State.leaderboard.slice(0,5).map(u => `<div class="lb-rank"><div class="lb-position ${u.rank===1?'gold':u.rank===2?'silver':u.rank===3?'bronze':''}">#${u.rank}</div><div class="lb-avatar">${u.avatar}</div><div><div class="lb-name">${u.name}</div><div class="lb-location">${u.location}</div></div><div class="lb-score">${u.score.toLocaleString()}</div></div>`).join('');
    },
    renderStats() {
      const joined = State.challenges.filter(c=>c.joined).length;
      const el = document.getElementById('challenge-stats'); if (!el) return;
      el.innerHTML = `<div class="card" style="text-align:center"><div style="font-size:28px;font-weight:800;font-family:var(--font-display)">${joined}</div><div style="font-size:13px;color:var(--text-muted)">Active Challenges</div></div><div class="card" style="text-align:center"><div style="font-size:28px;font-weight:800;font-family:var(--font-display);color:var(--amber)">4,300</div><div style="font-size:13px;color:var(--text-muted)">Points earned</div></div><div class="card" style="text-align:center"><div style="font-size:28px;font-weight:800;font-family:var(--font-display);color:var(--green-primary)">3</div><div style="font-size:13px;color:var(--text-muted)">Completed</div></div>`;
    }
  },
  leaderboard: {
    filter: 'global',
    init() { this.render(); this.renderStats(); this.renderMiniChart(); },
    render() {
      const el = document.getElementById('lb-list'); if (!el) return;
      const medals = ['🥇','🥈','🥉'];
      el.innerHTML = State.leaderboard.map(u => `
        <div class="lb-rank card" style="${u.name==='You'?'border-color:var(--green-primary);background:var(--green-dim);':''}">
          <div class="lb-position ${u.rank===1?'gold':u.rank===2?'silver':u.rank===3?'bronze':''}">${medals[u.rank-1]||'#'+u.rank}</div>
          <div class="lb-avatar">${u.avatar}</div>
          <div style="flex:1"><div class="lb-name">${u.name} ${u.badge||''}</div><div class="lb-location">${u.location}</div></div>
          <div style="text-align:right"><div class="lb-score">${u.score.toLocaleString()}</div><div style="font-size:12px;color:${u.change>0?'var(--green-primary)':u.change<0?'var(--red)':'var(--text-muted)'}">${u.change>0?'↑'+u.change:u.change<0?'↓'+Math.abs(u.change):'—'}</div></div>
        </div>`).join('');
    },
    renderStats() {
      const el = document.getElementById('lb-stats'); if (!el) return;
      el.innerHTML = `<div class="card" style="text-align:center"><div style="font-size:36px;font-weight:800;font-family:var(--font-display)">🏅 #7</div><div style="font-size:13px;color:var(--text-muted)">Your global rank</div></div><div class="card" style="text-align:center"><div style="font-size:36px;font-weight:800;font-family:var(--font-display);color:var(--green-primary)">8,742</div><div style="font-size:13px;color:var(--text-muted)">Your score</div></div><div class="card" style="text-align:center"><div style="font-size:36px;font-weight:800;font-family:var(--font-display)">1,098</div><div style="font-size:13px;color:var(--text-muted)">Points to #6</div></div>`;
    },
    renderMiniChart() {
      const weeks = ['W1','W2','W3','W4','W5','W6','W7','W8'];
      const scores = [7200,7450,7380,7620,7900,8100,8450,8742];
      makeAreaChart('lb-progress-chart', weeks, scores, 'pts');
    }
  },
  settings: {
    activeTab: 'profile',
    init() { this.renderTab(this.activeTab); },
    setTab(tab) {
      this.activeTab = tab;
      document.querySelectorAll('.settings-tab').forEach(t => t.classList.toggle('active', t.dataset.tab===tab));
      this.renderTab(tab);
    },
    renderTab(tab) {
      const el = document.getElementById('settings-content'); if (!el) return;
      const fn = { profile:()=>this.profileHTML(), notifications:()=>this.notifHTML(), preferences:()=>this.prefsHTML(), billing:()=>this.billingHTML(), security:()=>this.securityHTML() };
      el.innerHTML = (fn[tab]||fn.profile)();
    },
    profileHTML() {
      const u = State.user||{name:'Energy Pro',email:'user@cleaen.io',phone:'',location:'Lagos, NG',bio:''};
      const [fn,...ln] = (u.name||'').split(' ');
      return `<div class="settings-section"><div class="settings-section-header">Profile Information</div>
        <div class="settings-row"><div class="settings-row-info"><div class="settings-row-label">Profile Photo</div><div class="settings-row-desc">JPG, PNG — max 5MB</div></div>
          <div class="avatar-upload" onclick="document.getElementById('avatar-file').click()"><div class="avatar-img" id="avatar-preview">${u.avatarUrl?`<img src="${u.avatarUrl}" alt="avatar">`:u.avatar||'EP'}</div><div class="avatar-edit">✏️</div><input type="file" id="avatar-file" accept="image/*" style="display:none" onchange="Pages.settings.updateAvatar(this)"></div></div>
        <div class="settings-row"><div class="settings-row-info w-full"><div style="display:grid;grid-template-columns:1fr 1fr;gap:var(--sp-4)">
          <div class="form-group"><label class="form-label">First Name</label><input class="form-input" id="s-fname" value="${fn||''}" oninput="Pages.settings.markDirty()"></div>
          <div class="form-group"><label class="form-label">Last Name</label><input class="form-input" id="s-lname" value="${ln.join(' ')}" oninput="Pages.settings.markDirty()"></div>
        </div></div></div>
        <div class="settings-row"><div class="settings-row-info w-full"><div class="form-group"><label class="form-label">Email Address</label><input class="form-input" id="s-email" type="email" value="${u.email||''}" oninput="Pages.settings.markDirty()"></div></div></div>
        <div class="settings-row"><div class="settings-row-info w-full"><div style="display:grid;grid-template-columns:1fr 1fr;gap:var(--sp-4)">
          <div class="form-group"><label class="form-label">Phone</label><input class="form-input" id="s-phone" value="${u.phone||''}" oninput="Pages.settings.markDirty()"></div>
          <div class="form-group"><label class="form-label">Location</label><input class="form-input" id="s-location" value="${u.location||''}" oninput="Pages.settings.markDirty()"></div>
        </div></div></div>
        <div class="settings-row"><div class="settings-row-info w-full"><div class="form-group"><label class="form-label">Bio</label><textarea class="form-input form-textarea" id="s-bio" oninput="Pages.settings.markDirty()">${u.bio||''}</textarea></div></div></div>
        <div class="settings-row"><div style="display:flex;gap:var(--sp-3);margin-left:auto">
          <button class="btn btn-ghost" onclick="Pages.settings.resetProfile()">Reset</button>
          <button class="btn btn-primary" id="s-save-btn" onclick="Pages.settings.saveProfile()" disabled>Save Changes</button>
        </div></div></div>`;
    },
    notifHTML() {
      const n = State.settings.notifications||{};
      const rows = [['email','Email Notifications','Weekly summaries and alerts via email'],['push','Push Notifications','Real-time alerts on device and browser'],['weekly','Weekly Report','Full energy report every Monday'],['alerts','Usage Alerts','Notify when devices near usage limits']];
      return `<div class="settings-section"><div class="settings-section-header">Communication Preferences</div>
        ${rows.map(([k,l,d])=>`<div class="settings-row"><div class="settings-row-info"><div class="settings-row-label">${l}</div><div class="settings-row-desc">${d}</div></div><label class="toggle"><input type="checkbox" ${n[k]?'checked':''} onchange="Pages.settings.toggleNotif('${k}',this.checked)"><div class="toggle-track"></div></label></div>`).join('')}
      </div>
      <div class="settings-section"><div class="settings-section-header">Alert Threshold</div>
        <div class="settings-row"><div class="settings-row-info w-full"><div class="settings-row-label">High Usage Alert</div><div class="settings-row-desc">Trigger alert when consumption exceeds this % of daily limit</div>
          <div style="margin-top:var(--sp-4)"><div style="display:flex;justify-content:space-between;margin-bottom:var(--sp-2)"><span style="font-size:13px;color:var(--text-muted)">Threshold</span><span style="font-size:13px;font-weight:700;color:var(--green-primary)" id="threshold-display">${State.settings.alerts?.threshold||80}%</span></div>
          <input type="range" min="50" max="100" value="${State.settings.alerts?.threshold||80}" oninput="Pages.settings.setThreshold(this.value)"></div>
        </div></div>
      </div>`;
    },
    prefsHTML() {
      const p = State.settings.preferences||{};
      return `<div class="settings-section"><div class="settings-section-header">App Preferences</div>
        ${[['ecoMode','Eco Mode by Default','Start sessions with eco mode active'],['analytics','Share Analytics','Help improve Cleaen with anonymized usage']].map(([k,l,d])=>`<div class="settings-row"><div class="settings-row-info"><div class="settings-row-label">${l}</div><div class="settings-row-desc">${d}</div></div><label class="toggle"><input type="checkbox" ${p[k]?'checked':''} onchange="Pages.settings.togglePref('${k}',this.checked)"><div class="toggle-track"></div></label></div>`).join('')}
        <div class="settings-row"><div class="settings-row-info"><div class="settings-row-label">Energy Units</div><div class="settings-row-desc">Measurement preference</div></div>
          <select class="form-input form-select" style="width:auto" onchange="Pages.settings.setUnit(this.value)"><option ${p.units==='kwh'?'selected':''} value="kwh">kWh</option><option ${p.units==='mwh'?'selected':''} value="mwh">MWh</option><option ${p.units==='j'?'selected':''} value="j">Joules</option></select></div>
        <div class="settings-row"><div class="settings-row-info"><div class="settings-row-label">Currency</div><div class="settings-row-desc">Used for cost calculations</div></div>
          <select class="form-input form-select" style="width:auto" onchange="Pages.settings.setCurrency(this.value)"><option ${p.currency==='USD'?'selected':''} value="USD">USD ($)</option><option ${p.currency==='EUR'?'selected':''} value="EUR">EUR (€)</option><option ${p.currency==='GBP'?'selected':''} value="GBP">GBP (£)</option><option ${p.currency==='NGN'?'selected':''} value="NGN">NGN (₦)</option></select></div>
      </div>`;
    },
    billingHTML() {
      return `<div class="settings-section"><div class="settings-section-header">Current Plan</div>
        <div class="settings-row"><div class="settings-row-info"><div class="settings-row-label">Cleaen Pro</div><div class="settings-row-desc">$14/month · Renews Feb 28, 2026</div></div><span class="badge badge-green">Active</span></div>
        <div class="settings-row"><div style="width:100%"><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:var(--sp-4)">
          ${[['Starter','Free','5 devices, basic'],['Pro','$14/mo','Unlimited, full analytics'],['Enterprise','$49/mo','Multi-property, API']].map(([n,p,d],i)=>`
          <div class="pricing-card ${i===1?'featured':''}" style="padding:var(--sp-5)">${i===1?'<span class="pricing-badge">Current</span>':''}
            <div class="pricing-plan">${n}</div><div style="font-family:var(--font-display);font-size:22px;font-weight:800;margin:8px 0">${p}</div>
            <div style="font-size:12px;color:var(--text-muted);margin-bottom:var(--sp-4)">${d}</div>
            <button class="btn ${i===1?'btn-ghost':'btn-primary'} btn-sm w-full" onclick="toast('${i===1?'Already on this plan':'Plan updated!'}','','${i===1?'info':'success'}')">${i===1?'Current Plan':i===0?'Downgrade':'Upgrade'}</button>
          </div>`).join('')}
        </div></div></div></div>
        <div class="settings-section"><div class="settings-section-header">Payment Method</div>
          <div class="settings-row"><div class="settings-row-info"><div class="settings-row-label">•••• •••• •••• 4242</div><div class="settings-row-desc">Expires 12/27 · Visa</div></div>
            <button class="btn btn-ghost btn-sm" onclick="toast('Payment method updated','','success')">Update Card</button>
          </div>
        </div>`;
    },
    securityHTML() {
      return `<div class="settings-section"><div class="settings-section-header">Change Password</div>
        <div class="settings-row"><div class="settings-row-info w-full"><div style="display:flex;flex-direction:column;gap:var(--sp-4)">
          <div class="form-group"><label class="form-label">Current Password</label><input class="form-input" type="password" placeholder="Enter current password"></div>
          <div class="form-group"><label class="form-label">New Password</label><input class="form-input" type="password" id="sec-new-pwd" placeholder="8+ characters" oninput="updatePasswordStrengthEl('sec-new-pwd','sec-pwd-bar')"></div>
          <div class="pwd-strength-bar"><div class="pwd-strength-fill" id="sec-pwd-bar"></div></div>
          <div class="form-group"><label class="form-label">Confirm New Password</label><input class="form-input" type="password" placeholder="Repeat new password"></div>
          <button class="btn btn-primary" onclick="toast('Password updated','Login with your new credentials.','success')">Update Password</button>
        </div></div></div></div>
        <div class="settings-section"><div class="settings-section-header">Two-Factor Authentication</div>
          ${[['Authenticator App','Google Authenticator or Authy'],['SMS Authentication','Receive codes via text message']].map(([l,d])=>`<div class="settings-row"><div class="settings-row-info"><div class="settings-row-label">${l}</div><div class="settings-row-desc">${d}</div></div><label class="toggle"><input type="checkbox" onchange="toast(this.checked?'${l} enabled':'${l} disabled','','success')"><div class="toggle-track"></div></label></div>`).join('')}
        </div>
        <div class="settings-section"><div class="settings-section-header" style="color:var(--red)">Danger Zone</div>
          <div class="settings-row"><div class="settings-row-info"><div class="settings-row-label">Delete Account</div><div class="settings-row-desc">Permanently remove all data. Cannot be undone.</div></div>
            <button class="btn btn-danger btn-sm" onclick="confirmDelete()">Delete Account</button>
          </div>
        </div>`;
    },
    markDirty() { const b=document.getElementById('s-save-btn'); if(b) b.disabled=false; },
    saveProfile() {
      const fn=document.getElementById('s-fname')?.value||'', ln=document.getElementById('s-lname')?.value||'';
      const email=document.getElementById('s-email')?.value||'', phone=document.getElementById('s-phone')?.value||'';
      const loc=document.getElementById('s-location')?.value||'', bio=document.getElementById('s-bio')?.value||'';
      if (!State.user) State.user = {};
      State.user.name = `${fn} ${ln}`.trim(); State.user.email=email; State.user.phone=phone; State.user.location=loc; State.user.bio=bio;
      State.user.avatar = (fn.charAt(0)+(ln.charAt(0)||'')).toUpperCase()||'EP';
      State.save();
      const b=document.getElementById('s-save-btn'); if(b) b.disabled=true;
      document.querySelectorAll('.profile-avatar').forEach(el => el.textContent=State.user.avatar);
      document.querySelectorAll('.nav-user-name').forEach(el => el.textContent=State.user.name);
      toast('Profile Updated','Changes saved successfully.','success');
    },
    resetProfile() { this.renderTab('profile'); toast('Changes discarded','','info'); },
    updateAvatar(input) {
      const file=input.files[0]; if(!file) return;
      const r=new FileReader(); r.onload=e=>{ const p=document.getElementById('avatar-preview'); if(p) p.innerHTML=`<img src="${e.target.result}" alt="avatar">`; if(State.user) State.user.avatarUrl=e.target.result; State.save(); toast('Avatar updated','','success'); }; r.readAsDataURL(file);
    },
    toggleNotif(key,val) { if(!State.settings.notifications) State.settings.notifications={}; State.settings.notifications[key]=val; State.save(); toast(`${key} notifications ${val?'on':'off'}`.replace(/^\w/,c=>c.toUpperCase()),'','success'); },
    togglePref(key,val) { if(!State.settings.preferences) State.settings.preferences={}; State.settings.preferences[key]=val; State.save(); toast('Preference updated','','success'); },
    setThreshold(val) { if(!State.settings.alerts) State.settings.alerts={}; State.settings.alerts.threshold=parseInt(val); State.save(); const el=document.getElementById('threshold-display'); if(el) el.textContent=val+'%'; },
    setUnit(val) { State.settings.preferences.units=val; State.save(); toast('Units updated','','success'); },
    setCurrency(val) { State.settings.preferences.currency=val; State.save(); toast('Currency updated','','success'); }
  }
};

// DEVICE CARD
function deviceCard(d, compact=false) {
  const pct = d.on ? Math.min(100, d.usage/d.limit*100) : 0;
  const warn = pct > 80;
  return `<div class="device-card ${d.on?'on':'off'}" id="dev-${d.id}">
    <div class="device-header"><div class="device-icon">${d.icon}</div><div style="flex:1;min-width:0"><div class="device-name">${d.name}</div><div class="device-room">${d.room}</div></div>
      <span class="badge ${d.on?'badge-green':'badge-muted'}">${d.on?'● On':'○ Off'}</span></div>
    <div class="device-usage">Live: <strong style="color:${d.on?'var(--green-primary)':'var(--text-muted)'}">${d.on?d.usage.toFixed(2):'0.00'} kWh/hr</strong> · Max: ${d.limit} kWh/day</div>
    <div class="progress-track" style="margin-bottom:var(--sp-4)"><div class="progress-fill" style="width:${pct.toFixed(0)}%;${warn?'background:linear-gradient(90deg,var(--amber),#f59e0b99)':''}"></div></div>
    ${warn&&d.on?'<div style="font-size:11px;color:var(--amber);margin-bottom:var(--sp-3)">⚠️ Approaching daily limit</div>':''}
    <div class="device-actions">
      <button class="btn btn-sm ${d.on?'btn-danger':'btn-primary'}" ${d.locked?'disabled title="Device is locked"':''} onclick="toggleDevice(${d.id})">${d.on?'Turn Off':'Turn On'}</button>
      <button class="btn btn-ghost btn-sm" onclick="lockDevice(${d.id})" title="${d.locked?'Unlock device':'Lock device'}">${d.locked?'🔒':'🔓'}</button>
      <button class="btn btn-ghost btn-sm" onclick="openLimitModal(${d.id})">Limit</button>
      ${compact?'':`<button class="btn btn-ghost btn-sm" onclick="openDeviceDetail(${d.id})">Detail</button>`}
    </div>
    ${d.locked?'<div style="font-size:11px;color:var(--amber);margin-top:var(--sp-2)">🔒 Locked — unlock to modify</div>':''}
  </div>`;
}

// GLOBAL DEVICE FUNCTIONS
function toggleDevice(id) {
  const d = State.devices.find(d=>d.id===id); if(!d) return;
  if (d.locked) { toast('Device Locked','Unlock before changing state.','warning'); return; }
  d.on = !d.on; d.usage = d.on ? +(Math.random()*2+0.3).toFixed(1) : 0;
  State.save();
  refreshDeviceCard(id);
  if (document.getElementById('dash-devices')) { Pages.dashboard.renderStatCards(); Pages.dashboard.renderScore(); }
  if (document.getElementById('devices-stats')) { Pages.devices.renderDevices(); }
  toast(d.on?`${d.name} powered on`:`${d.name} powered off`, d.on?`${d.usage.toFixed(1)} kWh/hr`:'', d.on?'success':'info');
}

function lockDevice(id) {
  const d = State.devices.find(d=>d.id===id); if(!d) return;
  d.locked = !d.locked; State.save(); refreshDeviceCard(id);
  toast(d.locked?`${d.name} locked`:`${d.name} unlocked`,'', d.locked?'warning':'success');
}

function refreshDeviceCard(id) {
  const d = State.devices.find(d=>d.id===id); if(!d) return;
  const card = document.getElementById('dev-'+id); if (!card) return;
  const isCompact = card.closest('#dash-devices') !== null;
  card.outerHTML = deviceCard(d, isCompact);
}

function openLimitModal(id) {
  const d = State.devices.find(d=>d.id===id); if(!d) return;
  const m = document.getElementById('modal-limit'); if(!m) return;
  m.querySelector('.modal-title').textContent = `Usage Limit — ${d.name}`;
  m.querySelector('.modal-body').innerHTML = `
    <p style="color:var(--text-muted);margin-bottom:var(--sp-6)">Set the maximum daily energy consumption for <strong style="color:var(--text-primary)">${d.name}</strong>. You'll receive an alert when approaching this threshold.</p>
    <div style="font-family:var(--font-display);font-size:52px;font-weight:800;text-align:center;color:var(--green-bright);margin:var(--sp-4) 0" id="limit-val">${d.limit.toFixed(1)}<span style="font-size:20px;color:var(--text-muted)"> kWh/day</span></div>
    <input type="range" id="limit-slider" min="0.5" max="20" step="0.5" value="${d.limit}" style="width:100%" oninput="document.getElementById('limit-val').innerHTML=parseFloat(this.value).toFixed(1)+'<span style=\\'font-size:20px;color:var(--text-muted)\\'>kWh/day</span>'">
    <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--text-dim);margin-top:var(--sp-2)"><span>0.5 kWh</span><span>20 kWh</span></div>
    <div style="margin-top:var(--sp-6);display:flex;gap:var(--sp-3)">
      <button class="btn btn-ghost" onclick="closeModal('limit')">Cancel</button>
      <button class="btn btn-primary w-full" onclick="saveLimitModal(${id})">Save Limit</button>
    </div>`;
  openModal('limit');
}

function saveLimitModal(id) {
  const slider = document.getElementById('limit-slider'); if(!slider) return;
  const d = State.devices.find(d=>d.id===id); if(!d) return;
  d.limit = parseFloat(slider.value); State.save(); closeModal('limit');
  refreshDeviceCard(id);
  if (document.getElementById('devices-stats')) Pages.devices.renderDevices();
  toast(`Limit saved`,'${d.name}: '+d.limit+' kWh/day','success');
}

function openDeviceDetail(id) {
  const d = State.devices.find(d=>d.id===id); if(!d) return;
  const m = document.getElementById('modal-device-detail'); if(!m) return;
  m.querySelector('.modal-title').textContent = d.name;
  m.querySelector('.modal-body').innerHTML = `
    <div style="text-align:center;font-size:72px;margin-bottom:var(--sp-5)">${d.icon}</div>
    <div class="card" style="margin-bottom:var(--sp-5)"><div style="display:grid;grid-template-columns:1fr 1fr;gap:var(--sp-5)">
      <div><div style="font-size:24px;font-weight:800;font-family:var(--font-display);color:var(--green-primary)">${d.on?d.usage.toFixed(2):'0.00'}</div><div style="font-size:12px;color:var(--text-muted)">kWh/hr current</div></div>
      <div><div style="font-size:24px;font-weight:800;font-family:var(--font-display)">${d.limit}</div><div style="font-size:12px;color:var(--text-muted)">kWh/day limit</div></div>
      <div><div style="font-size:24px;font-weight:800;font-family:var(--font-display);color:var(--amber)">$${(d.usage*24*0.14).toFixed(2)}</div><div style="font-size:12px;color:var(--text-muted)">Est. daily cost</div></div>
      <div><div style="font-size:24px;font-weight:800;font-family:var(--font-display)">${d.room}</div><div style="font-size:12px;color:var(--text-muted)">Location</div></div>
    </div></div>
    <div style="margin-bottom:var(--sp-5)"><div style="font-size:13px;color:var(--text-muted);margin-bottom:var(--sp-3)">Last 7 Days Usage</div><canvas id="device-history-chart" height="120"></canvas></div>
    <div style="display:flex;gap:var(--sp-3)">
      <button class="btn btn-sm ${d.on?'btn-danger':'btn-primary'} w-full" onclick="toggleDevice(${id});closeModal('device-detail')">${d.on?'Turn Off':'Turn On'}</button>
      <button class="btn btn-ghost btn-sm" onclick="openLimitModal(${id});closeModal('device-detail')">Set Limit</button>
    </div>`;
  openModal('device-detail');
  const days = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  const hist = days.map(() => +(Math.random()*d.limit*0.8+0.2).toFixed(1));
  setTimeout(() => makeBarChart('device-history-chart', days, [{ label:'kWh', data:hist, backgroundColor:'rgba(34,197,94,0.6)', borderRadius:4, borderSkipped:false }]), 80);
}

function confirmDelete() {
  if (confirm('This will permanently delete your account and all data. Continue?')) {
    localStorage.clear(); toast('Account deleted','Redirecting...','info');
    setTimeout(() => Router.go('landing'), 1500);
  }
}

function updatePasswordStrength() {
  updatePasswordStrengthEl('signup-pwd', 'pwd-strength-fill');
}
function updatePasswordStrengthEl(inputId, barId) {
  const input = document.getElementById(inputId); if(!input) return;
  const v = input.value; let score = 0;
  if (v.length>=8) score++; if (/[A-Z]/.test(v)) score++; if (/[0-9]/.test(v)) score++; if (/[^A-Za-z0-9]/.test(v)) score++;
  const fill = document.getElementById(barId); if(!fill) return;
  fill.style.width = ['0%','25%','50%','75%','100%'][score];
  fill.style.background = ['','#ef4444','#f59e0b','#22c55e','#4ade80'][score];
}

function handleLogin(e) {
  e?.preventDefault();
  const email = document.getElementById('login-email')?.value?.trim();
  const pwd = document.getElementById('login-pwd')?.value;
  if (!email||!pwd) { toast('Missing fields','Please fill in all fields.','error'); return; }
  if (!email.includes('@')) { toast('Invalid email','','error'); return; }
  State.user = { name:'Energy Pro', email, avatar:'EP', points:8742 }; State.save();
  toast('Welcome back! 👋','','success');
  setTimeout(() => localStorage.getItem('cleaen_onboarded') ? Router.go('dashboard') : Router.go('onboarding'), 700);
}

function handleSignup(e) {
  e?.preventDefault();
  const name = document.getElementById('signup-name')?.value?.trim();
  const email = document.getElementById('signup-email')?.value?.trim();
  const pwd = document.getElementById('signup-pwd')?.value;
  if (!name||!email||!pwd) { toast('Missing fields','Please fill in all fields.','error'); return; }
  if (!email.includes('@')) { toast('Invalid email','','error'); return; }
  if (pwd.length<8) { toast('Weak password','Use at least 8 characters.','error'); return; }
  const initials = name.split(' ').map(w=>w[0]).join('').toUpperCase().slice(0,2)||'EP';
  State.user = { name, email, avatar:initials, points:0 }; State.save();
  toast('Welcome to Cleaen! 🎉',`Account created for ${name}`,'success');
  setTimeout(() => Router.go('onboarding'), 700);
}

function logout() {
  State.user = null; localStorage.removeItem('cleaen_user'); localStorage.removeItem('cleaen_onboarded');
  toast('Logged out','See you soon!','info');
  setTimeout(() => Router.go('landing'), 600);
}

// Nav scroll
window.addEventListener('scroll', () => {
  document.querySelectorAll('.nav').forEach(n => n.classList.toggle('scrolled', window.scrollY > 20));
}, { passive:true });

function toggleSidebar() { document.querySelector('.sidebar')?.classList.toggle('open'); }

// Init
document.addEventListener('DOMContentLoaded', () => {
  State.init();
  setTimeout(() => { const l=document.getElementById('page-loader'); if(l) l.classList.add('hidden'); }, 500);
  if (State.user && localStorage.getItem('cleaen_onboarded')) Router.go('dashboard');
  else Router.go('landing');
  
  // Click delegation for navigation
  document.addEventListener('click', e => {
    const target = e.target.closest('[data-page]');
    if (target) {
      e.preventDefault();
      Router.go(target.dataset.page);
    }
  });
  
  // Scroll for anchor links
  document.addEventListener('click', e => {
    const target = e.target.closest('[data-scroll]');
    if (target) {
      e.preventDefault();
      const section = document.getElementById(target.dataset.scroll);
      if (section) section.scrollIntoView({ behavior: 'smooth' });
    }
  });
  
  // FAQ accordion
  document.addEventListener('click', e => {
    const question = e.target.closest('.faq-question');
    if (question) {
      const item = question.closest('.faq-item');
      const wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!wasOpen) item.classList.add('open');
    }
  });
  
  // Pricing toggle
  const pricingToggle = document.getElementById('pricing-toggle');
  if (pricingToggle) {
    pricingToggle.addEventListener('change', e => {
      const isAnnual = e.target.checked;
      document.querySelectorAll('.price-monthly').forEach(el => el.style.display = isAnnual ? 'none' : '');
      document.querySelectorAll('.price-annual').forEach(el => el.style.display = isAnnual ? '' : 'none');
    });
  }
  
  document.querySelectorAll('.modal-overlay').forEach(overlay => overlay.addEventListener('click', e => { if (e.target===overlay) closeAllModals(); }));
  if (State.user) document.querySelectorAll('.profile-avatar').forEach(el => el.textContent = State.user.avatar||'EP');
});

// ═══════════════════════════════════════
//  GOOGLE AUTH
// ═══════════════════════════════════════
function handleGoogleAuth() {
  toast('Connecting to Google...', 'Authenticating via OAuth', 'info');
  setTimeout(() => {
    State.user = { name: 'Alex Green', email: 'alex@gmail.com', avatar: 'AG', points: 0 };
    State.save();
    toast('Signed in with Google!', 'Welcome, Alex!', 'success');
    setTimeout(() => {
      if (localStorage.getItem('cleaen_onboarded')) Router.go('dashboard');
      else Router.go('onboarding');
    }, 600);
  }, 1200);
}

function handleAppleAuth() {
  toast('Connecting to Apple...', 'Authenticating via Apple ID', 'info');
  setTimeout(() => {
    State.user = { name: 'Jordan Park', email: 'jordan@icloud.com', avatar: 'JP', points: 0 };
    State.save();
    toast('Signed in with Apple!', 'Welcome, Jordan!', 'success');
    setTimeout(() => {
      if (localStorage.getItem('cleaen_onboarded')) Router.go('dashboard');
      else Router.go('onboarding');
    }, 600);
  }, 1200);
}

// ═══════════════════════════════════════
//  FOOTER MODALS
// ═══════════════════════════════════════
function openFooterModal(type) {
  const content = {
    privacy: {
      title: 'Privacy Policy',
      body: `<p style="color:var(--text-muted);line-height:1.8;margin-bottom:var(--sp-4)"><strong style="color:var(--text-primary)">Last updated: February 2026</strong></p>
      <h3 style="margin-bottom:var(--sp-3);font-family:var(--font-display)">Data We Collect</h3>
      <p style="color:var(--text-muted);line-height:1.8;margin-bottom:var(--sp-5)">Cleaen collects energy usage data, device information, and usage patterns solely to provide you with energy insights. We collect your name, email, and preferences to personalize your experience. All data is stored securely and encrypted at rest.</p>
      <h3 style="margin-bottom:var(--sp-3);font-family:var(--font-display)">How We Use Your Data</h3>
      <p style="color:var(--text-muted);line-height:1.8;margin-bottom:var(--sp-5)">Your data is used exclusively to power the Cleaen platform. We never sell your personal data to third parties. Anonymous, aggregated data may be used for platform improvements with your consent.</p>
      <h3 style="margin-bottom:var(--sp-3);font-family:var(--font-display)">Your Rights</h3>
      <p style="color:var(--text-muted);line-height:1.8;margin-bottom:var(--sp-5)">You have the right to access, correct, or delete your personal data at any time from Settings. You may also request a full data export by contacting our support team.</p>
      <h3 style="margin-bottom:var(--sp-3);font-family:var(--font-display)">Contact</h3>
      <p style="color:var(--text-muted);line-height:1.8">Privacy inquiries: <span style="color:var(--green-primary)">privacy@cleaen.io</span></p>`
    },
    terms: {
      title: 'Terms of Service',
      body: `<p style="color:var(--text-muted);line-height:1.8;margin-bottom:var(--sp-4)"><strong style="color:var(--text-primary)">Effective: February 2026</strong></p>
      <h3 style="margin-bottom:var(--sp-3);font-family:var(--font-display)">Acceptance of Terms</h3>
      <p style="color:var(--text-muted);line-height:1.8;margin-bottom:var(--sp-5)">By accessing or using Cleaen, you agree to be bound by these Terms of Service. If you do not agree, please do not use our platform.</p>
      <h3 style="margin-bottom:var(--sp-3);font-family:var(--font-display)">Platform Use</h3>
      <p style="color:var(--text-muted);line-height:1.8;margin-bottom:var(--sp-5)">Cleaen is provided for personal and commercial energy monitoring purposes. You agree not to reverse engineer, scrape, or misuse the platform.</p>
      <h3 style="margin-bottom:var(--sp-3);font-family:var(--font-display)">Limitation of Liability</h3>
      <p style="color:var(--text-muted);line-height:1.8;margin-bottom:var(--sp-5)">Energy data displayed is for educational purposes. Cleaen does not guarantee accuracy of real-time consumption figures.</p>
      <h3 style="margin-bottom:var(--sp-3);font-family:var(--font-display)">Subscriptions</h3>
      <p style="color:var(--text-muted);line-height:1.8">Subscriptions auto-renew monthly. Cancel anytime from Settings with no further charges.</p>`
    },
    contact: {
      title: 'Contact Us',
      body: `<p style="color:var(--text-muted);line-height:1.8;margin-bottom:var(--sp-8)">We're here to help. Our team responds within 24 hours.</p>
      <div style="display:flex;flex-direction:column;gap:var(--sp-4);margin-bottom:var(--sp-8)">
        ${[['📧','General','hello@cleaen.io'],['🛠️','Support','support@cleaen.io'],['💼','Enterprise','sales@cleaen.io'],['🔐','Privacy','privacy@cleaen.io']].map(([icon,label,email]) => `
          <div class="card" style="display:flex;align-items:center;gap:var(--sp-4)">
            <span style="font-size:24px">${icon}</span>
            <div><div style="font-weight:600">${label}</div><div style="color:var(--green-primary);font-size:14px">${email}</div></div>
          </div>`).join('')}
      </div>
      <div class="form-group" style="margin-bottom:var(--sp-4)"><label class="form-label">Your Message</label><textarea class="form-input form-textarea" placeholder="How can we help?"></textarea></div>
      <button class="btn btn-primary w-full btn-lg" onclick="toast('Message sent!','We will get back to you within 24 hours.','success');closeModal('footer')">Send Message</button>`
    },
    support: {
      title: 'Help & Support',
      body: `<div style="display:flex;flex-direction:column;gap:var(--sp-3)">
        ${[['🚀','Getting Started','Set up your account and connect devices in under 5 minutes.'],['💡','Managing Devices','Add, configure, and set limits for all your smart home devices.'],['📊','Reading Analytics','Understand your energy graphs and what your Cleaen Score means.'],['🏆','Challenges','How the challenge system and leaderboard ranking works.'],['🔔','Alerts Setup','Configure alerts for high usage and peak hour events.'],['🔌','API Integration','Connect Cleaen to your smart home hub or solar inverter.']].map(([icon,title,desc]) => `
          <div class="card" style="cursor:pointer" onclick="toast('${title}','Opening documentation...','info')">
            <div style="display:flex;align-items:center;gap:var(--sp-3)">
              <span style="font-size:22px">${icon}</span>
              <div><div style="font-weight:600;margin-bottom:2px">${title}</div><div style="font-size:13px;color:var(--text-muted)">${desc}</div></div>
              <span style="margin-left:auto;color:var(--text-muted);font-size:18px">›</span>
            </div>
          </div>`).join('')}
      </div>`
    }
  };
  const c = content[type];
  if (!c) return;
  const modal = document.getElementById('modal-footer');
  if (!modal) return;
  modal.querySelector('.modal-title').textContent = c.title;
  modal.querySelector('.modal-body').innerHTML = c.body;
  openModal('footer');
}

function confirmDelete() {
  if (confirm('This will permanently delete your account and all data. Are you sure?')) {
    localStorage.clear();
    toast('Account deleted', 'Redirecting...', 'info');
    setTimeout(() => Router.go('landing'), 1500);
  }
}
