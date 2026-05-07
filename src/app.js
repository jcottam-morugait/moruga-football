// ── DATA ─────────────────────────────────────────────────────────────────────
var CATS = {
  daily:[
    {id:'d-backups',icon:'&#128190;',name:'Backup Verification',items:[
      {l:'Verify all backup jobs completed with no failures',p:'critical'},
      {l:'Review backup job logs for errors or warnings',p:'critical'},
      {l:'Confirm offsite and cloud backup sync completed',p:'high'},
      {l:'Verify backup storage capacity — alert if over 80% full',p:'high'},
      {l:'Check backup agent status on all managed servers',p:'high'},
      {l:'Confirm M365 and Google Workspace backups completed',p:'high'},
    ]},
    {id:'d-servers',icon:'&#128421;',name:'Server Health',items:[
      {l:'CPU utilization on all servers — flag if sustained over 85%',p:'critical'},
      {l:'RAM usage on all servers — flag if over 90%',p:'critical'},
      {l:'Disk space on all volumes — alert if over 85% full',p:'critical'},
      {l:'Verify critical services running: AD, DNS, DHCP, SQL, Print',p:'critical'},
      {l:'Review Windows Event Viewer for critical and error events',p:'high'},
      {l:'Check server uptime — investigate any unexpected reboots',p:'high'},
      {l:'Review RMM alert dashboard — ticket or clear all pending',p:'critical'},
    ]},
    {id:'d-network',icon:'&#127758;',name:'Network and Circuits',items:[
      {l:'Verify all WAN and internet circuits are UP',p:'critical'},
      {l:'Check circuit failover — backup ISP healthy and standing by',p:'critical'},
      {l:'VPN tunnels site-to-site and remote access all UP',p:'critical'},
      {l:'Review firewall logs for blocked traffic spikes or anomalies',p:'high'},
      {l:'Check bandwidth utilization — flag circuits over 80%',p:'normal'},
      {l:'Wireless controller — all APs online and healthy',p:'normal'},
    ]},
    {id:'d-security',icon:'&#128272;',name:'Security',items:[
      {l:'Review EDR and AV alerts (CrowdStrike, SentinelOne, Defender)',p:'critical'},
      {l:'Check failed login attempts and brute force alerts',p:'critical'},
      {l:'DNS filtering logs — no malicious domains resolved',p:'high'},
      {l:'Email security platform — no quarantine overflow or outage',p:'normal'},
    ]},
    {id:'d-cloud',icon:'&#9729;',name:'Cloud and M365',items:[
      {l:'Check Microsoft 365 Service Health Dashboard for incidents',p:'critical'},
      {l:'Exchange mail flow — no stuck or queued messages',p:'critical'},
      {l:'Azure AD sync health — no errors in AAD Connect',p:'high'},
      {l:'Verify Azure and cloud infrastructure status',p:'high'},
    ]},
    {id:'d-tickets',icon:'&#127915;',name:'Ticketing and SLA',items:[
      {l:'Review all open P1 and Critical tickets — active work or escalated',p:'critical'},
      {l:'Check SLA breach warnings — respond before breach occurs',p:'critical'},
      {l:'Triage and assign new overnight and unassigned tickets',p:'high'},
      {l:'Update all in-progress tickets with current status notes',p:'high'},
      {l:'Check for tickets aging over 5 days without update',p:'high'},
    ]},
  ],
  weekly:[
    {id:'w-backups',icon:'&#128190;',name:'Backup Deep Check',items:[
      {l:'Test restore on 1 random backup file per client rotating clients',p:'critical',n:'Document restore result in ticket'},
      {l:'Review backup retention policy — old jobs purged correctly',p:'high'},
      {l:'Verify backup reports emailed to clients if applicable',p:'normal'},
      {l:'Check BMR bare metal restore backup status on critical servers',p:'high'},
      {l:'Review backup window timing — no overlap with business hours',p:'normal'},
    ]},
    {id:'w-patching',icon:'&#128295;',name:'Patching and Updates',items:[
      {l:'Review patch deployment results from the week',p:'high'},
      {l:'Investigate and remediate any failed patch jobs',p:'high'},
      {l:'Review reboot-pending devices — schedule if over 7 days',p:'normal'},
      {l:'Check for new critical or zero-day vulnerabilities via CISA KEV',p:'high',n:'CISA KEV and vendor bulletins'},
      {l:'Confirm third-party software patches applied (Adobe, Java, etc)',p:'normal'},
      {l:'Review patch ring progress: Test then Pilot then Broad',p:'normal'},
    ]},
    {id:'w-security',icon:'&#128272;',name:'Security Review',items:[
      {l:'Review all EDR detections and remediations for the week',p:'critical'},
      {l:'Check patch status — flag any critical patches over 7 days outstanding',p:'high'},
      {l:'Review dark web and credential breach monitoring alerts',p:'high'},
      {l:'Audit recently created or modified admin accounts',p:'high'},
      {l:'Review MFA enrollment — flag any users not enrolled',p:'high'},
      {l:'Check Conditional Access policy logs for anomalies',p:'normal'},
    ]},
    {id:'w-network',icon:'&#127758;',name:'Network Review',items:[
      {l:'Review switch logs for port errors, flapping, and CRC errors',p:'normal'},
      {l:'Check DHCP pool utilization across all scopes',p:'normal'},
      {l:'Review SD-WAN and MPLS SLA metrics for the week',p:'high'},
      {l:'Verify firewall firmware — flag if behind current release',p:'normal'},
      {l:'Review VPN user logs — flag unusual access times or locations',p:'high'},
    ]},
    {id:'w-servers',icon:'&#128421;',name:'Server Deep Check',items:[
      {l:'Review virtualization host health (VMware and Hyper-V)',p:'high'},
      {l:'Check server room and data center temperature logs',p:'normal'},
      {l:'Review Windows Update history — confirm all servers current',p:'high'},
      {l:'Check time sync NTP on all servers — drift under 5 seconds',p:'normal'},
      {l:'Review disk health SMART data on physical servers',p:'high'},
      {l:'Check UPS battery status and runtime estimates',p:'high'},
    ]},
    {id:'w-maintenance',icon:'&#128197;',name:'Maintenance Window Review',items:[
      {l:'Review scheduled maintenance windows for next 7 days',p:'high'},
      {l:'Confirm change requests have CAB approval if required',p:'normal'},
      {l:'Send maintenance notifications to affected clients',p:'high'},
      {l:'Confirm rollback plans documented for major changes',p:'high'},
    ]},
  ],
  monthly:[
    {id:'m-security',icon:'&#128272;',name:'Security and Compliance',items:[
      {l:'Run full vulnerability scan on all managed endpoints',p:'critical'},
      {l:'Review and action vulnerability scan report findings',p:'critical'},
      {l:'Audit all admin and privileged accounts — remove stale access',p:'critical'},
      {l:'Review firewall rules — remove unused or overly permissive rules',p:'high'},
      {l:'Confirm compliance scan completed (CIS, HIPAA, PCI as applicable)',p:'high'},
      {l:'Review security awareness training completion rates per client',p:'normal'},
      {l:'Check SSL certificate expiry — flag certs expiring within 60 days',p:'high'},
    ]},
    {id:'m-backups',icon:'&#128190;',name:'Backup and DR Review',items:[
      {l:'Full DR test — simulate restore of critical server per client',p:'critical',n:'Document RTO and RPO results'},
      {l:'Review backup storage growth trends — forecast capacity needs',p:'high'},
      {l:'Confirm offsite media rotation completed if physical',p:'normal'},
      {l:'Update DR runbooks with any infrastructure changes',p:'high'},
      {l:'Verify backup encryption keys are stored securely',p:'high'},
    ]},
    {id:'m-capacity',icon:'&#128200;',name:'Capacity and Performance',items:[
      {l:'Review server CPU, RAM, and disk trends over past 30 days',p:'high'},
      {l:'Check storage growth across all clients — forecast needs',p:'high'},
      {l:'Review internet circuit utilization trends',p:'normal'},
      {l:'Identify performance bottlenecks and open improvement tickets',p:'normal'},
      {l:'Review VM resource allocation — right-size where needed',p:'normal'},
    ]},
    {id:'m-licensing',icon:'&#128220;',name:'Licensing and Asset Review',items:[
      {l:'Audit M365 license assignments — remove licenses for departed users',p:'high'},
      {l:'Review software license compliance across all clients',p:'high'},
      {l:'Check hardware warranty expiry — flag anything under 6 months',p:'high'},
      {l:'Update asset inventory with any new or decommissioned hardware',p:'normal'},
      {l:'Review domain and SSL certificate renewal schedule',p:'high'},
    ]},
    {id:'m-reporting',icon:'&#128202;',name:'Client Reporting',items:[
      {l:'Generate monthly service report for each client',p:'high'},
      {l:'Review SLA compliance metrics for the month',p:'critical'},
      {l:'Document any recurring issues for QBR discussion',p:'normal'},
      {l:'Review open project status and update project notes',p:'normal'},
      {l:'Confirm all invoicing is accurate and submitted',p:'high'},
    ]},
    {id:'m-docs',icon:'&#128196;',name:'Documentation Review',items:[
      {l:'Update network diagrams for any topology changes',p:'normal'},
      {l:'Review and update runbooks and SOPs for accuracy',p:'normal'},
      {l:'Update client IT documentation in documentation platform',p:'high'},
      {l:'Archive resolved tickets and update knowledge base articles',p:'normal'},
    ]},
  ],
  quarterly:[
    {id:'q-security',icon:'&#128272;',name:'Security Review',items:[
      {l:'Full penetration test or vulnerability assessment per client scope',p:'critical'},
      {l:'Review and update incident response plan',p:'high'},
      {l:'Audit all user accounts — disable or remove inactive accounts',p:'critical'},
      {l:'Review privileged access — confirm least privilege is enforced',p:'critical'},
      {l:'Test and document MFA recovery procedures for all clients',p:'high'},
      {l:'Review security policies — update any outdated procedures',p:'high'},
      {l:'Phishing simulation test — review results and follow up training',p:'high'},
    ]},
    {id:'q-infrastructure',icon:'&#128421;',name:'Infrastructure Review',items:[
      {l:'Review server hardware health — check for failing components',p:'high'},
      {l:'Audit virtualization platform — remove orphaned VMs and snapshots',p:'high'},
      {l:'Review and test failover and HA configurations',p:'critical'},
      {l:'Confirm all server OS versions are within support lifecycle',p:'high'},
      {l:'Review storage arrays — check for degraded volumes or failed drives',p:'critical'},
      {l:'Audit firewall firmware versions across all managed clients',p:'high'},
    ]},
    {id:'q-backup',icon:'&#128190;',name:'Backup and DR Validation',items:[
      {l:'Full DR tabletop exercise with client stakeholders',p:'critical',n:'Document results and action items'},
      {l:'Validate RTO and RPO targets are still being met',p:'critical'},
      {l:'Review and update DR runbooks for any infrastructure changes',p:'high'},
      {l:'Test cloud failover or replica environment if applicable',p:'high'},
      {l:'Audit backup encryption and key management',p:'high'},
    ]},
    {id:'q-reporting',icon:'&#128202;',name:'Client Business Review',items:[
      {l:'Prepare quarterly business review (QBR) deck per client',p:'high'},
      {l:'Review SLA performance trends for the quarter',p:'critical'},
      {l:'Present recurring issue summary and remediation plan',p:'high'},
      {l:'Review contract and scope — identify upsell or coverage gaps',p:'normal'},
      {l:'Collect client satisfaction feedback',p:'normal'},
    ]},
    {id:'q-capacity',icon:'&#128200;',name:'Capacity Planning',items:[
      {l:'Review 90-day CPU, RAM, and disk trending per client',p:'high'},
      {l:'Forecast hardware refresh needs for next 12 months',p:'high'},
      {l:'Review licensing trends — rightsizing opportunities',p:'normal'},
      {l:'Document any capacity recommendations in client portal',p:'normal'},
    ]},
  ],
  semiannual:[
    {id:'sa-security',icon:'&#128272;',name:'Security Deep Review',items:[
      {l:'Full security policy review and update across all clients',p:'critical'},
      {l:'Review and test full incident response procedure end-to-end',p:'critical'},
      {l:'Conduct tabletop ransomware response exercise',p:'critical'},
      {l:'Review all third-party vendor access and integrations',p:'high'},
      {l:'Audit SIEM rules and alert thresholds — tune false positives',p:'high'},
      {l:'Review cyber insurance requirements — confirm coverage is current',p:'high'},
    ]},
    {id:'sa-infrastructure',icon:'&#128421;',name:'Infrastructure Audit',items:[
      {l:'Full hardware inventory audit — reconcile against asset register',p:'high'},
      {l:'Review all network diagrams — update for any changes',p:'high'},
      {l:'Audit switch and router configurations — remove unused rules',p:'high'},
      {l:'Review wireless infrastructure — coverage, security, firmware',p:'normal'},
      {l:'Test UPS and generator failover under load if applicable',p:'critical'},
      {l:'Review physical security of server rooms and data closets',p:'high'},
    ]},
    {id:'sa-backup',icon:'&#128190;',name:'Backup and DR Full Test',items:[
      {l:'Full bare metal restore test for at least one critical server per client',p:'critical',n:'Document time to restore'},
      {l:'Validate offsite backup integrity — full read verification',p:'critical'},
      {l:'Review and renegotiate backup storage contracts if needed',p:'normal'},
      {l:'Update business continuity plan with any org changes',p:'high'},
    ]},
    {id:'sa-compliance',icon:'&#128220;',name:'Compliance Review',items:[
      {l:'Run semi-annual compliance assessment (HIPAA, PCI, CIS as applicable)',p:'critical'},
      {l:'Review audit logs retention — confirm meeting compliance requirements',p:'high'},
      {l:'Review data classification and handling procedures',p:'high'},
      {l:'Confirm employee security training completion rates',p:'high'},
      {l:'Review privacy policies and data processing agreements',p:'normal'},
    ]},
    {id:'sa-contracts',icon:'&#128221;',name:'Contracts and Licensing',items:[
      {l:'Review all client contracts — upcoming renewals in next 6 months',p:'high'},
      {l:'Audit all software licenses — remove unused, add needed',p:'high'},
      {l:'Review vendor contracts and support agreements',p:'normal'},
      {l:'Confirm all warranties and support contracts are current',p:'high'},
    ]},
  ],
  annual:[
    {id:'a-security',icon:'&#128272;',name:'Annual Security Program Review',items:[
      {l:'Full annual security risk assessment per client',p:'critical'},
      {l:'Review and rewrite information security policy',p:'critical'},
      {l:'Annual penetration test by third-party firm if in scope',p:'critical'},
      {l:'Review all security tool contracts — renewals and alternatives',p:'high'},
      {l:'Annual security awareness training program review',p:'high'},
      {l:'Review cyber insurance policy — update coverage if needed',p:'high'},
      {l:'Document lessons learned from all security incidents in the year',p:'high'},
    ]},
    {id:'a-infrastructure',icon:'&#128421;',name:'Infrastructure Lifecycle Review',items:[
      {l:'Full hardware lifecycle review — identify end-of-life equipment',p:'critical'},
      {l:'Create or update 3-year technology roadmap per client',p:'high'},
      {l:'Review all end-of-support OS and application versions',p:'critical'},
      {l:'Audit network infrastructure — switches, routers, firewalls',p:'high'},
      {l:'Review data center or server room physical infrastructure',p:'high'},
      {l:'Test full disaster recovery scenario with documented results',p:'critical'},
    ]},
    {id:'a-backup',icon:'&#128190;',name:'Annual DR and BCP Review',items:[
      {l:'Full business continuity plan review and update',p:'critical'},
      {l:'Test and document full disaster recovery from offsite backup',p:'critical'},
      {l:'Review and update emergency contact lists for all clients',p:'high'},
      {l:'Validate cloud DR environment matches current production state',p:'high'},
      {l:'Archive and rotate annual backup media if physical',p:'normal'},
    ]},
    {id:'a-compliance',icon:'&#128220;',name:'Annual Compliance and Audit',items:[
      {l:'Annual compliance audit (HIPAA, PCI, SOC2 as applicable)',p:'critical'},
      {l:'Review and renew all compliance certifications',p:'critical'},
      {l:'Annual privacy impact assessment',p:'high'},
      {l:'Review all data retention and deletion schedules',p:'high'},
      {l:'Confirm all staff security certifications are current',p:'normal'},
    ]},
    {id:'a-business',icon:'&#128200;',name:'Annual Business Review',items:[
      {l:'Full annual technology review with each client executive',p:'high'},
      {l:'Review MSA and SOW agreements — update for scope changes',p:'critical'},
      {l:'Annual pricing review — adjust for inflation and scope',p:'high'},
      {l:'Document client technology goals for the coming year',p:'high'},
      {l:'Review internal team performance and training needs',p:'normal'},
      {l:'Update all client documentation and runbooks',p:'high'},
    ]},
  ]
};

