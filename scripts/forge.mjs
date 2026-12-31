// Dùng thư viện chuẩn của Node.js 22+. Chỉ tạo bảng tu vi, giữ nguyên banner.
import { readFile, writeFile } from "node:fs/promises";

const owner = "macchu25";
const realms = [
  [0,"Luyện Khí"], [100,"Trúc Cơ"], [250,"Kim Đan"], [500,"Nguyên Anh"],
  [1000,"Hóa Thần"], [2000,"Ma Tôn"], [4000,"Vạn Cổ Ma Tôn"]
];
const tones = { NONE:"#dcd5c4", FIRST_QUARTILE:"#99b9a7",
  SECOND_QUARTILE:"#548d7c", THIRD_QUARTILE:"#23675e", FOURTH_QUARTILE:"#0c393a" };
async function calendar(){
  const token = process.env.GITHUB_TOKEN;
  if(!token) throw new Error("Thiếu GITHUB_TOKEN. Giữ nguyên dữ liệu đang có.");
  const query = `query($login:String!){ user(login:$login){
    contributionsCollection { contributionCalendar { totalContributions
      weeks { contributionDays {date weekday contributionCount contributionLevel} }
    } }
  }}`;
  const res=await fetch("https://api.github.com/graphql",{
    method:"POST", signal:AbortSignal.timeout(30000),
    headers:{Authorization:"Bearer "+token,"Content-Type":"application/json","User-Agent":owner+"-profile"},
    body:JSON.stringify({query,variables:{login:owner}})
  });
  if(!res.ok) throw new Error("GitHub HTTP "+res.status);
  const json=await res.json();
  if(json.errors?.length)throw new Error(json.errors.map(e=>e.message).join(" / "));
  return json.data.user.contributionsCollection.contributionCalendar;
}
function mountain(skyline,base,color,alpha,seed) {
  let path="M"+skyline[0][0]+" "+base;
  let noise=0;
  for(let k=1;k<skyline.length;k++){
    const [x1,y1]=skyline[k-1], [x2,y2]=skyline[k];
    for(let x=x1;x<x2;x+=2){
      seed=seed*16807%2147483647;
      noise=.65*noise+4.1*(seed/2147483647-.5);
      const y=y1+(y2-y1)*(x-x1)/(x2-x1)+noise;
      path+=" L"+x+" "+y.toFixed(1);
    }
  }
  return '<path d="'+path+' L'+skyline.at(-1)[0]+' '+base+' Z" fill="'+color+'" opacity="'+alpha+'"/>';
}
function landscape(){
  const far=[[225,137],[309,115],[330,94],[360,109],[404,81],[425,89],[450,56],[462,61],[480,37],[497,53],[506,74],[519,60],[540,71],[583,24],[594,47],[602,38],[621,75],[636,83],[665,69],[694,97],[731,81],[755,110],[820,125],[882,137]];
  const near=[[259,137],[369,118],[410,89],[435,97],[466,84],[497,94],[535,60],[549,78],[566,76],[589,103],[600,95],[627,111],[671,84],[713,112],[768,132]];
  return '<g mask="url(#mist)">'+mountain(far,140,"#68695b",.24,72)+mountain(near,140,"#335252",.25,371)+
    mountain([[351,137],[425,110],[462,120],[507,99],[521,109],[550,100],[574,123],[630,129],[695,137]],140,"#283e3c",.3,412)+
    '</g><g fill="#596762"><path d="M485 25q8 0 12 5q3-6 13-7q-8 2-13 11q-5-7-12-9 M518 44q6-1 10 3q4-5 11-5q-7 2-11 8q-5-5-10-6 M453 33q6 0 9 3q3-4 10-4q-7 2-10 7q-3-4-9-6"/></g>';
}
// The dragon crosses a second rendering of the public calendar. It never changes activity.
function blackDragon() {
  const track="M-82 237 C20 140 81 308 173 233 S303 199 385 246 S533 277 607 224 S759 203 839 245 S966 269 1053 219 Q1128 181 1265 249";
  const move=d=>'<animateMotion path="'+track+'" dur="19s" begin="'+d.toFixed(3)+'s" calcMode="paced" rotate="auto" repeatCount="indefinite"/>';
  let out='<g class="dragon" opacity=".95">';
  for(let i=23;i>0;i--){
    let r=(8.8*(1-i/25)**.65).toFixed(1);
    let g='<circle r="'+r+'" fill="#172e2e" stroke="#274c4a" stroke-width="0.5"/>';
    if(i%2===1)g+='<path d="M-4 -4 L-7 -12 L2 -6 L4 0 L0 -3 Z" fill="#1d3936"/><path d="M-3 -3 q4 1 4 5" stroke="#c4a76c" stroke-width="1.1" fill="none"/>';
    out+='<g>'+move(-2.7+i*.079)+'<g transform="scale('+Math.min(1,.15+(25-i)/12).toFixed(2)+')">'+g+'</g></g>';
  }
  out+='<g>'+move(-2.7)+`<path fill="#192e2e" d="M-11 1l-13-15 18 6-7-11 19 8 5 6 12 3 2 6-13 4 4 5-13-4-13 5 3-7-12 1Z"/>
    <path d="M7-6Q-1-18-13-19M-3-11l-2-11 M-2-7Q-9-13-21-12" fill="none" stroke="#947447" stroke-width="2.3" stroke-linecap="round"/>
    <path fill="#d4f8cf" d="M2 -5l9 3-4 2-3-1Z"/><path fill="#d4b879" d="M12 3l12-1-5 3-9 1-5-2Z"/>
    <path d="M21 2q20 3 8 14q-10 8-18 0t-20 6 M18 3q13 6 20 0t11 1 M0-5Q-5-10-13-7" stroke="#28524f" stroke-width="1.4" fill="none"/></g></g>`;
  return out;
}
function render(stats) {
  const count=stats.totalContributions;
  const weeks=stats.weeks;
  if (!Number.isSafeInteger(count)||count<0||!Array.isArray(weeks)||!weeks.length||weeks.length>54)
    throw new Error("Dữ liệu lịch không hợp lệ.");
  const rank=realms.findLastIndex(([start])=>count>=start), [start,name]=realms[rank];
  const next=realms[rank+1];
  const progress=next?(count-start)/(next[0]-start):1;
  const steps=next?"Còn "+(next[0]-count).toLocaleString("vi-VN")+" điểm tới "+next[1]:"Đã đạt cảnh giới tối cao";
  const heading=count.toLocaleString("vi-VN")+" điểm tu vi";
  const font='Georgia, "Times New Roman", "Noto Serif", serif';
  const sans='Arial, "Liberation Sans", sans-serif';
  let cells="",lastDate="";
  const dx=1008/weeks.length;
  weeks.forEach(({contributionDays},i)=>{
    if(!contributionDays.length) throw new Error("Thiếu ngày.");
    for(const day of contributionDays){
      const {date,weekday,contributionLevel:level,contributionCount:n}=day;
      if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||date<=lastDate||!Number.isInteger(weekday)||weekday<0||weekday>6||
        !Object.hasOwn(tones,level)||!Number.isSafeInteger(n)||n<0) throw new Error("Dữ liệu ngày không hợp lệ.");
      lastDate=date;
      cells+='<rect x="'+(46+dx*i).toFixed(2)+'" y="'+(168+weekday*19)+'" width="'+Math.min(15,dx-3).toFixed(2)+'" height="15" rx="2" fill="'+tones[level]+'"><title>'+date+' · '+n+'</title></rect>\n';
    }
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1100 352" width="1100" height="352" role="img" aria-labelledby="title descr">
  <title id="title">Bổn tọa Macchu · ${name} · ${heading}</title><desc id="descr">${steps}. Hoạt động trong 12 tháng tính đến ${lastDate}.</desc>
  <style>@media(prefers-reduced-motion:reduce){.dragon{display:none}}</style>
  <defs>
    <linearGradient id="mistFade" x2="0" y2="1"><stop stop-color="white"/><stop offset=".65" stop-color="#bababa"/><stop offset="1" stop-color="black"/></linearGradient>
    <mask id="mist" maskUnits="userSpaceOnUse" x="0" y="0" width="1100" height="150"><rect width="1100" height="142" fill="url(#mistFade)"/></mask>
    <linearGradient id="paper" x2=".85" y2="1"><stop stop-color="#f6f0df"/><stop offset=".52" stop-color="#ede8da"/><stop offset="1" stop-color="#f3ecda"/></linearGradient>
    <linearGradient id="qi"><stop stop-color="#224642"/><stop offset=".88" stop-color="#509584"/><stop offset="1" stop-color="#ba9860"/></linearGradient>
    <clipPath id="space"><rect x="25" y="156" width="1050" height="149" rx="7"/></clipPath>
  </defs>
  <rect width="1100" height="352" fill="url(#paper)"/>
  ${landscape()}
  <g fill="#252e2c" font-family='${font}'>
    <text x="44" y="75" font-weight="bold" font-size="46">Bổn tọa Macchu</text>
    <text x="1053" y="73" font-size="42" text-anchor="end" fill="#204d47">${name}</text>
  </g>
  <g fill="#47514b" font-family='${sans}'>
    <text x="47" y="112" font-size="19" letter-spacing="4.2" font-weight="bold">VẠN CỔ MA TÔN</text>
    <text x="1053" y="111" font-size="23" text-anchor="end">${heading} · ${steps}</text>
    <rect x="46" y="134" width="1006" height="6" rx="3" fill="#d6ceba"/>
    <rect x="46" y="134" width="${(1006*progress).toFixed(2)}" height="6" rx="3" fill="url(#qi)"/>
    ${cells}<g clip-path="url(#space)">${blackDragon()}</g>
    <text x="46" y="330" font-size="19">12 tháng tính đến ${lastDate.split("-").reverse().join("/")}</text>
    <text x="847" y="330" font-size="18">Ít</text>
    ${Object.values(tones).map((c,i)=>'<rect x="'+(877+20*i)+'" y="316" width="15" height="15" rx="2" fill="'+c+'"/>').join("")}
    <text x="1053" y="330" text-anchor="end" font-size="18">Nhiều</text>
  </g></svg>\n`;
}
const data=process.argv[2]?JSON.parse(await readFile(process.argv[2],"utf8")):await calendar();
const card=render(data);
await writeFile(new URL("../assets/tu-vi.svg", import.meta.url),card);
