const $=id=>document.getElementById(id);
const fmt=n=>n.toLocaleString('zh-TW',{minimumFractionDigits:2,maximumFractionDigits:2});
function showTab(t){document.querySelectorAll('.tabpage').forEach(p=>p.classList.toggle('hidden',p.id!=='tab-'+t));document.querySelectorAll('.tabs button').forEach(b=>b.classList.toggle('on',b.dataset.t===t));}
document.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>showTab(b.dataset.t));
function applyTheme(m){if(m==='auto')document.documentElement.removeAttribute('data-theme');else document.documentElement.dataset.theme=m;localStorage.setItem('theme',m);$('themeBtn').textContent=m==='dark'?'☀️ 淺色':m==='light'?'🌙 深色':'🌓 自動';}
let theme=localStorage.getItem('theme')||'auto';applyTheme(theme);
$('themeBtn').onclick=()=>{theme=theme==='auto'?'dark':theme==='dark'?'light':'auto';applyTheme(theme);};
// 純公式（供自我測試共用）
function overtime(hourly,hours,rest){const a=Math.min(hours,2),b=rest?Math.min(Math.max(hours-2,0),6):Math.max(hours-2,0),c=rest?Math.max(hours-8,0):0;return{parts:[a*hourly*4/3,b*hourly*5/3,c*hourly*8/3],total:a*hourly*4/3+b*hourly*5/3+c*hourly*8/3};}
function holiday(monthly,hours){const hourly=monthly/240,base=hours>0?monthly/30:0,a=Math.min(Math.max(hours-8,0),2),b=Math.max(hours-10,0);return{base,extra:a*hourly*4/3+b*hourly*5/3,total:base+a*hourly*4/3+b*hourly*5/3};}
function leaveCash(monthly,days){return monthly/30*days;}
if(typeof module!=='undefined')module.exports={overtime,holiday,leaveCash};
function calc1(){const type=$('payType').value,amt=parseFloat($('payAmt').value)||0,h=parseFloat($('otHours').value)||0,rest=$('dayType').value==='rest';const hourly=type==='monthly'?amt/240:amt;const r=overtime(hourly,h,rest);
$('r1').innerHTML=`平日每小時工資額：${fmt(hourly)} 元${type==='monthly'?'（月薪 ÷ 240）':''}\n前 2 小時（4/3 倍，約 1.34 倍）：${fmt(r.parts[0])} 元\n${rest?'第 3 到 8 小時':'第 3 小時起'}（5/3 倍，約 1.67 倍）：${fmt(r.parts[1])} 元${rest?`\n第 9 小時起（8/3 倍，約 2.67 倍）：${fmt(r.parts[2])} 元`:''}\n加班費合計約 <b>${fmt(r.total)} 元</b>`;}
function calc2(){const m=parseFloat($('hMonthly').value)||0,h=parseFloat($('hHours').value)||0,r=holiday(m,h);
$('r2').innerHTML=`8 小時內加發一日工資（月薪 ÷ 30）：${fmt(r.base)} 元\n超過 8 小時加班費（第 9 到 10 小時 4/3 倍、第 11 到 12 小時 5/3 倍）：${fmt(r.extra)} 元\n國定假日出勤加發合計約 <b>${fmt(r.total)} 元</b>\n（月薪本身照領，這是另外加發的金額）`;}
function calc3(){const m=parseFloat($('lMonthly').value)||0,d=parseFloat($('lDays').value)||0;
$('r3').innerHTML=`一日工資（月薪 ÷ 30）：${fmt(m/30)} 元\n剩餘特休 ${d} 天折現約 <b>${fmt(leaveCash(m,d))} 元</b>`;}
$('c1').onclick=calc1;$('c2').onclick=calc2;$('c3').onclick=calc3;
calc1();calc2();calc3();
