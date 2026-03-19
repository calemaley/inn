'use client';

import React, { useState, useEffect, useCallback, CSSProperties } from 'react';
import { AppState, Page, NAV_CONFIG, INITIAL_STATE } from '@/lib/types';

/* ─── images (served from /public) ─────────────────────────── */
const IMG = {
  HERO:   '/hero.jpg',
  SG:     '/sg.jpg',
  MAASAI: '/maasai.jpg',
  ZETECH: '/zetech.jpg',
  KDK:    '/kdk.jpg',
};

/* ─── layout constants ──────────────────────────────────────── */
const TOP     = 107;   // desktop topnav strip height px
const SIDEBAR = 242;   // sidebar width px
const dy = (n: number) => n - TOP;
const useAvailW  = (isMob: boolean) => {
  const [w, setW] = useState(typeof window !== 'undefined' ? window.innerWidth : 1280);
  useEffect(() => {
    const h = () => setW(window.innerWidth);
    window.addEventListener('resize', h);
    return () => window.removeEventListener('resize', h);
  }, []);
  if (isMob) return 0;
  return Math.max(600, w - SIDEBAR);
};

/* ─── shared style helpers ──────────────────────────────────── */
const abs = (extra: CSSProperties = {}): CSSProperties => ({ position: 'absolute', ...extra });
const txt = (extra: CSSProperties = {}): CSSProperties => ({ fontFamily: 'inherit', ...extra });

/* ─── CheckSVG ──────────────────────────────────────────────── */
function CheckSVG() {
  return (
    <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
      <path d="M1 5L5 9L13 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

/* ─── ArrowUpRight ──────────────────────────────────────────── */
function ArrowSVG() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
         stroke="#0059ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="7" y1="17" x2="17" y2="7"/>
      <polyline points="7 7 17 7 17 17"/>
    </svg>
  );
}

/* ─── ChevronDown ───────────────────────────────────────────── */
function ChevronSVG() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
         stroke="#878787" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="6 9 12 15 18 9"/>
    </svg>
  );
}

/* ─── SendSVG ───────────────────────────────────────────────── */
function SendSVG() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
         stroke="#3f3f3f" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="22" y1="2" x2="11" y2="13"/>
      <polygon points="22 2 15 22 11 13 2 9 22 2"/>
    </svg>
  );
}

/* ─── WhatsAppSVG ───────────────────────────────────────────── */
function WhatsAppSVG() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="#3f3f3f">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  );
}

/* ─── HeroImage ─────────────────────────────────────────────── */
function HeroImage({ isMob, cw }: { isMob: boolean; cw: number }) {
  return (
    <div style={abs({
      left:   isMob ? 59    : 0,
      top:    isMob ? 188   : dy(141),
      width:  isMob ? 302   : cw,
      height: isMob ? 226   : 276,
      borderRadius: 10,
      overflow: 'hidden',
    })}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={IMG.HERO} alt="InnovationZ community"
        style={{ width:'100%', height: isMob?'173.82%':'282.78%', objectFit:'cover',
                 position:'absolute', top: isMob?'-11.49%':'-18.69%', left:'0.01%' }}/>
    </div>
  );
}

/* ─── InputField ────────────────────────────────────────────── */
function InputField({ placeholder, mTop, dTop, type='text', isMob, cw }:
  { placeholder:string; mTop:number; dTop:number; type?:string; isMob:boolean; cw:number }) {
  return (
    <div style={abs({
      left:   isMob ? 59  : 0,
      top:    isMob ? mTop : dy(dTop),
      width:  isMob ? 302  : cw,
      height: 48, background:'#f5f4f0', borderRadius:5,
      display:'flex', alignItems:'center', padding:'0 24px',
    })}>
      <input placeholder={placeholder} type={type}
        style={{ fontSize:16, fontWeight:400, color:'#3f3f3f',
                 background:'transparent', border:'none', outline:'none',
                 width:'100%', fontFamily:'inherit' }}/>
    </div>
  );
}