var checks={}, catOpen={}, activeTab='daily';
var ALL_TABS=['daily','weekly','monthly','quarterly','semiannual','annual'];
// history: { taskKey: [ {id, ts, tech, status, reason, note, tab, catName, taskLabel} ] }
var history={};
var techNotes=[];
var LS_HIST='football_history_v1';
var currentLogKey=null, currentLogTab=null;

// ── PERSISTENCE ──────────────────────────────────────────────────────────────
function saveHistory(){ try{localStorage.setItem(LS_HIST,JSON.stringify(history));}catch(e){} }
function loadHistory(){ try{var d=localStorage.getItem(LS_HIST);if(d)history=JSON.parse(d);}catch(e){} }
function saveTechNotes(){ try{localStorage.setItem('football_technotes_v1',JSON.stringify(techNotes));}catch(e){} }
function loadTechNotes(){ try{var d=localStorage.getItem('football_technotes_v1');if(d)techNotes=JSON.parse(d);}catch(e){} }

// ── INIT ─────────────────────────────────────────────────────────────────────
function initChecks(){
  loadHistory();
  loadTechNotes();
  ALL_TABS.forEach(function(tab){
    CATS[tab].forEach(function(cat){
      if(!(cat.id in catOpen)) catOpen[cat.id]=true;
      cat.items.forEach(function(item,idx){
        var k=cat.id+'_'+idx;
        if(!(k in checks)) checks[k]=false;
        if(!history[k]) history[k]=[];
      });
    });
  });
}

