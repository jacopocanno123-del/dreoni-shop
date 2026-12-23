/* © 2026 jacopocanno123-del. Tutti i diritti riservati. Anteprima dimostrativa: vietato copiare o riutilizzare codice e design senza permesso scritto. Vedi LICENSE.md */
/* Icone Dreoni: tratto nero = sedile e contesto, rosso = la parte che compri */
(function(){
const R='var(--red)';
const wrap=(vb,b,c='')=>`<svg class="ic ${c}" viewBox="${vb}" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${b}</svg>`;
const st='stroke="#fff" stroke-width="1.6" stroke-dasharray="2.6 2.6"';
const HEAD='M25 5.5h14a3 3 0 0 1 3 3.4l-.8 5.2a3 3 0 0 1-3 2.6H25.800a3 3 0 0 1-3-2.600L22 8.900a3 3 0 0 1 3-3.400Z';
const BACK='M22.500 20h19a5 5 0 0 1 5 4.500L48.500 41h-33l2-16.500a5 5 0 0 1 5-4.500Z';
const CUSH='M16 41h32a5 5 0 0 1 5 5v2a5 5 0 0 1-5 5H16a5 5 0 0 1-5-5v-2a5 5 0 0 1 5-5Z';
const POSTS='M28 16.700V20M36 16.700V20', LEGS='M19 53v6M45 53v6M15 59h34';
const rf=`fill="${R}"`;
const cat={
 fodere:`<path d="${POSTS}"/><path d="${HEAD}" ${rf}/><path d="${BACK}" ${rf}/><path d="${CUSH}" ${rf}/><path d="${LEGS}"/><path d="M26 22v17M38 22v17M24 43v8M40 43v8" ${st}/>`,
 coprisedili:`<path d="${BACK}"/><path d="${CUSH}"/><path d="${LEGS}"/><path d="M24.500 4h15a4 4 0 0 1 4 3.500l1.200 10.500c3 .8 4.300 2.700 4.600 5.200l1 9.800c-3.500 3.400-6.500-1.600-9.800 1-3.200 2.600-5.600 2.400-8.500 0-3-2.500-5.500-2.500-8.500 0s-6.500-2.400-9.800-1l1-9.800c.3-2.500 1.600-4.400 4.600-5.200L20.500 7.500a4 4 0 0 1 4-3.500Z" ${rf}/><path d="M21 19.500h22" ${st}/><path d="M20 53c0 4 4 4 4 1M44 53c0 4-4 4-4 1"/>`,
 imbottiture:`<path d="M9 25c0-4 3-7 7-7h32c4 0 7 3 7 7v9H9z" ${rf}/><circle cx="19" cy="26" r="1.300" fill="#fff" stroke="none"/><circle cx="27" cy="23.500" r="1.300" fill="#fff" stroke="none"/><circle cx="33" cy="28.500" r="1.300" fill="#fff" stroke="none"/><circle cx="41" cy="24.500" r="1.300" fill="#fff" stroke="none"/><circle cx="47" cy="28.500" r="1.300" fill="#fff" stroke="none"/><path d="M13 38l5 4-5 4 5 4M24 38l5 4-5 4 5 4M35 38l5 4-5 4 5 4M46 38l5 4-5 4 5 4M8 54h48M32 6v6M28.500 9.500 32 13l3.500-3.500"/>`,
 tappeti:`<path d="M14 8h24c3 0 4 1.500 4.500 4L45 25l7 4c2 1.200 3 3 3 5v16c0 3-2 5-5 5H14c-3 0-5-2-5-5V13c0-3 2-5 5-5Z"/><path d="M15 13h21.500l3 15 8.500 5v16H15z" ${st} style="stroke:currentColor;stroke-width:1.600"/><path d="M19 28h13a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H19a2 2 0 0 1-2-2V30a2 2 0 0 1 2-2Z" ${rf}/><path d="M21 33h9M21 37h9M21 41h9" stroke="#fff" stroke-width="1.600"/>`,
 braccioli:`<path d="M20 17h30a8 8 0 0 1 0 16H20a8 8 0 0 1 0-16Z" ${rf}/><path d="M21 21.500h28" ${st}/><path d="M18 33v7l-6 5v12M12 45h12v12M8 57h22"/><circle cx="18" cy="39" r="2.500" fill="var(--paper,#fff)"/>`,
 accessori:`<path d="M8 17h48v26a8 8 0 0 1-8 8H16a8 8 0 0 1-8-8z"/><path d="M8 28c8 5 16 7 24 7s16-2 24-7v15a8 8 0 0 1-8 8H16a8 8 0 0 1-8-8z" ${rf}/><path d="M12 35c6 3 13 4.500 20 4.500S46 38 52 35" ${st}/><path d="M18 17V9h14v8M36 17l4-7 8 3-2 4"/>`,
 pandofole:`<path d="M5 45c0-3 2-5 5-5 7 0 11-4 15-11 3-6 9-9 16-8 9 1 16 8 18 17 .7 3 0 7-3 7z" ${rf}/><path d="M29 27c5 1.500 9 5 10.500 12" ${st}/><path d="M4 45h54c2 0 2 6-1 6H8c-3 0-4-3-4-6Z"/><path d="M46 28l4-3M49.500 32.500l4.500-2"/>`,
 ricamo:`<path d="M56 6 28 38M56 6c2 3-1 8-4 11L30 40c-1.500 1.500-4 0-2.500-2.500"/><path d="M28 39C18 50 8 48 9 40s12-10 15-3-3 18-12 20" stroke="${R}" stroke-width="3"/><path d="M27 57h28" stroke="${R}" stroke-width="3" stroke-dasharray="5 4"/>`
};
/* formati: rosso = cosa ricevi */
const seat=(x,s,b,c)=>`<g transform="translate(${x} ${s.y||0}) scale(${s.k||.62})"><path d="${POSTS}"/><path d="${HEAD}" ${b?rf:''}/><path d="${BACK}" ${b?rf:''}/><path d="${CUSH}" ${c?rf:''}/><path d="${LEGS}"/></g>`;
const bench=(r)=>`<path d="M22 8h52a4 4 0 0 1 4 4v10H18V12a4 4 0 0 1 4-4Z" ${r?rf:''}/><path d="M16 22h64a3 3 0 0 1 3 3v2a3 3 0 0 1-3 3H16a3 3 0 0 1-3-3v-2a3 3 0 0 1 3-3Z" ${r?rf:''}/><path d="M48 8v22"/>`;
const F=(b)=>wrap('0 0 96 72',b,'fmt');
const fmt={
 completo:F(bench(1)+seat(8,{y:33,k:.62},1,1)+seat(48,{y:33,k:.62},1,1)),
 singola:F(seat(13,{y:1,k:1.1},1,1)), seduta:F(seat(13,{y:1,k:1.1},0,1)),
 coppia:F(seat(4,{y:9,k:.86},1,1)+seat(38,{y:9,k:.86},1,1)),
 post:F(seat(4,{y:9,k:.86},1,1)+seat(38,{y:9,k:.86},1,1)+'<path d="M2 5h92" stroke-dasharray="3 4"/>'),
 tre:F(seat(-2,{y:14,k:.66},1,1)+seat(27,{y:14,k:.66},1,1)+seat(56,{y:14,k:.66},1,1)),
 centrale:F(seat(-2,{y:14,k:.66},0,0)+seat(27,{y:14,k:.66},1,1)+seat(56,{y:14,k:.66},0,0)),
 panche:F(`<g transform="translate(0 2)">${bench(1)}</g><g transform="translate(0 38)">${bench(1)}</g>`),
 quattro:F(seat(8,{y:-1,k:.56},1,1)+seat(48,{y:-1,k:.56},1,1)+seat(8,{y:36,k:.56},1,1)+seat(48,{y:36,k:.56},1,1))
};
const u={
 search:'<circle cx="10.500" cy="10.500" r="6.500"/><path d="m20 20-4.700-4.700"/>', bag:'<path d="M5 8h14l1 12H4zM8.500 8V6.500a3.500 3.500 0 0 1 7 0V8"/>',
 heart:'<path d="M12 20S4 15 4 9a4 4 0 0 1 8-1.500A4 4 0 0 1 20 9c0 6-8 11-8 11Z"/>', check:'<path d="m5 12.500 4.500 4.500L19 7"/>', x:'<path d="M6 6l12 12M18 6 6 18"/>',
 right:'<path d="M5 12h14M13 6l6 6-6 6"/>', chev:'<path d="m9 6 6 6-6 6"/>', down:'<path d="m6 9 6 6 6-6"/>', back:'<path d="M19 12H5M11 6l-6 6 6 6"/>',
 truck:'<path d="M3 6h11v10H3zM14 10h4l3 3v3h-7z"/><circle cx="7.500" cy="17.500" r="2"/><circle cx="17.500" cy="17.500" r="2"/>', shield:'<path d="M12 3l8 3v6c0 5-3.500 7.500-8 9-4.500-1.500-8-4-8-9V6z"/><path d="m8.500 12 2.500 2.500 4.500-5"/>',
 tools:'<path d="M14.500 6a4 4 0 0 0-5 5L4 16.500 7.500 20l5.500-5.500a4 4 0 0 0 5-5l-2.500 2.500-3-.5-.5-3z"/>', lock:'<path d="M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3"/>', ret:'<path d="M4 9h11a5 5 0 0 1 0 10H8M8 5 4 9l4 4"/>',
 filter:'<path d="M4 7h16M7 12h10M10 17h4"/>', home:'<path d="m4 11 8-7 8 7v9h-5v-6H9v6H4z"/>', grid:'<path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/>', car:'<path d="M3 16v-4l2-1 2-5h9l3 5 2 1v4z"/><circle cx="7.500" cy="16.500" r="2"/><circle cx="16.500" cy="16.500" r="2"/>',
 phone:'<path d="M6 4h4l1.500 4.500L9 10.500a11 11 0 0 0 4.500 4.500l2-2.500L20 14v4c0 1.500-1 2-2 2C10.500 20 4 13.500 4 6c0-1 .5-2 2-2Z"/>', wa:'<path d="M4 20l1.200-4A8 8 0 1 1 8.200 19z"/><path d="M9 8.500c0 3.500 3 6.500 6.500 6.500l.5-2-2-1-1 1c-1-.5-1.800-1.300-2.300-2.300l1-1-1-2z" fill="currentColor" stroke="none"/>',
 pin:'<path d="M12 21s7-6 7-11.500a7 7 0 0 0-14 0C5 15 12 21 12 21Z"/><circle cx="12" cy="9.500" r="2.500"/>', card:'<path d="M3 6h18v12H3zM3 10h18M6.500 14.500h4"/>', bank:'<path d="M4 10 12 4l8 6zM6 10v7M10 10v7M14 10v7M18 10v7M4 20h16"/>', trash:'<path d="M5 7h14M9 7V4.500h6V7M7 7l1 13h8l1-13"/>', mail:'<path d="M3 6h18v12H3zM3 7l9 6 9-6"/>', edit:'<path d="M4 20l1-4L16 5l3 3L8 19z"/>', plus:'<path d="M12 5v14M5 12h14"/>', minus:'<path d="M5 12h14"/>', store:'<path d="M4 10v10h16V10M3 10l2-6h14l2 6zM9 20v-6h6v6"/>', cert:'<circle cx="12" cy="9" r="5.500"/><path d="m8.500 13.500-1 7L12 18l4.500 2.500-1-7M9.800 9l1.600 1.600 3-3.200"/>', clock:'<circle cx="12" cy="12" r="8.500"/><path d="M12 7v5l3.500 2"/>', zoom:'<circle cx="10.500" cy="10.500" r="6.500"/><path d="m20 20-4.700-4.700M10.500 7.500v6M7.500 10.500h6"/>'
};
/* furgoni, stesso linguaggio a macchie nere dei disegni auto */
const wheel=(x,r=17)=>`<circle cx="${x}" cy="138" r="${r}" fill="currentColor"/><circle cx="${x}" cy="138" r="${r*.52}" fill="var(--paper,#fff)" stroke="none"/><circle cx="${x}" cy="138" r="${r*.2}" fill="currentColor" stroke="none"/>`;
const V=b=>`<svg class="van" viewBox="0 0 320 172" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${b}</svg>`;
const van={
 van17:V(`<path d="M14 138v-24c0-8 4-13 12-15l28-8 34-43c6-8 13-11 23-11h181c8 0 12 4 12 12v89z"/><path d="M62 90l30-38c3-3 6-5 11-5h26v43z" fill="currentColor"/><path d="M137 90V47h40v43z"/><path d="M185 50v88M137 90v48M185 92h117M14 116h34M190 60h108M284 100v14"/><path d="M24 101l24-8-4 12-20 4z" fill="currentColor"/><path d="M142 98h11"/><path d="M58 92l-7-12 10-2 6 10" fill="currentColor"/>${wheel(64)}${wheel(254)}<path d="M84 138h150"/>`),
 van06:V(`<path d="M14 138v-20c0-9 3-15 11-19l25-12 32-38c6-7 12-9 21-9h188c9 0 13 5 13 13v85z"/><path d="M58 88l28-33c3-3 6-4 10-4h32v37z" fill="currentColor"/><path d="M136 88V51h42v37z"/><path d="M186 44v94M136 88v50M186 96h118M14 122h36"/><path d="M22 104c6-8 14-12 22-13 0 8-6 15-22 17z" fill="currentColor"/><path d="M16 126h26v8H16z" fill="currentColor"/><path d="M142 97h11M55 90l-8-10 9-3 7 9" />${wheel(66)}${wheel(252)}<path d="M86 138h146"/>`),
 van03:V(`<path d="M18 138v-26c0-6 3-9 9-11l33-10 30-36c5-6 10-8 18-8h178c8 0 12 4 12 12v79z"/><path d="M68 91l24-29c3-3 5-4 9-4h28v33z" fill="currentColor"/><path d="M137 91V58h40v33z"/><path d="M185 50v88M137 91v47M185 100h113M18 118h36M22 126h30"/><path d="M26 103l20-6v11H25z" fill="currentColor"/><path d="M143 100h10M64 92l-6-11 9-1 5 9"/>${wheel(70,16)}${wheel(248,16)}<path d="M88 138h142"/>`),
 transit:V(`<path d="M16 138v-22c0-9 5-14 14-17l24-8 36-41c5-6 11-9 19-9h177c14 0 20 6 20 18v79z"/><path d="M60 91l32-36c3-3 6-4 10-4h25v40z" fill="currentColor"/><path d="M135 91V51h38l6 40z"/><path d="M190 48v90M135 91v47M190 100h116M16 118h38M200 60h90v26h-90z"/><path d="M24 102l28-9-8 14-20 3z" fill="currentColor"/><path d="M26 120h20" stroke-width="6"/><path d="M141 100h10"/>${wheel(68)}${wheel(256)}<path d="M88 138h148"/>`),
 porter:V(`<path d="M52 138v-34l16-46c3-8 8-11 16-11h166c8 0 12 4 12 12v79z"/><path d="M66 90l10-28c2-4 4-6 8-6h32v34z" fill="currentColor"/><path d="M124 90V56h44v34z"/><path d="M176 48v90M124 90v48M176 98h86M52 112h20M186 58h66v28h-66z"/><path d="M57 98h14v10H55z" fill="currentColor"/><path d="M130 99h10"/>${wheel(98,15)}${wheel(228,15)}<path d="M115 138h96"/>`)
};
window.IC={cat:k=>wrap('0 0 64 64',cat[k],'cat'),fmt:k=>fmt[k]||'',ui:k=>`<svg class="ui" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${u[k]}</svg>`,van,star:'<svg class="ui star" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="m12 2.500 2.900 6.200 6.800.8-5 4.600 1.300 6.700L12 17.500 6 20.800l1.300-6.700-5-4.600 6.800-.8z"/></svg>'};
})();