/* ─── BlueButton ────────────────────────────────────────────── */
function BlueBtn({ label, mTop, dTop, onClick, mLeft=59, dLeft=0 }:
  { label:string; mTop:number; dTop:number; onClick:()=>void; mLeft?:number; dLeft?:number }) {
  const [hov, setHov] = useState(false);
  const isMob = useIsMobile();
  return (
    <button onClick={onClick}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={abs(txt({
        left:    isMob ? mLeft : dLeft,
        top:     isMob ? mTop  : dy(dTop),
        display: 'inline-flex', alignItems:'center', justifyContent:'center',
        padding: '16px', background:'#0059ff', borderRadius:12,
        fontSize:16, fontWeight:500, color:'#fff',
        cursor:'pointer', border:'none', whiteSpace:'nowrap',
        opacity: hov ? 0.85 : 1, transition:'opacity .15s',
      }))}>
      {label}
    </button>
  );
}

/* ─── MobileDots ────────────────────────────────────────────── */
function MobileDots({ active }: { active: number }) {
  return (
    <>
      {[{ l:59,i:0 },{ l:99,i:1 },{ l:139,i:2 }].map(d => (
        <div key={d.i} style={abs({
          left:d.l, top:874, width:32, height:8, borderRadius:21,
          background: d.i===active ? '#0059ff' : '#d9d9d9',
        })}/>
      ))}
    </>
  );
}

/* ─── MobileTitle ───────────────────────────────────────────── */
function MobileTitle({ text }: { text: string }) {
  return (
    <p style={abs({ left:0, top:145, width:420, textAlign:'center',
                    fontSize:16, fontWeight:400, color:'#0059ff', lineHeight:'normal' })}>
      {text}
    </p>
  );
}

/* ─── MobileBrand ───────────────────────────────────────────── */
function MobileBrand({ text }: { text: string }) {
  return (
    <p style={abs({ left:59, top:66, fontSize:16, fontWeight:300,
                    color:'#000', lineHeight:'normal', whiteSpace:'nowrap' })}>
      {text}
    </p>
  );
}

/* ─── MobileHamburger ───────────────────────────────────────── */
function MobileHamburger({ onClick }: { onClick: () => void }) {
  return (
    <div onClick={onClick} style={abs({
      left:334, top:64, width:24, height:24, cursor:'pointer',
      display:'flex', flexDirection:'column', justifyContent:'space-around', padding:'3px 0',
    })}>
      {[0,1,2].map(i => (
        <span key={i} style={{ display:'block', height:2, background:'#000', borderRadius:2 }}/>
      ))}
    </div>
  );
}

/* ─── CheckBox ──────────────────────────────────────────────── */
function CheckBox({ checked, onChange }: { checked: boolean; onChange: () => void }) {
  return (
    <div onClick={onChange} style={{
      width:24, height:24, borderRadius:4, flexShrink:0, cursor:'pointer',
      border: `1px solid ${checked ? '#0059ff' : '#d9d9d9'}`,
      background: checked ? '#0059ff' : '#fff',
      display:'flex', alignItems:'center', justifyContent:'center', transition:'all .15s',
    }}>
      {checked && <CheckSVG/>}
    </div>
  );
}