// ── TABS ─────────────────────────────────────────────────────────────────────
function switchTab(tab){
  activeTab=tab;
  ALL_TABS.forEach(function(t){
    document.getElementById('panel-'+t).classList.toggle('active',t===tab);
    var b=document.getElementById('tab-'+t);
    b.className='tab-btn'+(t===tab?' active-'+t:'');
  });
  updateGlobalPct();
}

// ── BUILD ─────────────────────────────────────────────────────────────────────
function buildTab(tab){
  var col=document.getElementById('col-'+tab);
  col.innerHTML='';
  CATS[tab].forEach(function(cat,ci){
    var done=cat.items.filter(function(it,i){return checks[cat.id+'_'+i];}).length;
    var total=cat.items.length;
    var pct=total?Math.round(done/total*100):0;
    var isOpen=catOpen[cat.id]!==false;
    var div=document.createElement('div');
    div.className='category';
    div.style.animationDelay=(ci*0.04)+'s';

    var itemsHtml=cat.items.map(function(item,idx){
      var k=cat.id+'_'+idx;
      var isChecked=checks[k]==='checked';
      var isSkipped=checks[k]==='skipped';
      var hcount=(history[k]||[]).length;
      var lastEntry=hcount>0?history[k][hcount-1]:null;
      var metaHtml='';
      if(lastEntry){
        metaHtml='<div class="item-meta">Last: '+lastEntry.tech+' &bull; '+lastEntry.ts+'</div>';
      }
      var itemNote=item.n?'<div class="item-meta" style="color:var(--text-dim)">i '+item.n+'</div>':'';
      var cls='check-item'+(isChecked?' checked':isSkipped?' skipped':'');
      return '<div class="'+cls+'" data-key="'+k+'" data-cat="'+cat.id+'" data-tab="'+tab+'">'+
        '<div class="checkbox" data-ck="'+k+'" data-cc="'+cat.id+'" data-ct="'+tab+'">'+
          '<span class="checkmark">&#10003;</span>'+
          '<span class="skipmark">&#10005;</span>'+
        '</div>'+
        '<div class="item-content">'+
          '<div class="item-label-wrap">'+
            '<span class="item-label" id="itemlabel_'+k+'">'+item.l+'</span>'+
            '<button class="edit-item-btn" data-ei="'+idx+'" data-ec="'+cat.id+'" data-et="'+tab+'" title="Edit item">&#9998;</button>'+
          '</div>'+
          itemNote+metaHtml+
        '</div>'+
        '<span class="item-priority priority-'+item.p+'">'+item.p+'</span>'+
        '<div class="item-btns">'+
          '<button class="hist-btn'+(hcount>0?' has-history':'')+'" data-hk="'+k+'" data-hl="'+encodeURIComponent(item.l)+'" data-hc="'+encodeURIComponent(cat.name)+'" data-ht="'+tab+'" title="Log entry / view history">&#128221; '+(hcount>0?hcount:'log')+'</button>'+
          '<button class="del-item-btn" data-di="'+idx+'" data-dc="'+cat.id+'" data-dt="'+tab+'" title="Remove">&#10005;</button>'+
        '</div>'+
        '</div>';
    }).join('');

    div.innerHTML=
      '<div class="cat-header" data-catid="'+cat.id+'">'+
        '<div class="cat-left">'+
          '<span class="cat-icon">'+cat.icon+'</span>'+
          '<span class="cat-name" id="catname_'+cat.id+'">'+cat.name+'</span>'+
          '<button class="edit-cat-btn" data-editcat="'+cat.id+'" data-edittab="'+tab+'" title="Rename section">&#9998;</button>'+
          '<span class="cat-progress" id="prog_'+cat.id+'">'+done+'/'+total+'</span>'+
          '<button class="del-cat-btn" data-delcat="'+cat.id+'" data-deltab="'+tab+'">&#128465; Delete</button>'+
        '</div>'+
        '<span class="cat-chevron'+(isOpen?'':' closed')+'" id="chev_'+cat.id+'">&#9660;</span>'+
      '</div>'+
      '<div class="cat-bar"><div class="cat-bar-fill fill-'+tab+'" id="bar_'+cat.id+'" style="width:'+pct+'%"></div></div>'+
      '<div class="cat-body" id="body_'+cat.id+'" style="display:'+(isOpen?'block':'none')+'">'+
        itemsHtml+
        '<div class="add-item-row">'+
          '<input class="add-input" placeholder="Add custom check..." id="addInput_'+cat.id+'">'+
          '<button class="add-btn" data-ac="'+cat.id+'" data-at="'+tab+'">+</button>'+
        '</div>'+
      '</div>';
    col.appendChild(div);
  });

  col.onclick=function(e){
    // Del item
    var di=e.target.closest('[data-di]');
    if(di){e.stopPropagation();deleteItem(di.dataset.dt,di.dataset.dc,parseInt(di.dataset.di));return;}
    // Del cat
    var dc=e.target.closest('.del-cat-btn');
    if(dc){e.stopPropagation();deleteCategory(dc.dataset.deltab,dc.dataset.delcat);return;}
    // Edit cat name
    var ec=e.target.closest('.edit-cat-btn');
    if(ec){e.stopPropagation();startEditCat(ec.dataset.edittab,ec.dataset.editcat);return;}
    // Edit item label
    var ei=e.target.closest('.edit-item-btn');
    if(ei){e.stopPropagation();startEditItem(ei.dataset.et,ei.dataset.ec,parseInt(ei.dataset.ei));return;}
    // Hist/log btn
    var hb=e.target.closest('.hist-btn');
    if(hb){e.stopPropagation();openLogModal(hb.dataset.ht,hb.dataset.hk,decodeURIComponent(hb.dataset.hl),decodeURIComponent(hb.dataset.hc));return;}
    // Checkbox click
    var cb=e.target.closest('.checkbox');
    if(cb){e.stopPropagation();quickCheck(cb.dataset.ct,cb.dataset.cc,cb.dataset.ck);return;}
    // Cat header (not on any button)
    var hd=e.target.closest('.cat-header');
    if(hd&&!e.target.closest('button')){toggleCat(hd.dataset.catid);return;}
    // Add btn
    var ab=e.target.closest('[data-ac]');
    if(ab){addItem(ab.dataset.at,ab.dataset.ac);return;}
  };
  col.onkeydown=function(e){
    if(e.key==='Enter'){var inp=e.target.closest('.add-input');if(inp){addItem(tab,inp.id.replace('addInput_',''));}}
  };
}

