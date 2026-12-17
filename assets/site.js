(function () {
  "use strict";
  const stores = {"AU":"www.amazon.com.au","US":"www.amazon.com","CA":"www.amazon.ca","GB":"www.amazon.co.uk","IE":"www.amazon.ie","DE":"www.amazon.de","FR":"www.amazon.fr","ES":"www.amazon.es","IT":"www.amazon.it","NL":"www.amazon.nl","BE":"www.amazon.com.be","PL":"www.amazon.pl","SE":"www.amazon.se","JP":"www.amazon.co.jp"};
  const zoneStores = {
    "Pacific/Auckland":"AU","Pacific/Chatham":"AU","NZ":"AU","NZ-CHAT":"AU","Asia/Tokyo":"JP","Japan":"JP",
    "Europe/London":"GB","Europe/Belfast":"GB","Europe/Dublin":"IE","Europe/Paris":"FR","Europe/Berlin":"DE","Europe/Vienna":"DE","Europe/Zurich":"DE","Europe/Madrid":"ES","Atlantic/Canary":"ES","Europe/Lisbon":"ES","Europe/Rome":"IT","Europe/Amsterdam":"NL","Europe/Brussels":"BE","Europe/Warsaw":"PL","Europe/Stockholm":"SE","Europe/Oslo":"SE","Europe/Copenhagen":"DE","Europe/Helsinki":"SE","Europe/Luxembourg":"BE","Europe/Prague":"DE","Europe/Bratislava":"DE",
    "America/Toronto":"CA","America/Vancouver":"CA","America/Edmonton":"CA","America/Winnipeg":"CA","America/Halifax":"CA","America/St_Johns":"CA","America/Regina":"CA","America/Moncton":"CA","America/Whitehorse":"CA","America/Dawson":"CA","America/Yellowknife":"CA","America/Iqaluit":"CA","America/Swift_Current":"CA","America/Glace_Bay":"CA","America/Blanc-Sablon":"CA","America/Goose_Bay":"CA","America/Thunder_Bay":"CA","America/Montreal":"CA","America/Nipigon":"CA","America/Pangnirtung":"CA","America/Atikokan":"CA","America/Creston":"CA","America/Dawson_Creek":"CA","America/Fort_Nelson":"CA","America/Cambridge_Bay":"CA","America/Inuvik":"CA","America/Rankin_Inlet":"CA","America/Resolute":"CA",
    "America/New_York":"US","America/Chicago":"US","America/Denver":"US","America/Los_Angeles":"US","America/Phoenix":"US","America/Anchorage":"US","America/Adak":"US","America/Juneau":"US","America/Nome":"US","America/Sitka":"US","America/Metlakatla":"US","America/Yakutat":"US","America/Detroit":"US","America/Boise":"US","Pacific/Honolulu":"US","America/Indianapolis":"US","America/Louisville":"US"
  };
  const regionStores = {NZ:"AU",AU:"AU",US:"US",CA:"CA",GB:"GB",UK:"GB",IE:"IE",DE:"DE",AT:"DE",CH:"DE",FR:"FR",ES:"ES",PT:"ES",IT:"IT",NL:"NL",BE:"BE",LU:"BE",PL:"PL",SE:"SE",NO:"SE",FI:"SE",DK:"DE",CZ:"DE",SK:"DE",JP:"JP"};
  const key = "fw-author-amazon-store";
  function suggestedStore() {
    let zone;
    try { zone = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (_) { zone = ""; }
    if (zone.startsWith("Australia/")) return "AU";
    if (zone.startsWith("Canada/")) return "CA";
    if (zone.startsWith("US/") || /^America\/(Indiana|Kentucky|North_Dakota)\//.test(zone)) return "US";
    if (Object.prototype.hasOwnProperty.call(zoneStores,zone)) return zoneStores[zone];
    const languages = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language];
    for (const lang of languages) {
      if (!lang) continue;
      let region;
      try { region = new Intl.Locale(lang).region; } catch (_) { region = /-([A-Z]{2})(?:-|$)/.exec(lang)?.[1]; }
      if (Object.prototype.hasOwnProperty.call(regionStores,region)) return regionStores[region];
    }
    return "AU";
  }
  function validStore(code) { return Object.prototype.hasOwnProperty.call(stores,code); }
  function applyStore(code) {
    if (!validStore(code)) code = "AU";
    document.querySelectorAll(".amazon-buy[data-asin]").forEach(link => {
      link.href = "https://" + stores[code] + "/dp/" + link.dataset.asin;
    });
    document.querySelectorAll(".store-choice select").forEach(select => { select.value = code; });
  }
  let preferred;
  try { preferred = localStorage.getItem(key); } catch (_) {}
  applyStore(validStore(preferred) ? preferred : suggestedStore());
  document.querySelectorAll(".store-choice").forEach(label => { label.hidden = false; });
  document.querySelectorAll(".store-choice select").forEach(select => {
    select.addEventListener("change", () => {
      if (!validStore(select.value)) return;
      applyStore(select.value);
      try { localStorage.setItem(key,select.value); } catch (_) {}
    });
  });
})();
(function(){"use strict";
const form=document.querySelector("#reader-request");
if(form){form.hidden=false;document.getElementById("reader-fallback").hidden=true;
const interest=new URLSearchParams(location.search).get("interest");if(["fiction","humour","other"].includes(interest)){const box=form.querySelector('[name="interest"][value="'+interest+'"]');if(box)box.checked=true;}
form.addEventListener("submit",function(event){event.preventDefault();if(!form.reportValidity())return;
const selected=Array.from(form.querySelectorAll('[name="interest"]:checked')).map(x=>x.dataset.label),status=document.getElementById("reader-status");
if(!selected.length){status.textContent="Please select at least one type of book.";form.querySelector('[name="interest"]').focus();return;}
const email=form.querySelector('[name="email"]').value.trim();
const body="Hello Jesse,\n\nI'd like to receive book and release updates at "+email+".\n\nI'm interested in: "+selected.join(", ")+".\n\nI understand I can unsubscribe by email.\n\nThank you.";
status.textContent="Your email draft is ready. Send it from your email app to complete your request. No details have been submitted by this website.";
window.location.href="mailto:jesse@fordwalls.co.nz?subject="+encodeURIComponent("Reader updates request")+"&body="+encodeURIComponent(body);
});}
document.querySelectorAll("[data-share-image]").forEach(button=>{button.hidden=false;button.addEventListener("click",async()=>{const original=button.textContent,status=button.closest(".press-card").querySelector(".status");button.disabled=true;button.textContent="Preparing…";try{
const img=new Image();img.src=button.dataset.shareImage;await img.decode();const canvas=document.createElement("canvas");canvas.width=1200;canvas.height=630;const ctx=canvas.getContext("2d");const g=ctx.createLinearGradient(0,0,1200,630);g.addColorStop(0,"#21446a");g.addColorStop(1,"#101923");ctx.fillStyle=g;ctx.fillRect(0,0,1200,630);ctx.strokeStyle="#d3b67d";ctx.lineWidth=3;ctx.strokeRect(28,28,1144,574);const scale=Math.min(350/img.naturalWidth,478/img.naturalHeight),w=img.naturalWidth*scale,h=img.naturalHeight*scale;ctx.drawImage(img,65+(350-w)/2,(630-h)/2,w,h);ctx.fillStyle="#d3b67d";ctx.font="600 25px system-ui";ctx.fillText("JESSE WALLS · AUTHOR",475,112);ctx.fillStyle="#f3f5f8";ctx.font="58px Georgia";let lines=[],line="";button.dataset.shareTitle.split(/\s+/).forEach(word=>{let next=line?line+" "+word:word;if(ctx.measureText(next).width>640&&line){lines.push(line);line=word}else line=next});if(line)lines.push(line);lines.forEach((text,i)=>ctx.fillText(text,475,200+i*66));ctx.fillStyle="#d3b67d";ctx.font="26px system-ui";ctx.fillText(button.dataset.shareRelease,475,218+lines.length*66);ctx.fillStyle="#a9b8c9";ctx.font="23px system-ui";ctx.fillText("jesse.fordwalls.co.nz",475,540);const blob=await new Promise(resolve=>canvas.toBlob(resolve,"image/png"));if(!blob)throw Error();const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=button.dataset.shareSlug+"-social.png";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),10000);status.textContent="Graphic prepared for download.";}catch(_){status.textContent="Could not prepare the graphic. Download the original cover instead."}finally{button.disabled=false;button.textContent=original;}});});
})();