/* ─── useIsMobile ───────────────────────────────────────────── */
function useIsMobile() {
  const [isMob, setIsMob] = useState(false);
  useEffect(() => {
    const check = () => setIsMob(window.innerWidth <= 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);
  return isMob;
}

/* ─── MobileMenu overlay ────────────────────────────────────── */
function MobileMenu({ page, onNav, onClose }:
  { page: Page; onNav: (p:Page)=>void; onClose: ()=>void }) {
  const items: { label:string; page:Page; top:number; div:number }[] = [
    { label:'Home',         page:'home',         top:177, div:212 },
    { label:'Events',       page:'events',       top:277, div:312 },
    { label:'Case studies', page:'case-studies', top:377, div:412 },
    { label:'Partners',     page:'partners',     top:477, div:512 },
    { label:'Marketplace',  page:'marketplace',  top:577, div:612 },
  ];
  return (
    <div style={abs({ inset:0, background:'#fff', zIndex:200, overflow:'hidden' })}>
      <p style={abs({ left:59, top:66, fontSize:16, fontWeight:300, color:'#000' })}>Menu</p>
      <button onClick={onClose} style={abs(txt({
        left:335, top:64, background:'none', border:'none',
        cursor:'pointer', fontSize:20, color:'#000', lineHeight:'1',
      }))}>✕</button>
      {items.map(item => (
        <React.Fragment key={item.page}>
          <p onClick={() => { onNav(item.page); onClose(); }}
            style={abs({ left:59, top:item.top, fontSize:16, fontWeight:400,
                          color: page===item.page ? '#0059ff':'#878787', cursor:'pointer',
                          lineHeight:'normal' })}>
            {item.label}
          </p>
          <div style={abs({ left:59, top:item.div, width:299, height:1, background:'#e0e0e0' })}/>
        </React.Fragment>
      ))}
      {/* Footer */}
      <div style={abs({ left:0, top:774, width:420, height:138, background:'#e4edff',
                        display:'flex', alignItems:'center', padding:'0 59px', gap:40 })}>
        <span style={{ fontSize:16, fontWeight:400, color:'#3f3f3f', flex:1 }}>Contact us</span>
        <SendSVG/><WhatsAppSVG/>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════
   PAGE COMPONENTS
══════════════════════════════════════════════════════════════ */

/* ─── Home / Get Started ────────────────────────────────────── */
function PageHome({ isMob, cw, onGoSub }:
  { isMob:boolean; cw:number; onGoSub:(s:string)=>void }) {
  return (
    <>
      {isMob && <><MobileBrand text="Home"/><MobileTitle text="Get started"/></>}
      <HeroImage isMob={isMob} cw={cw}/>
      <p style={abs({ left:isMob?59:0, top:isMob?434:dy(460),
                      fontSize:24, fontWeight:400, color:'#000',
                      lineHeight: isMob?'1.2':'normal',
                      width: isMob?291:cw })}>
        From insightful webinars to nationwide case studies
      </p>
      <p style={abs({ left:isMob?59:0, top:isMob?545:dy(523),
                      width:isMob?297:cw, fontSize:16, fontWeight:400,
                      color:'#3f3f3f', lineHeight:isMob?'1.19':'normal' })}>
        Globally, innovators struggle with challenges that domain knowledge can alleviate.
        We want to help innovators build with confidence once again starting with Kenya.
      </p>
      <p style={abs({ left:isMob?59:0, top:isMob?664:dy(596),
                      width:isMob?299:cw, fontSize:16, fontWeight:400,
                      color:'#3f3f3f', lineHeight:isMob?'1.19':'normal' })}>
        Become a part of our global community of domain experts now and share your
        industry insights to our community of innovators and help them bring more
        resilient products to the market.
      </p>
      <BlueBtn label="Get started" mTop={783} dTop={693}
               onClick={() => onGoSub('schedule-event')} mLeft={59} dLeft={0}/>
      {isMob && <MobileDots active={0}/>}
    </>
  );
}

/* ─── Schedule Event ────────────────────────────────────────── */
function PageSchedule({ isMob, cw }: { isMob:boolean; cw:number }) {
  return (
    <>
      {isMob && <><MobileBrand text="Home"/><MobileTitle text="Schedule event"/></>}
      <HeroImage isMob={isMob} cw={cw}/>
      <p style={abs({ left:isMob?59:0, top:isMob?438:dy(441),
                      fontSize:16, fontWeight:400, color:isMob?'#0059ff':'#3f3f3f',
                      lineHeight:'normal', width:isMob?302:undefined,
                      whiteSpace:isMob?'normal':'nowrap' })}>
        Weekdays only between 20:00 hrs to 21:00hrs, EAT
      </p>
      {(['LinkedIn profile','Industry','Email','Date'] as const).map((lbl, i) => (
        <InputField key={lbl} placeholder={lbl}
          mTop={[519,575,631,687][i]} dTop={[484,540,596,652][i]}
          type={lbl==='Date'?'date':lbl==='Email'?'email':'text'}
          isMob={isMob} cw={cw}/>
      ))}
      <BlueBtn label="Schedule a call" mTop={783} dTop={724} onClick={() => {}} mLeft={59} dLeft={0}/>
      {isMob && <MobileDots active={1}/>}
    </>
  );
}

/* ─── Buy Us A Coffee ───────────────────────────────────────── */
function PageCoffee({ isMob, cw, state, setState }:
  { isMob:boolean; cw:number; state:AppState; setState:(s:AppState)=>void }) {
  const { pay, cb } = state;
  const setPay = (p:'card'|'mpesa') => setState({ ...state, pay:p, cb:false });
  const setCb = () => setState({ ...state, cb: !cb });
  const goThankYou = () => setState({ ...state, sub:'thank-you' });

  const tabTop = isMob ? 438 : dy(441);

  return (
    <>
      {isMob && <><MobileBrand text="Home"/><MobileTitle text="Buy us a coffee"/></>}
      <HeroImage isMob={isMob} cw={cw}/>

      {/* Payment tabs */}
      <div style={abs({ left:isMob?59:0, top:tabTop,
                        display:'flex', width:isMob?302:cw, justifyContent:'space-between',
                        borderBottom:'1px solid #e0e0e0', paddingBottom:4 })}>
        {(['card','mpesa'] as const).map((k, i) => (
          <button key={k} onClick={() => setPay(k)}
            style={txt({ fontSize:16, fontWeight: pay===k?500:400,
                         color: pay===k?'#0059ff':'#878787',
                         background:'none', border:'none', cursor:'pointer',
                         paddingBottom:8,
                         borderBottom: pay===k?'2px solid #0059ff':'2px solid transparent',
                         marginBottom:-1, transition:'all .15s' })}>
            {['Card','M-Pesa'][i]}
          </button>
        ))}
      </div>

      {/* Fields */}
      {pay==='card' ? (
        ['Amount','Card number','Expiry','CVV'].map((lbl, i) => (
          <InputField key={lbl} placeholder={lbl}
            mTop={[481,537,593,649][i]} dTop={[484,540,596,652][i]} isMob={isMob} cw={cw}/>
        ))
      ) : (
        ['Amount','Phone number'].map((lbl, i) => (
          <InputField key={lbl} placeholder={lbl}
            mTop={[481,537][i]} dTop={[484,540][i]} isMob={isMob} cw={cw}/>
        ))
      )}

      {/* Checkbox + text + button */}
      {pay==='card' ? (
        isMob ? (
          <>
            <div style={abs({ left:59, top:728 })}><CheckBox checked={cb} onChange={setCb}/></div>
            <p style={abs({ left:96, top:721, width:265, fontSize:16, fontWeight:400,
                             color:'#3f3f3f', lineHeight:'normal' })}>
              Turn the webinar to a case study for 2.2M newspaper readers.
            </p>
            <BlueBtn label="Buy us a coffee" mTop={783} dTop={724} onClick={goThankYou} mLeft={59} dLeft={0}/>
            <MobileDots active={1}/>
          </>
        ) : (
          <>
            <div style={abs({ left:0, top:dy(731) })}><CheckBox checked={cb} onChange={setCb}/></div>
            <span style={abs({ left:36, top:dy(731), width:330, display:'block',
                                fontSize:15, fontWeight:400, color:'#3f3f3f', lineHeight:'1.4' })}>
              Turn this webinar to a case study and publish it to 2.2 M daily newspaper readers
            </span>
            <BlueBtn label="Buy us a coffee" mTop={783} dTop={724}
                     onClick={goThankYou} mLeft={59} dLeft={Math.max(0, cw-174)}/>
          </>
        )
      ) : (
        isMob ? (
          <>
            <div style={abs({ left:59, top:692 })}><CheckBox checked={cb} onChange={setCb}/></div>
            <p style={abs({ left:96, top:685, width:265, fontSize:16, fontWeight:400,
                             color:'#3f3f3f', lineHeight:'normal' })}>
              Turn the webinar to a case study for 2.2M newspaper readers.
            </p>
            <BlueBtn label="Buy us a coffee" mTop={783} dTop={724} onClick={goThankYou} mLeft={59} dLeft={0}/>
            <MobileDots active={1}/>
          </>
        ) : (
          <>
            <div style={abs({ left:0, top:dy(638), display:'flex', alignItems:'flex-start',
                               gap:12, width:cw })}>
              <CheckBox checked={cb} onChange={setCb}/>
              <span style={{ fontSize:15, fontWeight:400, color:'#3f3f3f', lineHeight:'1.4' }}>
                Turn this webinar to a case study and publish it to 2.2 M daily newspaper readers
              </span>
            </div>
            <BlueBtn label="Buy us a coffee" mTop={783} dTop={724} onClick={goThankYou} mLeft={59} dLeft={0}/>
          </>
        )
      )}
    </>
  );
}

/* ─── Thank You ─────────────────────────────────────────────── */
function PageThankYou({ isMob, cw }: { isMob:boolean; cw:number }) {
  const mNT = [592,648], dNT = [562,618];
  const notifs = ['Notify me of industry specific student innovations',
                  'Notify me on consultantship opportunities'];
  return (
    <>
      {isMob && <><MobileBrand text="Home"/><MobileTitle text="Thank you"/></>}
      <HeroImage isMob={isMob} cw={cw}/>
      <p style={abs({ left:isMob?59:0, top:isMob?438:dy(461),
                      width:isMob?301:cw, fontSize:16, fontWeight:400,
                      color:'#3f3f3f', lineHeight:'normal' })}>
        Thank you [LinkedIn profile name] for joining our global community of domain experts.
        We will be expecting you from [specific date and time]. Our innovation community looks
        forward to engaging from you. Check your email for details.
      </p>
      {notifs.map((lbl, i) => (
        <div key={i} style={abs({ left:isMob?59:0, top:isMob?mNT[i]:dy(dNT[i]),
                                   width:isMob?302:cw, height:48,
                                   background:'#f5f4f0', borderRadius:5,
                                   display:'flex', alignItems:'center',
                                   padding:'0 24px', justifyContent:'space-between' })}>
          <span style={{ fontSize:16, fontWeight:400, color:'#3f3f3f' }}>{lbl}</span>
          <ChevronSVG/>
        </div>
      ))}
      <BlueBtn label="Sign me up" mTop={783} dTop={724} onClick={() => {}} mLeft={59} dLeft={0}/>
      {isMob && <MobileDots active={2}/>}
    </>
  );
}

/* ─── Events ────────────────────────────────────────────────── */
function PageEvents({ isMob, cw }: { isMob:boolean; cw:number }) {
  return (
    <>
      {isMob && <><MobileBrand text="Events"/></>}
      <div style={abs({ left:isMob?59:0, top:isMob?221:dy(167),
                        width:isMob?302:cw, height:isMob?553:596,
                        borderRadius:10, background:'#e4edff',
                        display:'flex', flexDirection:'column',
                        alignItems:'center', justifyContent:'center', gap:10 })}>
        <p style={{ fontSize:16, fontWeight:300, color:'#878787', textAlign:'center' }}>
          No upcoming events yet.
        </p>
        <p style={{ fontSize:14, fontWeight:300, color:'#b0b8d1', textAlign:'center' }}>
          Check back soon.
        </p>
      </div>
    </>
  );
}

/* ─── Case Studies ──────────────────────────────────────────── */
function PageCaseStudies({ isMob, cw }: { isMob:boolean; cw:number }) {
  const studies = [
    { name:'Sample case study name',     pub:'Read it in The Standard'     },
    { name:'Innovation in AgriTech',     pub:'Read it in The Standard'     },
    { name:'Fintech Growth in Kenya',    pub:'Read it in Business Daily'   },
    { name:'HealthTech Solutions 2024',  pub:'Read it in Nation Media'     },
  ];
  const baseTop = isMob ? 224 : dy(181);
  return (
    <>
      {isMob && (
        <><MobileBrand text="Case studies"/>
          <p style={abs({ right:59, top:145, fontSize:16, fontWeight:400, color:'#878787' })}>
            Published in The Standard
          </p>
        </>
      )}
      {studies.map((s, i) => (
        <div key={i} style={abs({ left:isMob?59:0, top: baseTop+i*56, width:isMob?302:cw,
                                   display:'flex', alignItems:'center',
                                   justifyContent:'space-between',
                                   paddingBottom:16, borderBottom:'1px solid #e0e0e0' })}>
          <span style={{ fontSize:16, fontWeight:400, color:'#3f3f3f' }}>{s.name}</span>
          {!isMob && <span style={{ fontSize:16, fontWeight:400, color:'#878787' }}>{s.pub}</span>}
          <a href="#" style={{ color:'#0059ff', display:'flex', alignItems:'center' }}>
            <ArrowSVG/>
          </a>
        </div>
      ))}
    </>
  );
}

/* ─── Partners ──────────────────────────────────────────────── */
function PagePartners({ isMob, cw }: { isMob:boolean; cw:number }) {
  const partners = [
    { img:IMG.SG,     wD:162, hD:162, mL:39,  mT:206, mW:162, mH:162, alt:'SG'     },
    { img:IMG.ZETECH, wD:119, hD:96,  mL:235, mT:239, mW:119, mH:96,  alt:'Zetech' },
    { img:IMG.MAASAI, wD:103, hD:103, mL:68,  mT:394, mW:103, mH:103, alt:'Maasai' },
    { img:IMG.KDK,    wD:96,  hD:95,  mL:253, mT:398, mW:96,  mH:95,  alt:'KDK'   },
  ];
  const spacing = Math.round(cw / 5);
  const dL = [0, spacing, spacing*2, spacing*3];
  const dT = [135, 171, 163, 171];
  return (
    <>
      {isMob && (
        <><MobileBrand text="Partners"/>
          <p style={abs({ left:230, top:145, fontSize:16, fontWeight:400, color:'#0059ff' })}>See all</p>
          <p style={abs({ left:304, top:145, fontSize:16, fontWeight:400, color:'#878787' })}>Join us</p>
        </>
      )}
      {partners.map((p, i) => (
        <div key={i} style={abs({
          left:   isMob ? p.mL : dL[i],
          top:    isMob ? p.mT : dy(dT[i]),
          width:  isMob ? p.mW : p.wD,
          height: isMob ? p.mH : p.hD,
          borderRadius: 8, overflow:'hidden', background:'#f8f9fa',
        })}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.img} alt={p.alt} style={{ width:'100%', height:'100%', objectFit:'contain' }}/>
        </div>
      ))}
    </>
  );
}

/* ─── Marketplace ───────────────────────────────────────────── */
function PageMarketplace({ isMob, cw, state, setState }:
  { isMob:boolean; cw:number; state:AppState; setState:(s:AppState)=>void }) {
  const { cat } = state;
  const cats = ['All','Finance','Agriculture','Hospitality','Education','Health','Non-profit'];
  const startups = [
    { name:'Start-up name',    desc:'Description of start-up / innovation', rating:4 },
    { name:'AgroTech Kenya',   desc:'Smart farming for smallholders',       rating:5 },
    { name:'FinAccess Ltd',    desc:'Mobile-first financial inclusion',     rating:4 },
    { name:'EduReach',         desc:'Bridging education gaps via tech',     rating:3 },
    { name:'MediConnect',      desc:'Affordable healthcare access',         rating:5 },
  ];
  const barTop  = isMob ? 225  : dy(167);
  const listTop = isMob ? 295  : dy(248);
  return (
    <>
      {isMob && (
        <><MobileBrand text="Marketplace"/>
          <p style={abs({ left:230, top:145, fontSize:16, fontWeight:400, color:'#878787' })}>See all</p>
          <p style={abs({ left:304, top:145, fontSize:16, fontWeight:400, color:'#0059ff' })}>Add</p>
        </>
      )}
      {/* Category bar */}
      <div style={abs({ left:isMob?59:0, top:barTop, width:isMob?296:cw, height:48,
                        background:'#fff', border:'1px solid #e0e0e0', borderRadius:8,
                        display:'flex', alignItems:'center', padding:'0 10px',
                        gap:2, overflow:'hidden' })}>
        {cats.map(c => (
          <button key={c} onClick={() => setState({ ...state, cat:c })}
            style={txt({ fontSize:13, fontWeight: cat===c?500:400,
                         color: cat===c?'#0059ff':'#878787',
                         background: cat===c?'#f0f5ff':'none',
                         borderRadius:6, border:'none', cursor:'pointer',
                         whiteSpace:'nowrap', padding:'4px 8px', transition:'all .12s' })}>
            {c}
          </button>
        ))}
      </div>
      {/* Startup list */}
      {startups.map((s, i) => (
        <div key={i} style={abs({ left:isMob?59:0, top: listTop + i*112,
                                   width:isMob?296:cw, display:'flex', alignItems:'center',
                                   gap:16, height:112,
                                   borderBottom:'1px solid #e0e0e0' })}>
          <div style={{ width:72, height:72, borderRadius:8, background:'#e4edff', flexShrink:0 }}/>
          <div style={{ flex:1, minWidth:0 }}>
            <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:5 }}>
              <span style={{ fontSize:16, fontWeight:500, color:'#000' }}>{s.name}</span>
              <span style={{ fontSize:12, color:'#f5a623' }}>
                {'★'.repeat(s.rating)}{'☆'.repeat(5-s.rating)}
              </span>
            </div>
            <p style={{ fontSize:14, fontWeight:400, color:'#878787',
                        overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>
              {s.desc}
            </p>
          </div>
          <a href="#" style={{ color:'#0059ff', flexShrink:0 }}><ArrowSVG/></a>
        </div>
      ))}
    </>
  );
}

/* ══════════════════════════════════════════════════════════════
   MAIN APP
══════════════════════════════════════════════════════════════ */
export default function InnovationZ() {
  const [state, setStateRaw] = useState<AppState>(INITIAL_STATE);
  const [menuOpen, setMenuOpen] = useState(false);
  const isMob = useIsMobile();
  const availW = useAvailW(isMob);
  const innerPad = Math.round(availW * 0.218);
  const cw = Math.min(900, availW - innerPad * 2);
  const cleft = SIDEBAR + innerPad;
  const cright = innerPad;

  const setState = useCallback((s: AppState) => setStateRaw(s), []);

  const navigate = (page: Page) => {
    setStateRaw({ ...state, page, sub: page==='home'?'get-started':page, pay:'card', cb:false });
    setMenuOpen(false);
  };
  const goSub = (sub: string) => {
    setStateRaw({ ...state, sub, ...(sub==='buy-coffee' ? { pay:'card', cb:false } : {}) });
  };

  const navItems = NAV_CONFIG[state.page] || NAV_CONFIG.home;

  /* render content */
  const renderContent = () => {
    const props = { isMob, cw };
    if (state.page === 'home') {
      if (state.sub === 'schedule-event') return <PageSchedule {...props}/>;
      if (state.sub === 'buy-coffee')     return <PageCoffee  {...props} state={state} setState={setState}/>;
      if (state.sub === 'thank-you')      return <PageThankYou {...props}/>;
      return <PageHome {...props} onGoSub={goSub}/>;
    }
    if (state.page === 'events')       return <PageEvents       {...props}/>;
    if (state.page === 'case-studies') return <PageCaseStudies  {...props}/>;
    if (state.page === 'partners')     return <PagePartners     {...props}/>;
    if (state.page === 'marketplace')  return <PageMarketplace  {...props} state={state} setState={setState}/>;
    return null;
  };

  return (
    <div style={{
      position: 'fixed', inset: 0,
      background: isMob ? '#f0f2f5' : '#fff',
      display: isMob ? 'flex' : 'block',
      alignItems: isMob ? 'center' : undefined,
      justifyContent: isMob ? 'center' : undefined,
      overflow: 'hidden',
    }}>
      {/* ── Mobile phone frame ── */}
      {isMob ? (
        <div style={{
          position: 'relative', width:420, height:912,
          borderRadius:24, border:'8px solid #111',
          boxShadow:'0 8px 40px rgba(0,0,0,.2)',
          background:'#fff', overflow:'hidden',
        }}>
          <MobileHamburger onClick={() => setMenuOpen(true)}/>
          {menuOpen && (
            <MobileMenu page={state.page} onNav={navigate} onClose={() => setMenuOpen(false)}/>
          )}
          <div style={{ position:'absolute', inset:0, overflow:'hidden' }}>
            {renderContent()}
          </div>
        </div>
      ) : (
        /* ── Desktop full-screen frame ── */
        <>
          {/* Sidebar */}
          <div className="sb">
            <div className="sbl" onClick={() => navigate('home')}>InnovationZ</div>
            <nav className="sbn">
              {(['home','events','case-studies','partners','marketplace'] as Page[]).map(p => (
                <a key={p} className={`ni${state.page===p?' on':''}`} onClick={() => navigate(p)}>
                  {p==='case-studies'?'Case studies':p.charAt(0).toUpperCase()+p.slice(1)}
                </a>
              ))}
            </nav>
            <div className="sbc">Contact us</div>
          </div>

          {/* Top nav */}
          <div className="tn">
            {navItems.map(item => (
              <button key={item.k} className={`tb${state.sub===item.k?' on':''}`}
                      onClick={() => goSub(item.k)}>
                {item.l}
              </button>
            ))}
          </div>

          {/* Content */}
          <div style={{
            position:'absolute', left:cleft, right:cright,
            top:TOP, bottom:0, overflow:'hidden',
          }}>
            {renderContent()}
          </div>
        </>
      )}
    </div>
  );
}