function buildAll(){ALL_TABS.forEach(function(t){buildTab(t);});updateStats();}

// ── TOGGLE CAT ────────────────────────────────────────────────────────────────
function toggleCat(id){
  catOpen[id]=!catOpen[id];
  var b=document.getElementById('body_'+id),c=document.getElementById('chev_'+id);
  if(b)b.style.display=catOpen[id]?'block':'none';
  if(c)c.className='cat-chevron'+(catOpen[id]?'':' closed');
}

// ── INLINE EDIT SECTION NAME ──────────────────────────────────────────────────
function startEditCat(tab, catId){
  var cat=CATS[tab]&&CATS[tab].find(function(c){return c.id===catId;});
  if(!cat)return;
  var span=document.getElementById('catname_'+catId);
  if(!span||span.querySelector('input'))return; // already editing
  var current=cat.name;
  var inp=document.createElement('input');
  inp.className='cat-name-input';
  inp.value=current;
  inp.onclick=function(e){e.stopPropagation();}; 
  inp.onkeydown=function(e){
    if(e.key==='Enter'){e.preventDefault();commitEditCat(tab,catId,inp.value,span);}
    if(e.key==='Escape'){span.textContent=current;}
  };
  inp.onblur=function(){commitEditCat(tab,catId,inp.value,span);};
  span.textContent='';
  span.appendChild(inp);
  inp.focus();inp.select();
}

function commitEditCat(tab,catId,val,span){
  var cat=CATS[tab]&&CATS[tab].find(function(c){return c.id===catId;});
  if(!cat)return;
  var name=val.trim()||cat.name;
  cat.name=name;
  span.textContent=name; // reset span content without full rebuild
  // Update hist-btn data for any items in this cat
  updateStats();
}

// ── INLINE EDIT ITEM LABEL ────────────────────────────────────────────────────
function startEditItem(tab,catId,idx){
  var cat=CATS[tab]&&CATS[tab].find(function(c){return c.id===catId;});
  if(!cat||!cat.items[idx])return;
  var key=catId+'_'+idx;
  var span=document.getElementById('itemlabel_'+key);
  if(!span||span.querySelector('input'))return;
  var current=cat.items[idx].l;
  var inp=document.createElement('input');
  inp.className='item-label-input';
  inp.value=current;
  inp.onclick=function(e){e.stopPropagation();};
  inp.onkeydown=function(e){
    if(e.key==='Enter'){e.preventDefault();commitEditItem(tab,catId,idx,inp.value,span);}
    if(e.key==='Escape'){span.textContent=current;}
  };
  inp.onblur=function(){commitEditItem(tab,catId,idx,inp.value,span);};
  span.textContent='';
  span.appendChild(inp);
  inp.focus();inp.select();
}

function commitEditItem(tab,catId,idx,val,span){
  var cat=CATS[tab]&&CATS[tab].find(function(c){return c.id===catId;});
  if(!cat||!cat.items[idx])return;
  var label=val.trim()||cat.items[idx].l;
  cat.items[idx].l=label;
  span.textContent=label;
  // update the hist-btn data attribute so the log modal shows the new label
  var key=catId+'_'+idx;
  var hb=span.closest('.check-item')&&span.closest('.check-item').querySelector('.hist-btn');
  if(hb) hb.dataset.hl=encodeURIComponent(label);
}

// ── QUICK CHECK (checkbox click — opens log modal for status) ─────────────────
function quickCheck(tab, catId, key){
  var cat=CATS[tab]&&CATS[tab].find(function(c){return c.id===catId;});
  if(!cat)return;
  var idx=parseInt(key.split('_').pop());
  var item=cat.items[idx];
  if(!item)return;
  openLogModal(tab, key, item.l, cat.name);
}

// ── LOG MODAL ─────────────────────────────────────────────────────────────────
function openLogModal(tab, key, label, catName){
  currentLogKey=key;
  currentLogTab=tab;
  document.getElementById('logModalTitle').textContent='Log Entry';
  document.getElementById('logTaskLabel').textContent=label;
  document.getElementById('logStatus').value='completed';
  document.getElementById('logReason').value='';
  document.getElementById('logNote').value='';
  document.getElementById('logTech').value=document.getElementById('techName').value||document.getElementById('techNameSecondary').value||'';
  document.getElementById('logReasonRow').style.display='none';
  // pre-fill tech
  document.getElementById('logModal').classList.add('open');
  // show existing entries below form
  renderHistoryInLog(key, label, catName);
}

document.addEventListener('change',function(e){
  if(e.target.id==='logStatus'){
    document.getElementById('logReasonRow').style.display=e.target.value==='skipped'?'':'none';
  }
});

function renderHistoryInLog(key, label, catName){
  // append history below form if entries exist
  var existing=document.getElementById('logHistorySection');
  if(existing) existing.remove();
  var entries=history[key]||[];
  if(!entries.length) return;
  var sec=document.createElement('div');
  sec.id='logHistorySection';
  sec.style.marginTop='20px';
  sec.innerHTML='<div class="modal-label" style="margin-bottom:10px;">Previous Entries ('+entries.length+')</div>'+
    '<div class="hist-entries">'+renderEntries(entries, key)+'</div>';
  document.getElementById('logForm').parentNode.appendChild(sec);
  attachEntryDeleteHandlers();
}

function renderEntries(entries, key){
  if(!entries.length) return '<div class="no-hist">No history logged yet</div>';
  return entries.slice().reverse().map(function(e,ri){
    var cls='hist-entry he-'+e.status;
    var statusLabel=e.status==='completed'?'Completed':e.status==='skipped'?'Not Completed':'Note';
    var realIdx=entries.length-1-ri;
    return '<div class="'+cls+'" data-ekey="'+key+'" data-eidx="'+realIdx+'">'+
      '<div class="he-top">'+
        '<span class="he-status">'+statusLabel+'</span>'+
        '<div style="display:flex;align-items:center;gap:8px;">'+
          '<div class="he-meta">'+e.ts+'</div>'+
          '<button class="he-del" data-ekey="'+key+'" data-eidx="'+realIdx+'" title="Delete entry">&#128465;</button>'+
        '</div>'+
      '</div>'+
      '<div class="he-tech">&#128100; '+e.tech+'</div>'+
      (e.reason?'<div class="he-reason">'+e.reason+'</div>':'')+
      (e.note?'<div class="he-note">'+e.note+'</div>':'')+
    '</div>';
  }).join('');
}

function attachEntryDeleteHandlers(){
  document.querySelectorAll('.he-del').forEach(function(btn){
    btn.onclick=function(e){
      e.stopPropagation();
      var key=btn.dataset.ekey, idx=parseInt(btn.dataset.eidx);
      if(!confirm('Delete this log entry?')) return;
      if(history[key]) history[key].splice(idx,1);
      saveHistory();
      var cat=findCatByKey(key);
      if(cat) renderHistoryInLog(key, findItemLabel(key), cat.name);
      buildAll();
    };
  });
}

function findCatByKey(key){
  var found=null;
  ALL_TABS.forEach(function(tab){
    CATS[tab].forEach(function(cat){
      cat.items.forEach(function(item,idx){
        if(cat.id+'_'+idx===key) found=cat;
      });
    });
  });
  return found;
}
function findItemLabel(key){
  var found='';
  ALL_TABS.forEach(function(tab){
    CATS[tab].forEach(function(cat){
      cat.items.forEach(function(item,idx){
        if(cat.id+'_'+idx===key) found=item.l;
      });
    });
  });
  return found;
}
function findTabByKey(key){
  var found='daily';
  ALL_TABS.forEach(function(tab){
    CATS[tab].forEach(function(cat){
      cat.items.forEach(function(item,idx){
        if(cat.id+'_'+idx===key) found=tab;
      });
    });
  });
  return found;
}

function saveLogEntry(){
  var status=document.getElementById('logStatus').value;
  var reason=document.getElementById('logReason').value.trim();
  var note=document.getElementById('logNote').value.trim();
  var tech=document.getElementById('logTech').value.trim()||'Unknown';
  if(status==='skipped'&&!reason){
    document.getElementById('logReason').focus();
    document.getElementById('logReason').style.borderColor='var(--red)';
    return;
  }
  var now=new Date();
  var ts=now.toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})+' '+now.toLocaleTimeString('en-US',{hour:'2-digit',minute:'2-digit'});
  var key=currentLogKey, tab=currentLogTab;
  if(!history[key]) history[key]=[];
  history[key].push({id:Date.now(),ts:ts,tech:tech,status:status,reason:reason,note:note,tab:tab});
  // Update check state
  if(status==='completed') checks[key]='checked';
  else if(status==='skipped') checks[key]='skipped';
  // note-only doesn't change check state
  saveHistory();
  closeModal('logModal');
  buildAll();
}

// ── HISTORY MODAL (standalone) ───────────────────────────────────────────────
function openHistoryModal(key, label, catName){
  document.getElementById('historyModalTitle').textContent='Task History';
  document.getElementById('historyModalTask').textContent=label;
  var entries=history[key]||[];
  document.getElementById('historyEntries').innerHTML=renderEntries(entries, key);
  document.getElementById('historyModal').classList.add('open');
  attachEntryDeleteHandlers();
}

// ── FULL HISTORY ──────────────────────────────────────────────────────────────
var fhFilter='all';
function openFullHistory(){
  fhFilter='all';
  document.querySelectorAll('.fh-filter').forEach(function(b){b.classList.toggle('active',b.dataset.fh==='all');});
  renderFullHistoryTable();
  document.getElementById('fullHistoryModal').classList.add('open');
}

function filterFullHistory(f, btn){
  fhFilter=f;
  document.querySelectorAll('.fh-filter').forEach(function(b){b.classList.toggle('active',b.dataset.fh===f);});
  renderFullHistoryTable();
}

function renderFullHistoryTable(){
  // Gather all entries
  var all=[];
  ALL_TABS.forEach(function(tab){
    CATS[tab].forEach(function(cat){
      cat.items.forEach(function(item,idx){
        var key=cat.id+'_'+idx;
        (history[key]||[]).forEach(function(entry){
          all.push({ts:entry.ts,tsRaw:entry.id||0,tech:entry.tech,status:entry.status,tab:tab,cat:cat.name,task:item.l,reason:entry.reason,note:entry.note,key:key,eidx:(history[key]||[]).indexOf(entry)});
        });
      });
    });
  });
  // Sort newest first
  all.sort(function(a,b){return b.tsRaw-a.tsRaw;});
  // Filter
  var filtered=all.filter(function(e){
    if(fhFilter==='all') return true;
    if(fhFilter==='completed'||fhFilter==='skipped'||fhFilter==='noted') return e.status===fhFilter;
    if(fhFilter==='daily'||fhFilter==='weekly'||fhFilter==='monthly') return e.tab===fhFilter;
    return true;
  });
  var tbody=document.getElementById('fullHistoryBody');
  if(!filtered.length){
    tbody.innerHTML='<tr><td colspan="7" class="fh-empty">No history entries match this filter</td></tr>';
    return;
  }
  tbody.innerHTML=filtered.map(function(e){
    var badgeCls=e.status==='completed'?'fh-completed':e.status==='skipped'?'fh-skipped':'fh-noted';
    var statusLabel=e.status==='completed'?'Completed':e.status==='skipped'?'Not Completed':'Note';
    var extra=(e.reason?'<span style="color:var(--red)">Reason: '+e.reason+'</span>':'')+
              (e.reason&&e.note?'<br>':'')+
              (e.note?'<span style="color:var(--text-mid)">Note: '+e.note+'</span>':'');
    return '<tr>'+
      '<td style="white-space:nowrap;color:var(--text-mid)">'+e.ts+'</td>'+
      '<td style="color:var(--accent);white-space:nowrap">'+e.tech+'</td>'+
      '<td><span class="fh-badge '+badgeCls+'">'+statusLabel+'</span></td>'+
      '<td style="text-transform:capitalize">'+e.tab+'</td>'+
      '<td>'+e.cat+'</td>'+
      '<td style="color:var(--text)">'+e.task+'</td>'+
      '<td style="font-size:11px;max-width:200px">'+extra+'</td>'+
    '</tr>';
  }).join('');
}

function exportChecklistCSV(){
  var rows=[['Tab','Section','Priority','Task','Status','Last Tech','Last Updated']];
  ALL_TABS.forEach(function(tab){
    CATS[tab].forEach(function(cat){
      cat.items.forEach(function(item,idx){
        var key=cat.id+'_'+idx;
        var state=checks[key]==='checked'?'Completed':checks[key]==='skipped'?'Not Completed':'Pending';
        var lastEntry=(history[key]||[]).slice(-1)[0];
        var lastTech=lastEntry?lastEntry.tech:'';
        var lastTs=lastEntry?lastEntry.ts:'';
        rows.push([tab,cat.name,item.p,item.l,state,lastTech,lastTs]);
      });
    });
  });
  var csv=rows.map(function(r){return r.map(function(c){return'"'+String(c||'').replace(/"/g,'""')+'"';}).join(',');}).join('\n');
  var blob=new Blob([csv],{type:'text/csv'});
  var url=URL.createObjectURL(blob);
  var a=document.createElement('a');a.href=url;a.download='moruga_it_checklist_'+new Date().toISOString().slice(0,10)+'.csv';a.click();
  URL.revokeObjectURL(url);
}

function exportPDF(){
  var primary=document.getElementById('techName').value||'—';
  var secondary=document.getElementById('techNameSecondary').value||'—';
  var now=new Date().toLocaleString();
  var win=window.open('','_blank');
  var allSections='';
  ALL_TABS.forEach(function(tab){
    var tabLabel=tab==='semiannual'?'Semi-Annual':tab.charAt(0).toUpperCase()+tab.slice(1);
    var tabColor=tab==='daily'?'#00d4ff':tab==='weekly'?'#a78bfa':tab==='monthly'?'#fb923c':tab==='quarterly'?'#34d399':tab==='semiannual'?'#f472b6':'#fbbf24';
    allSections+='<div class="tab-block"><div class="tab-heading" style="border-left:4px solid '+tabColor+';color:'+tabColor+'">'+tabLabel+' Checklist</div>';
    CATS[tab].forEach(function(cat){
      allSections+='<div class="section"><div class="section-title">'+cat.name+'</div><table>';
      cat.items.forEach(function(item,idx){
        var key=cat.id+'_'+idx;
        var state=checks[key]==='checked'?'checked':checks[key]==='skipped'?'skipped':'pending';
        var stateLabel=state==='checked'?'&#10003; Done':state==='skipped'?'&#10005; Skipped':'&#9675; Pending';
        var stateColor=state==='checked'?'#00e676':state==='skipped'?'#ff1744':'#64748b';
        var lastEntry=(history[key]||[]).slice(-1)[0];
        var meta=lastEntry?lastEntry.tech+' &bull; '+lastEntry.ts:'';
        var pColor=item.p==='critical'?'#ff1744':item.p==='high'?'#ffd600':'#00d4ff';
        allSections+='<tr>'+
          '<td class="status" style="color:'+stateColor+'">'+stateLabel+'</td>'+
          '<td class="task">'+item.l+'<br><span class="meta">'+meta+'</span></td>'+
          '<td class="pri" style="color:'+pColor+'">'+item.p+'</td>'+
        '</tr>';
      });
      allSections+='</table></div>';
    });
    allSections+='</div>';
  });

  // History summary
  var histRows='';
  var allEntries=[];
  ALL_TABS.forEach(function(tab){
    CATS[tab].forEach(function(cat){
      cat.items.forEach(function(item,idx){
        var key=cat.id+'_'+idx;
        (history[key]||[]).forEach(function(e){
          allEntries.push({ts:e.ts,id:e.id||0,tech:e.tech,status:e.status,tab:tab,cat:cat.name,task:item.l,reason:e.reason,note:e.note});
        });
      });
    });
  });
  allEntries.sort(function(a,b){return b.id-a.id;});
  allEntries.slice(0,100).forEach(function(e){
    var sc=e.status==='completed'?'#00e676':e.status==='skipped'?'#ff1744':'#ffd600';
    var sl=e.status==='completed'?'Completed':e.status==='skipped'?'Not Completed':'Note';
    histRows+='<tr>'+
      '<td>'+e.ts+'</td>'+
      '<td style="color:#00d4ff">'+e.tech+'</td>'+
      '<td style="color:'+sc+'">'+sl+'</td>'+
      '<td style="text-transform:capitalize">'+e.tab+'</td>'+
      '<td>'+e.cat+'</td>'+
      '<td>'+e.task+'</td>'+
      '<td>'+(e.reason?'<em>'+e.reason+'</em>':'')+(e.note?'<br>'+e.note:'')+'</td>'+
    '</tr>';
  });

  win.document.write('<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Moruga IT Football Report</title><style>'+
    'body{font-family:Arial,sans-serif;font-size:12px;color:#1a1a2e;margin:0;padding:0;background:#fff;}'+
    '.cover{background:#0a0e1a;color:#e2e8f0;padding:48px 40px;page-break-after:always;}'+
    '.cover h1{font-size:36px;font-weight:900;letter-spacing:4px;text-transform:uppercase;color:#00d4ff;margin:0 0 8px;}'+
    '.cover h2{font-size:18px;font-weight:400;letter-spacing:2px;color:#94a3b8;margin:0 0 32px;}'+
    '.cover-meta{display:flex;gap:40px;margin-top:24px;}'+
    '.cover-meta div{background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);border-radius:6px;padding:12px 20px;}'+
    '.cover-meta label{font-size:10px;letter-spacing:2px;text-transform:uppercase;color:#64748b;display:block;margin-bottom:4px;}'+
    '.cover-meta span{font-size:16px;font-weight:bold;}'+
    '.content{padding:24px 32px;}'+
    '.tab-block{margin-bottom:24px;page-break-inside:avoid;}'+
    '.tab-heading{font-size:18px;font-weight:900;letter-spacing:3px;text-transform:uppercase;padding:8px 14px;margin-bottom:12px;background:#f8fafc;}'+
    '.section{margin-bottom:16px;border:1px solid #e2e8f0;border-radius:6px;overflow:hidden;}'+
    '.section-title{background:#1e293b;color:#e2e8f0;font-size:12px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;padding:8px 12px;}'+
    'table{width:100%;border-collapse:collapse;}'+
    'tr{border-bottom:1px solid #f1f5f9;}'+
    'tr:last-child{border-bottom:none;}'+
    'td{padding:7px 10px;vertical-align:top;}'+
    '.status{width:90px;font-weight:bold;font-size:11px;white-space:nowrap;}'+
    '.task{color:#1a1a2e;}'+
    '.meta{font-size:10px;color:#94a3b8;margin-top:2px;}'+
    '.pri{width:60px;font-size:10px;font-weight:bold;text-align:right;text-transform:uppercase;}'+
    '.hist-section{margin-top:32px;page-break-before:always;}'+
    '.hist-section h2{font-size:18px;font-weight:900;letter-spacing:3px;text-transform:uppercase;color:#1a1a2e;border-bottom:2px solid #00d4ff;padding-bottom:8px;margin-bottom:16px;}'+
    '.hist-table{width:100%;border-collapse:collapse;font-size:11px;}'+
    '.hist-table th{background:#1e293b;color:#e2e8f0;text-align:left;padding:7px 8px;font-size:10px;letter-spacing:1px;text-transform:uppercase;}'+
    '.hist-table td{padding:6px 8px;border-bottom:1px solid #f1f5f9;vertical-align:top;}'+
    '.hist-table tr:hover td{background:#f8fafc;}'+
    '@media print{body{-webkit-print-color-adjust:exact;print-color-adjust:exact;}.cover{background:#0a0e1a!important;}}'+
  '</style></head><body>'+
    '<div class="cover">'+
      '<h1>&#127944; Football</h1>'+
      '<h2>Moruga IT Checklist Report</h2>'+
      '<div class="cover-meta">'+
        '<div><label>Generated</label><span>'+now+'</span></div>'+
        '<div><label>Primary Tech</label><span>'+primary+'</span></div>'+
        '<div><label>Secondary Tech</label><span>'+secondary+'</span></div>'+
      '</div>'+
    '</div>'+
    '<div class="content">'+allSections+'</div>'+
    '<div class="content hist-section">'+
      '<h2>Technician Notes</h2>'+
      (techNotes.length?'<table class="hist-table"><thead><tr><th>Date/Time</th><th>Tech</th><th>Note</th></tr></thead><tbody>'+
        techNotes.slice().reverse().map(function(n){return'<tr><td style="white-space:nowrap">'+n.ts+'</td><td style="color:#00d4ff">'+n.tech+'</td><td>'+n.text.replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n/g,'<br>')+'</td></tr>';}).join('')+
      '</tbody></table>':'<p style="color:#94a3b8">No technician notes recorded.</p>')+
    '</div>'+
    '<div class="content hist-section">'+
      '<h2>Task History (Latest 100)</h2>'+
      '<table class="hist-table"><thead><tr><th>Date/Time</th><th>Tech</th><th>Status</th><th>Tab</th><th>Section</th><th>Task</th><th>Reason / Note</th></tr></thead>'+
      '<tbody>'+(histRows||'<tr><td colspan="7" style="text-align:center;color:#94a3b8;padding:20px;">No history entries yet</td></tr>')+'</tbody></table>'+
    '</div>'+
  '</body></html>');
  win.document.close();
  setTimeout(function(){win.print();},600);
}

function exportHistoryCSV(){
  var rows=[['Date/Time','Tech','Status','Tab','Section','Task','Reason','Note']];
  ALL_TABS.forEach(function(tab){
    CATS[tab].forEach(function(cat){
      cat.items.forEach(function(item,idx){
        var key=cat.id+'_'+idx;
        (history[key]||[]).forEach(function(entry){
          rows.push([entry.ts,entry.tech,entry.status,tab,cat.name,item.l,entry.reason||'',entry.note||'']);
        });
      });
    });
  });
  var csv=rows.map(function(r){return r.map(function(c){return'"'+String(c).replace(/"/g,'""')+'"';}).join(',');}).join('\n');
  var blob=new Blob([csv],{type:'text/csv'});
  var url=URL.createObjectURL(blob);
  var a=document.createElement('a');a.href=url;a.download='moruga_it_history.csv';a.click();
  URL.revokeObjectURL(url);
}

// ── STATS ─────────────────────────────────────────────────────────────────────
function updateStats(){
  var gT=0,gD=0,gC=0;
  ALL_TABS.forEach(function(tab){
    var t=0,d=0;
    CATS[tab].forEach(function(cat){
      cat.items.forEach(function(it,i){
        t++;gT++;
        if(checks[cat.id+'_'+i]==='checked'){d++;gD++;}
        else if(it.p==='critical') gC++;
      });
    });
    var pct=t?Math.round(d/t*100):0;
    document.getElementById('tabpct-'+tab).textContent=pct+'%';
    document.getElementById('sum-'+tab).textContent=d+'/'+t;
  });
  document.getElementById('statTotal').textContent=gT;
  document.getElementById('statDone').textContent=gD;
  document.getElementById('statRemain').textContent=gT-gD;
  document.getElementById('statCrit').textContent=gC;
  updateGlobalPct();
}

function updateGlobalPct(){
  var t=0,d=0;
  CATS[activeTab].forEach(function(cat){cat.items.forEach(function(it,i){t++;if(checks[cat.id+'_'+i]==='checked')d++;});});
  var pct=t?Math.round(d/t*100):0;
  var el=document.getElementById('globalPct');
  el.textContent=pct+'%';
  var colors={daily:'var(--td)',weekly:'var(--tw)',monthly:'var(--tm)',quarterly:'var(--tq)',semiannual:'var(--tsa)',annual:'var(--ta)'};
  el.style.color=pct===100?'var(--green)':pct>60?'var(--yellow)':(colors[activeTab]||'var(--accent)');
}

function updateCatBar(catId,tab){
  var cat=CATS[tab]&&CATS[tab].find(function(c){return c.id===catId;});
  if(!cat)return;
  var done=cat.items.filter(function(it,i){return checks[catId+'_'+i]==='checked';}).length;
  var pct=cat.items.length?Math.round(done/cat.items.length*100):0;
  var bar=document.getElementById('bar_'+catId),prog=document.getElementById('prog_'+catId);
  if(bar)bar.style.width=pct+'%';
  if(prog)prog.textContent=done+'/'+cat.items.length;
}

// ── ADD / DELETE ──────────────────────────────────────────────────────────────
function addItem(tab,catId){
  var inp=document.getElementById('addInput_'+catId);if(!inp)return;
  var val=inp.value.trim();if(!val)return;
  var cat=CATS[tab]&&CATS[tab].find(function(c){return c.id===catId;});if(!cat)return;
  cat.items.push({l:val,p:'normal'});
  var k=catId+'_'+(cat.items.length-1);
  checks[k]=false; history[k]=[];
  catOpen[catId]=true;buildTab(tab);updateStats();
}

function deleteItem(tab,catId,idx){
  var cat=CATS[tab]&&CATS[tab].find(function(c){return c.id===catId;});if(!cat)return;
  if(!confirm('Remove "'+cat.items[idx].l.substring(0,60)+'"?\n\nThis will also delete all history entries for this task.'))return;
  var oldKey=catId+'_'+idx;
  cat.items.splice(idx,1);
  var nc={},nh={};
  Object.keys(checks).forEach(function(k){if(!k.startsWith(catId+'_'))nc[k]=checks[k];});
  Object.keys(history).forEach(function(k){if(!k.startsWith(catId+'_'))nh[k]=history[k];});
  cat.items.forEach(function(it,i){nc[catId+'_'+i]=checks[catId+'_'+i]||false;nh[catId+'_'+i]=history[catId+'_'+i]||[];});
  checks=nc;history=nh;saveHistory();
  catOpen[catId]=true;buildTab(tab);updateStats();
}

function deleteCategory(tab,catId){
  var cat=CATS[tab]&&CATS[tab].find(function(c){return c.id===catId;});if(!cat)return;
  if(!confirm('Delete the entire "'+cat.name+'" section from '+tab+'?\n\nAll history for this section will also be deleted. This cannot be undone.'))return;
  CATS[tab]=CATS[tab].filter(function(c){return c.id!==catId;});
  var nc={},nh={};
  Object.keys(checks).forEach(function(k){if(!k.startsWith(catId+'_'))nc[k]=checks[k];});
  Object.keys(history).forEach(function(k){if(!k.startsWith(catId+'_'))nh[k]=history[k];});
  checks=nc;history=nh;saveHistory();
  delete catOpen[catId];buildTab(tab);updateStats();
}

function toggleNSF(tab){
  var f=document.getElementById('nsf-'+tab);f.classList.toggle('open');
  if(f.classList.contains('open'))document.getElementById('nsfName-'+tab).focus();
}

function createSection(tab){
  var icon=document.getElementById('nsfIcon-'+tab).value.trim()||'&#128196;';
  var name=document.getElementById('nsfName-'+tab).value.trim();if(!name){document.getElementById('nsfName-'+tab).focus();return;}
  var first=document.getElementById('nsfItem-'+tab).value.trim();
  var id=tab+'_c_'+Date.now();
  var items=first?[{l:first,p:'normal'}]:[];
  CATS[tab].push({id:id,icon:icon,name:name,items:items});
  catOpen[id]=true;
  if(first){checks[id+'_0']=false;history[id+'_0']=[];}
  document.getElementById('nsfIcon-'+tab).value='';document.getElementById('nsfName-'+tab).value='';document.getElementById('nsfItem-'+tab).value='';
  document.getElementById('nsf-'+tab).classList.remove('open');
  buildTab(tab);updateStats();
  setTimeout(function(){var c=document.getElementById('col-'+tab);c.lastElementChild&&c.lastElementChild.scrollIntoView({behavior:'smooth',block:'center'});},100);
}

// ── TECHNICIAN NOTES ─────────────────────────────────────────────────────────
function addTechNote(){
  var inp=document.getElementById('newNoteInput');
  var text=inp.value.trim();
  if(!text) return;
  var tech=document.getElementById('techName').value.trim()||document.getElementById('techNameSecondary').value.trim()||'Unknown';
  var now=new Date();
  var ts=now.toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})+' '+now.toLocaleTimeString('en-US',{hour:'2-digit',minute:'2-digit'});
  techNotes.push({id:Date.now(),ts:ts,tech:tech,text:text});
  saveTechNotes();
  inp.value='';
  renderTechNotes();
}

function renderTechNotes(){
  var list=document.getElementById('techNotesList');
  if(!list) return;
  if(!techNotes.length){
    list.innerHTML='<div style="font-family:var(--mono);font-size:11px;color:var(--text-dim);text-align:center;padding:10px 0;">No notes yet</div>';
    return;
  }
  list.innerHTML=techNotes.slice().reverse().map(function(n,ri){
    var realIdx=techNotes.length-1-ri;
    return '<div class="tech-note">'+
      '<div class="tech-note-meta">'+
        '<span class="tech-note-who">&#128100; '+n.tech+'</span>'+
        '<div style="display:flex;align-items:center;gap:6px;">'+
          '<span class="tech-note-time">'+n.ts+'</span>'+
          '<button class="tech-note-del" onclick="deleteTechNote('+realIdx+')" title="Delete note">&#128465;</button>'+
        '</div>'+
      '</div>'+
      '<div class="tech-note-text">'+n.text.replace(/</g,'&lt;').replace(/>/g,'&gt;')+'</div>'+
    '</div>';
  }).join('');
  // scroll to top (newest)
  list.scrollTop=0;
}

function deleteTechNote(idx){
  if(!confirm('Delete this note?')) return;
  techNotes.splice(idx,1);
  saveTechNotes();
  renderTechNotes();
}

// ── INCIDENT LOG ──────────────────────────────────────────────────────────────
function addIncident(){
  var t=new Date().toLocaleTimeString('en-US',{hour:'2-digit',minute:'2-digit'});
  var row=document.createElement('div');row.className='incident-row';
  row.innerHTML='<span class="incident-time">'+t+'</span><input class="incident-input" placeholder="Describe incident...">';
  document.getElementById('incidentList').appendChild(row);row.querySelector('input').focus();
}

// ── HANDOFF ───────────────────────────────────────────────────────────────────
function openHandoff(){
  var primary=document.getElementById('techName').value||'—';
  var secondary=document.getElementById('techNameSecondary').value||'—';
  var notesText=techNotes.length?techNotes.slice().reverse().map(function(n){return'  ['+n.ts+'] '+n.tech+': '+n.text;}).join('\n'):'  None';
  var now=new Date().toLocaleString();
  var sep='==================================================';
  var dv ='--------------------------------------------------';
  function section(tab,label){
    var comp=[],pend=[];
    CATS[tab].forEach(function(cat){cat.items.forEach(function(it,i){var k=cat.id+'_'+i;if(checks[k]==='checked')comp.push('  [DONE] ['+cat.name+'] '+it.l);else pend.push('  [TODO] ['+cat.name+'] '+it.l+' ('+it.p.toUpperCase()+')');});});
    var total=comp.length+pend.length,pct=total?Math.round(comp.length/total*100):0;
    return label+' ('+comp.length+'/'+total+' -- '+pct+'%)\n'+(pend.length?pend.join('\n'):'  All '+label.toLowerCase()+' complete!')+'\n';
  }
  var inc='';document.querySelectorAll('.incident-row').forEach(function(r){var ti=r.querySelector('.incident-time'),ip=r.querySelector('.incident-input');if(ip&&ip.value.trim())inc+='  '+(ti?ti.textContent:'')+' -- '+ip.value.trim()+'\n';});
  var report='FOOTBALL -- MORUGA IT HANDOFF REPORT\n'+sep+'\nDate/Time      : '+now+'\nPrimary Tech   : '+primary+'\nSecondary Tech : '+secondary+'\n'+dv+'\n'+
    section('daily','DAILY TASKS')+dv+'\n'+
    section('weekly','WEEKLY TASKS')+dv+'\n'+
    section('monthly','MONTHLY TASKS')+dv+'\n'+
    section('quarterly','QUARTERLY TASKS')+dv+'\n'+
    section('semiannual','SEMI-ANNUAL TASKS')+dv+'\n'+
    section('annual','ANNUAL TASKS')+dv+'\n'+
    'INCIDENT LOG:\n'+(inc||'  No incidents logged\n')+dv+'\nTECHNICIAN NOTES:\n'+notesText+'\n'+sep;
  document.getElementById('handoffContent').textContent=report;
  document.getElementById('handoffModal').classList.add('open');
}

function copyHandoff(){
  var text=document.getElementById('handoffContent').textContent;
  if(navigator.clipboard)navigator.clipboard.writeText(text).then(function(){var b=document.querySelector('#handoffModal .copy-btn');b.textContent='Copied!';setTimeout(function(){b.textContent='Copy Handoff Report';},2000);});
}

// ── RESET ─────────────────────────────────────────────────────────────────────
function confirmReset(tab){
  if(!confirm('Reset all '+tab+' check states?\n\nHistory will be KEPT. Only the checked/unchecked state resets.'))return;
  CATS[tab].forEach(function(cat){cat.items.forEach(function(it,i){checks[cat.id+'_'+i]=false;});});
  if(tab==='daily'){document.getElementById('incidentList').innerHTML='';document.getElementById('techName').value='';document.getElementById('techNameSecondary').value='';}
  buildTab(tab);updateStats();
}

// ── MODAL HELPERS ─────────────────────────────────────────────────────────────
function closeModal(id){
  document.getElementById(id).classList.remove('open');
  var sec=document.getElementById('logHistorySection');if(sec)sec.remove();
}
function updateDate(){
  var now=new Date();
  document.getElementById('dateBadge').textContent=now.toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric',year:'numeric'})+'  '+now.toLocaleTimeString('en-US',{hour:'2-digit',minute:'2-digit'});
}

// close on overlay click
['handoffModal','logModal','historyModal','fullHistoryModal'].forEach(function(id){
  document.getElementById(id).addEventListener('click',function(e){if(e.target===this)closeModal(id);});
});

initChecks();buildAll();updateDate();setInterval(updateDate,30000);
renderTechNotes();
document.getElementById('newNoteInput').addEventListener('keydown',function(e){
  if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();addTechNote();}
});
