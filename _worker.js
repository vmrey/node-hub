var Xt="X0qP-4iIdcUrmtGnLWw531shzKavoT8bufRMZlDHSFye2Q76CgxjBpA_Vk9YNOJE",Qt=(e="")=>{let t=String(e).trim();if(!t)return{cipherMap:Xt,xorKey:88};let o=Xt.split(""),n=2166136261;for(let i=0;i<t.length;i++)n^=t.charCodeAt(i),n=Math.imul(n,16777619)>>>0;let a=n&255,s=()=>{n=n+1831565813>>>0;let i=Math.imul(n^n>>>15,1|n);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296};for(let i=o.length-1;i>0;i--){let c=Math.floor(s()*(i+1)),d=o[i];o[i]=o[c],o[c]=d}return{cipherMap:o.join(""),xorKey:a}},Ze=e=>{let t=[];for(let o=0;o<e.length;o++){let n=e.charCodeAt(o);if(n>=55296&&n<=56319){let a=e.charCodeAt(++o);n=(n-55296)*1024+(a-56320)+65536}n<128?t.push(n):n<2048?t.push(192|n>>6,128|n&63):n<65536?t.push(224|n>>12,128|n>>6&63,128|n&63):t.push(240|n>>18,128|n>>12&63,128|n>>6&63,128|n&63)}return t},Ye=e=>{let t=[],o=0;for(;o<e.length;){let n=e[o],a,s;if(n<128)a=n,s=0;else if((n&224)===192)a=n&31,s=1;else if((n&240)===224)a=n&15,s=2;else if((n&248)===240)a=n&7,s=3;else{t.push(""),o++;continue}if(o+s>=e.length){t.push("");break}for(let i=0;i<s;i++)a=a<<6|e[++o]&63;o++,a>65535?(a-=65536,t.push(String.fromCharCode(55296|a>>10,56320|a&1023))):t.push(String.fromCharCode(a))}return t.join("")},Xe=(e,t)=>{let o="";for(let n=0;n<e.length;n+=3){let a=e[n],s=n+1<e.length?e[n+1]:0,i=n+2<e.length?e[n+2]:0;o+=t[a>>2],o+=t[(a&3)<<4|s>>4],o+=n+1<e.length?t[(s&15)<<2|i>>6]:"=",o+=n+2<e.length?t[i&63]:"="}return o},Qe=(e,t)=>{if(!e)return null;let o=String(e).trim();for(;o.endsWith("=");)o=o.slice(0,-1);if(!o)return null;let n=[],a=0,s=0;for(let i=0;i<o.length;i++){let c=t.indexOf(o[i]);if(c<0)return null;a=(a<<6|c)&4294967295,s+=6,s>=8&&(s-=8,n.push(a>>s&255))}return n},F=(e,t="")=>{if(!e)return"";let{cipherMap:o,xorKey:n}=Qt(t),a=Ze(e);for(let s=0;s<a.length;s++)a[s]=(a[s]^n+s&255)&255;return Xe(a,o)},j=(e,t="")=>{if(!e)return"";let{cipherMap:o,xorKey:n}=Qt(t),a=Qe(e,o);if(!a)return"";let s=[];for(let i=0;i<a.length;i++)s.push((a[i]^n+i&255)&255);return Ye(s)};function yt(e){let t=new TextEncoder().encode(e),o="";for(let n=0;n<t.byteLength;n++)o+=String.fromCharCode(t[n]);return btoa(o)}function nt(e){if(!e||typeof e!="string")return"";try{let t=e.trim().replace(/\s+/g,"");for(t=t.replace(/-/g,"+").replace(/_/g,"/");t.length%4;)t+="=";let o=atob(t),n=new Uint8Array(o.length);for(let a=0;a<o.length;a++)n[a]=o.charCodeAt(a);return new TextDecoder().decode(n)}catch{return""}}function At(e){if(!e||typeof e!="string")return"";try{return decodeURIComponent(e)}catch{return e}}function oe(e){if(!e||typeof e!="string")return!1;let t=e.trim().split(".");return t.length!==4?!1:t.every(o=>/^\d{1,3}$/.test(o)&&Number(o)>=0&&Number(o)<=255&&String(Number(o))===o)}function ne(e){if(!e||typeof e!="string")return!1;let t=e.trim().replace(/^\[|\]$/g,"");if(!t.includes(":")||!/^[0-9a-fA-F:]+$/.test(t)||t.includes(":::"))return!1;let o=t.match(/::/g);if(o&&o.length>1)return!1;let n=t.split("::"),a=n[0]?n[0].split(":"):[],s=n[1]?n[1].split(":"):[],i=a.length+s.length;if(o){if(i>7)return!1}else if(i!==8)return!1;return[...a,...s].every(c=>/^[0-9a-fA-F]{1,4}$/.test(c))}function to(e){if(!e||typeof e!="string")return!1;let t=e.trim();if(t.length>253||!t.includes("."))return!1;let o=t.split(".");return!(o.some(n=>!n||n.length>63||!/^[a-zA-Z0-9]([a-zA-Z0-9-]*[a-zA-Z0-9])?$/.test(n))||/^\d+$/.test(o[o.length-1]))}function xt(e){if(!e||typeof e!="string")return!1;let t=e.trim().replace(/^\[|\]$/g,"");return oe(t)||ne(t)||to(t)}function wt(e){if(!e||typeof e!="string")return!1;let t=e.trim().replace(/^\[|\]$/g,"");return oe(t)||ne(t)}function Mt(e){if(!e||typeof e!="string")return"";let t=e.trim();return t.startsWith("[")&&t.endsWith("]")?t:(t.match(/:/g)||[]).length>=2?`[${t}]`:t}function te(e){let t=(e||"").trim();return t.includes("/")&&(t=t.split("/")[0].trim()),t.endsWith("::")?`${t}1`:t.endsWith("::0")?t.slice(0,-3)+"::1":t.endsWith(":0")?t.slice(0,-2)+":1":t}function vt(e,t=""){let o=String(e||"").trim().replace(/^["']|["']$/g,"").trim();if(!o)return null;let n=t?String(t).trim():"";if(o.startsWith("[")){let c=o.match(/^\[([^\]]+)\](?::(\d+))?$/);if(c){let d=c[1].trim();if(c[2]&&(n=c[2]),d.includes("/")){let u=parseInt(d.split("/")[1],10);if(isNaN(u)||u<0||u>128)return null;d=te(d)}return{host:`[${d}]`,port:n}}return null}let a=o.match(/^((?:[0-9]{1,3}\.){3}[0-9]{1,3})\/(\d{1,2})(?::(\d+))?$/);if(a){let c=parseInt(a[2],10);if(isNaN(c)||c<0||c>32)return null;let d=a[1];return a[3]&&(n=a[3]),d=d.replace(/\.0$/,".1"),{host:d,port:n}}if(o.includes(":")&&o.includes("/")){let c=o.match(/^([a-fA-F0-9:]+)\/(\d{1,3})(?::(\d+))?$/);if(c){let d=parseInt(c[2],10);if(isNaN(d)||d<0||d>128)return null;let u=c[1];return c[3]&&(n=c[3]),u=te(u),{host:`[${u}]`,port:n}}return null}let s=o.match(/^((?:[0-9]{1,3}\.){3}[0-9]{1,3})(?::(\d+))?$/);if(s)return s[2]&&(n=s[2]),{host:s[1],port:n};if((o.match(/:/g)||[]).length>=2)return{host:`[${o}]`,port:n};let i=o.match(/^([a-zA-Z0-9.-]+)(?::(\d+))?$/);return i?(i[2]&&(n=i[2]),{host:i[1],port:n}):{host:o.split(":")[0].trim(),port:n}}function Lt(e){if(!e)return!1;let t=e.trim().toLowerCase();return t==="127.0.0.1"||t==="::1"||t==="localhost"||t.startsWith("127.")}function ct(e,t){if(!e||!Array.isArray(t)||t.length===0)return!1;let o=e.trim();for(let n of t){let a=String(n).trim();if(a)try{if(eo(o,a))return!0}catch{if(o.toLowerCase()===a.toLowerCase())return!0}}return!1}function ee(e){let t=e.split(".").map(o=>parseInt(o,10));return t.length!==4||t.some(o=>isNaN(o)||o<0||o>255)?null:(t[0]<<24>>>0)+(t[1]<<16)+(t[2]<<8)+t[3]}function eo(e,t){if(!t.includes("/"))return e.toLowerCase()===t.toLowerCase();let[o,n]=t.split("/"),a=parseInt(n,10);if(isNaN(a))return!1;let s=ee(e),i=ee(o);if(s!==null&&i!==null){if(a<=0)return!0;if(a>32)return!1;let c=a===32?4294967295:~((1<<32-a)-1)>>>0;return(s&c)===(i&c)}if(e.includes(":")&&o.includes(":")){let c=e.toLowerCase(),d=o.toLowerCase();if(a<=64&&c.startsWith(d.replace(/::?$/,"")))return!0}return!1}var ae=[{id:"cf_v4",name:"CF \u5B98\u65B9 IPv4",url:"https://www.cloudflare.com/ips-v4/",enabled:!0},{id:"cf_v6",name:"CF \u5B98\u65B9 IPv6",url:"https://www.cloudflare.com/ips-v6/",enabled:!0},{id:"cf_api",name:"CF \u5B98\u65B9\u63A5\u53E3",url:"https://api.cloudflare.com/client/v4/ips",enabled:!0},{id:"cmcc",name:"\u4E2D\u56FD\u79FB\u52A8 (CMCC)",url:"https://cf.090227.xyz/cmcc?ips=10",enabled:!0},{id:"cu",name:"\u4E2D\u56FD\u8054\u901A (CU)",url:"https://cf.090227.xyz/cu?ips=10",enabled:!0},{id:"ct",name:"\u4E2D\u56FD\u7535\u4FE1 (CT)",url:"https://cf.090227.xyz/ct?ips=10",enabled:!0}],at=null;async function C(e){if(at)return at;if(e.CIPHER_KEY&&e.CIPHER_KEY.trim())return at=e.CIPHER_KEY.trim(),at;let t=S(e);if(t)try{let s=await t.get("sys_cipher_key");if(s&&s.trim()&&s.trim().length>=16)return at=s.trim(),at}catch(s){console.error("Failed to read sys_cipher_key from KV",s)}let o=new Uint8Array(1);crypto.getRandomValues(o);let n=64+o[0]%65,a=lt(n);if(t)try{await t.put("sys_cipher_key",a)}catch(s){console.error("Failed to save auto-generated sys_cipher_key to KV",s)}return at=a,at}async function se(e){let t=new TextEncoder().encode(e),o=await crypto.subtle.digest("SHA-256",t);return Array.from(new Uint8Array(o)).map(a=>a.toString(16).padStart(2,"0")).join("")}function ie(e,t){let o=e.headers.get("Cookie");if(!o)return null;let n=o.split(";").map(a=>a.trim());for(let a of n)if(a.startsWith(t+"="))return decodeURIComponent(a.substring(t.length+1));return null}function S(e){return e.KV||null}async function re(e){let t=S(e);if(t)try{let o=await t.get("custom_base_vless");if(o&&o.trim()){let n=await C(e),a=j(o.trim(),n);if(a&&a.trim())return a.trim();if(o.trim().startsWith("vless://"))return o.trim()}}catch(o){console.error("Failed to read custom_base_vless from KV",o)}return e.BASE_VLESS||""}async function ce(e){let t=S(e);if(t)try{let o=await t.get("custom_sources");if(o&&o.trim()){let n=await C(e),a=j(o.trim(),n),s=null;if(a)try{s=JSON.parse(a)}catch{}if(!s&&(o.startsWith("[")||o.startsWith("{")))try{s=JSON.parse(o)}catch{}if(s&&Array.isArray(s)&&s.length>0)return!s.some(c=>c&&c.url&&(c.url.includes("ips-v4")||c.url.includes("ips-v6")||c.url.includes("client/v4/ips")))&&s.length===3&&s.every(c=>["cmcc","cu","ct"].includes(c.id))?ae:s}}catch(o){console.error("Failed to read from KV",o)}return ae}async function $t(e,t){let o=S(e);if(o){let n=await C(e),a=JSON.stringify(t),s=F(a,n);await o.put("custom_sources",s)}}async function le(e){let t=S(e);if(t)try{let o=await t.get("custom_plain_groups");if(o&&o.trim()){let n=await C(e),a=j(o.trim(),n);if(a)try{let s=JSON.parse(a);if(Array.isArray(s))return s}catch{}}}catch(o){console.error("Failed to read custom_plain_groups from KV",o)}return[]}async function gt(e,t){let o=S(e);if(o){let n=await C(e),a=JSON.stringify(t),s=F(a,n);await o.put("custom_plain_groups",s)}}async function de(e){let t=S(e);if(t)try{let o=await t.get("custom_cf_groups");if(o&&o.trim()){let n=await C(e),a=j(o.trim(),n);if(a)try{let s=JSON.parse(a);if(Array.isArray(s))return s}catch{}}}catch(o){console.error("Failed to read custom_cf_groups from KV",o)}return[]}async function mt(e,t){let o=S(e);if(o){let n=await C(e),a=JSON.stringify(t),s=F(a,n);await o.put("custom_cf_groups",s)}}function lt(e=12,t=null){let o="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789",n;if(t===null)n=e;else{let i=Math.min(e,t),c=Math.max(e,t),d=new Uint8Array(1);crypto.getRandomValues(d),n=i+d[0]%(c-i+1)}let a=new Uint8Array(n);crypto.getRandomValues(a);let s="";for(let i=0;i<n;i++)s+=o[a[i]%o.length];return s}async function pe(e){let t=S(e);if(t)try{let n=await t.get("custom_token");if(n!=null){let a=await C(e),s=j(n.trim(),a);if(typeof s=="string")return s.trim()}}catch(n){console.error("Failed to read custom_token from KV",n)}if(e.TOKEN&&e.TOKEN.trim())return e.TOKEN.trim();let o=lt(12,33);if(t)try{await Vt(e,o)}catch{}return o}async function Vt(e,t){let o=S(e);if(o){let n=await C(e),a=t==null?"":String(t).trim(),s=F(a,n);await o.put("custom_token",s)}}async function ue(e){let t=S(e);if(t)try{let o=await t.get("custom_allowed_countries");if(o&&o.trim()){let n=await C(e),a=j(o.trim(),n);if(a){let s=JSON.parse(a);if(Array.isArray(s))return s.map(i=>String(i).trim().toUpperCase()).filter(Boolean)}}}catch(o){console.error("Failed to read custom_allowed_countries from KV",o)}return e.ALLOWED_COUNTRIES&&e.ALLOWED_COUNTRIES.trim()?e.ALLOWED_COUNTRIES.split(",").map(o=>o.trim().toUpperCase()).filter(Boolean):[]}async function fe(e,t){let o=S(e);if(o){let n=await C(e),a=Array.isArray(t)?t.map(i=>String(i).trim().toUpperCase()).filter(Boolean):typeof t=="string"?t.split(",").map(i=>i.trim().toUpperCase()).filter(Boolean):[],s=F(JSON.stringify(a),n);await o.put("custom_allowed_countries",s)}}async function ge(e){let t=S(e);if(t)try{let o=await t.get("custom_proxy_client_only");if(o&&o.trim()){let n=await C(e),a=j(o.trim(),n);if(a!=null)return a==="true"||a===!0}}catch(o){console.error("Failed to read custom_proxy_client_only from KV",o)}return e.PROXY_CLIENT_ONLY!==void 0&&e.PROXY_CLIENT_ONLY!==null&&e.PROXY_CLIENT_ONLY!==""?String(e.PROXY_CLIENT_ONLY).toLowerCase()==="true":!0}async function me(e,t){let o=S(e);if(o){let n=await C(e),s=F(t===!0||t==="true"?"true":"false",n);await o.put("custom_proxy_client_only",s)}}async function kt(e){let t=S(e);if(t)try{let o=await t.get("blocked_ips");if(o&&o.trim()){let n=await C(e),a=j(o.trim(),n);if(a){let s=JSON.parse(a);if(Array.isArray(s))return s}}}catch(o){console.error("Failed to read blocked_ips from KV",o)}return[]}async function dt(e,t){let o=S(e);if(o){let n=await C(e),a=JSON.stringify(t),s=F(a,n);await o.put("blocked_ips",s)}}async function he(e){let t=S(e);if(t)try{let o=await t.get("whitelist_ips");if(o&&o.trim()){let n=await C(e),a=j(o.trim(),n);if(a){let s=JSON.parse(a);if(Array.isArray(s))return s}}}catch(o){console.error("Failed to read whitelist_ips from KV",o)}return[]}async function be(e,t){let o=S(e);if(o){let n=await C(e),a=JSON.stringify(t),s=F(a,n);await o.put("whitelist_ips",s)}}async function zt(e){let t=S(e);if(t)try{let o=await t.get("access_logs");if(o&&o.trim()){let n=await C(e),a=j(o.trim(),n);if(a){let s=JSON.parse(a);if(Array.isArray(s))return s}}}catch(o){console.error("Failed to read access_logs from KV",o)}return[]}async function H(e,t){let o=S(e);if(o)try{let n=await zt(e),a=[t,...n].slice(0,100),s=await C(e),i=F(JSON.stringify(a),s);await o.put("access_logs",i)}catch(n){console.error("Failed to record access log in KV",n)}}async function ye(e,t){let o=S(e);if(o)try{let n=await C(e),a=F(JSON.stringify(t.slice(0,100)),n);await o.put("access_logs",a)}catch(n){console.error("Failed to save access logs to KV",n)}}async function xe(e){let t=S(e);if(t)try{await t.delete("access_logs")}catch{}}async function Dt(e,t){let o=S(e);if(!o||!t)return{count:0,lockUntil:0,lockSeconds:0};try{let n="login_fail_"+t.trim(),a=await o.get(n);if(a){let s=await C(e),i=j(a.trim(),s)||a.trim(),c=null;try{c=JSON.parse(i)}catch{let d=parseInt(i,10);isNaN(d)||(c={count:d,lockUntil:0})}if(c&&typeof c.count=="number"){let d=Date.now(),u=Number(c.lockUntil||0),h=u>d?Math.ceil((u-d)/1e3):0;return{count:c.count,lockUntil:u,lockSeconds:h}}}}catch(n){console.error("Failed to read login_fail count from KV",n)}return{count:0,lockUntil:0,lockSeconds:0}}async function we(e,t){let o=S(e);if(!o||!t)return{count:1,lockUntil:0,lockSeconds:0};try{let a=(await Dt(e,t)).count+1,s=0,i=0;a>=3&&(s=60*Math.pow(2,a-3),i=Date.now()+s*1e3);let c={count:a,lockUntil:i},d="login_fail_"+t.trim(),u=await C(e),h=F(JSON.stringify(c),u),p=Math.max(86400,s+3600);return await o.put(d,h,{expirationTtl:p}),{count:a,lockUntil:i,lockSeconds:s}}catch(n){console.error("Failed to update login_fail in KV",n)}return{count:1,lockUntil:0,lockSeconds:0}}async function Ut(e,t){let o=S(e);if(!(!o||!t))try{let n="login_fail_"+t.trim();await o.delete(n)}catch{}}var oo=10*60*1e3;async function ve(e,t){let o=await C(e),n=Date.now()+oo;return F(`${t}:${n}`,o)}async function ke(e,t,o,n){if(!S(e)||!n||!t||!t.trim())return!1;try{let a=await C(e),s=j(t.trim(),a);if(!s||!s.includes(":"))return s===o;let[i,c]=s.split(":"),d=parseInt(c,10);return Date.now()>d?!1:i===o}catch{return!1}}async function Ie(e,t){let o=S(e);if(!o||!t)return 1;try{let n="sub_fail_"+t.trim(),a=await o.get(n),s=0;if(a){let d=await C(e),u=j(a.trim(),d);s=parseInt(u,10)||0}s+=1;let i=await C(e),c=F(String(s),i);return await o.put(n,c,{expirationTtl:3600}),s}catch{return 1}}async function Ft(e,t){let o=S(e);if(!(!o||!t))try{await o.delete("sub_fail_"+t.trim())}catch{}}async function jt(e){let t=(e.TG_BOT_TOKEN||"").trim(),o=(e.TG_CHAT_ID||"").trim(),n=(e.TG_API_HOST||"").trim().replace(/\/+$/,"")||"https://api.telegram.org",a=e.TG_NOTIFY_ENABLED!==void 0&&e.TG_NOTIFY_ENABLED!==null&&e.TG_NOTIFY_ENABLED!==""?String(e.TG_NOTIFY_ENABLED).toLowerCase()==="true":!1,s=S(e);if(s)try{let i=await s.get("custom_tg_config");if(i&&i.trim()){let c=await C(e),d=j(i.trim(),c);if(d){let u=JSON.parse(d);u&&typeof u=="object"&&(u.token!==void 0&&(t=String(u.token).trim()),u.chatId!==void 0&&(o=String(u.chatId).trim()),u.apiHost!==void 0&&String(u.apiHost).trim()&&(n=String(u.apiHost).trim().replace(/\/+$/,"")),u.enabled!==void 0&&(a=u.enabled===!0||u.enabled==="true"))}}}catch(i){console.error("Failed to read custom_tg_config from KV",i)}return{token:t,chatId:o,apiHost:n,enabled:a}}function Te(e){if(!e)return"";let t=String(e).trim();return t.toLowerCase().startsWith("bot")&&(t=t.slice(3).trim()),t}function Ce(e){if(!e)return"";let t=String(e).trim(),o=t.match(/t\.me\/c\/(\d+)/i);if(o)return`-100${o[1]}`;let n=t.match(/t\.me\/([a-zA-Z0-9_]+)/i);return n&&!["c","joinchat","addstickers"].includes(n[1].toLowerCase())?`@${n[1]}`:t}async function Se(e,t){let o=S(e);if(o){let n=await C(e),a={token:Te(t.token),chatId:Ce(t.chatId),apiHost:(t.apiHost||"").trim().replace(/\/+$/,"")||"https://api.telegram.org",enabled:t.enabled===!0||t.enabled==="true"},s=F(JSON.stringify(a),n);await o.put("custom_tg_config",s)}}async function Ht(e,t,o=null){try{let n=o||await jt(e);if(!n.enabled&&!o?.force)return{success:!1,error:"Telegram \u901A\u77E5\u63A8\u9001\u672A\u5F00\u542F"};let a=Te(n.token),s=Ce(n.chatId);if(!a||!s)return{success:!1,error:"Bot Token \u6216 Chat ID \u4E3A\u7A7A"};let c=`${(n.apiHost||"https://api.telegram.org").replace(/\/+$/,"")}/bot${a}/sendMessage`,d=await fetch(c,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({chat_id:s,text:t,parse_mode:"HTML",disable_web_page_preview:!0})}),u=await d.text().catch(()=>""),h=null;try{h=JSON.parse(u)}catch{}if(!d.ok||h&&!h.ok){let p=h?.description||u||`HTTP ${d.status}`;return{success:!1,error:`TG API \u54CD\u5E94\u9519\u8BEF [HTTP ${d.status}]: ${p}`}}return{success:!0,chat:h?.result?.chat||null,messageId:h?.result?.message_id||null}}catch(n){return{success:!1,error:`\u7F51\u7EDC\u8BF7\u6C42\u5931\u8D25: ${n.message}`}}}var Pe="23456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz";function no(e=4){let t="",o=new Uint8Array(e);crypto.getRandomValues(o);for(let n=0;n<e;n++)t+=Pe[o[n]%Pe.length];return t}function ao(e){let n=e.split(""),a="",s=["#94a3b8","#cbd5e1","#64748b","#0284c7","#8b5cf6"];for(let p=0;p<3;p++){let m=Math.floor(Math.random()*20),b=Math.floor(Math.random()*42),g=120-Math.floor(Math.random()*20),P=Math.floor(Math.random()*42),v=120/2+(Math.random()*40-20),N=Math.floor(Math.random()*42),k=s[p%s.length];a+=`<path d="M ${m} ${b} Q ${v} ${N} ${g} ${P}" stroke="${k}" stroke-width="1.5" fill="none" opacity="0.65"/>`}let i="";for(let p=0;p<20;p++){let m=Math.floor(Math.random()*120),b=Math.floor(Math.random()*42),g=(Math.random()*1.5+.5).toFixed(1);i+=`<circle cx="${m}" cy="${b}" r="${g}" fill="#94a3b8" opacity="0.5"/>`}let c=["#0f172a","#0369a1","#4338ca","#6d28d9","#b91c1c","#047857"],d="",u=120/(n.length+1);n.forEach((p,m)=>{let b=Math.floor((m+.8)*u),g=28+Math.floor(Math.random()*6-3),P=Math.floor(Math.random()*36-18),v=c[(m+Math.floor(Math.random()*c.length))%c.length],N=22+Math.floor(Math.random()*4);d+=`<text x="${b}" y="${g}" font-family="monospace, Arial" font-size="${N}" font-weight="bold" fill="${v}" transform="rotate(${P}, ${b}, ${g})">${p}</text>`});let h=`<svg xmlns="http://www.w3.org/2000/svg" width="120" height="42" viewBox="0 0 120 42" style="border-radius: 6px; background: #f8fafc; border: 1px solid #cbd5e1; cursor: pointer; user-select: none;">
    ${a}
    ${i}
    ${d}
  </svg>`;return"data:image/svg+xml;utf8,"+encodeURIComponent(h)}async function Ee(e,t,o){let n=no(4),a=ao(n),s=await t(e),i=Date.now()+5*60*1e3,c=o(`${n.toUpperCase()}:${i}`,s);return{svgDataUri:a,captchaToken:c}}async function Be(e,t,o,n,a){if(!e||!t)return!1;try{let s=await n(o),i=a(t.trim(),s);if(!i||!i.includes(":"))return!1;let[c,d]=i.split(":"),u=parseInt(d,10);return Date.now()>u?!1:e.trim().toUpperCase()===c.trim().toUpperCase()}catch{return!1}}function Ae(e){if(!e||typeof e!="string")return null;try{let t=e.trim();if(!t)return null;if(!t.startsWith("vless://")){let v=nt(t);return v&&v.includes("vless://")?It(v):null}let o=t.slice(8).trim();if(!o.includes("@")&&!o.includes("?")&&!o.includes("#")){let v=nt(o);v&&v.includes("@")&&(v.includes(":")||v.includes("?"))&&(o=v.trim())}let n="",a=o.indexOf("#");a!==-1&&(n=At(o.slice(a+1)),o=o.slice(0,a));let s="",i=o.indexOf("?");i!==-1&&(s=o.slice(i+1),o=o.slice(0,i));let c=o,d=!1;if(!c.includes("@")){let v=nt(c);v&&v.includes("@")&&(c=v,d=!0)}let u=c.lastIndexOf("@");if(u===-1)return null;let h=c.slice(0,u),p=c.slice(u+1),m="",b="443";if(p.startsWith("[")){let v=p.indexOf("]");if(v!==-1){m=p.slice(0,v+1);let N=p.slice(v+1);N.startsWith(":")&&(b=N.slice(1))}else m=p}else{let v=p.lastIndexOf(":");v!==-1?(m=p.slice(0,v),b=p.slice(v+1)):m=p}if(m=m.trim(),!m||m.includes("?")||m.includes("/")||m.includes("#")||m.includes(" "))return null;let g=h.trim();if(h.includes(":")){let v=h.split(":"),N=k=>/^[0-9a-f]{8}-?[0-9a-f]{4}-?[0-9a-f]{4}-?[0-9a-f]{4}-?[0-9a-f]{12}$/i.test(k);N(v[0])?g=v[0]:N(v[1])?g=v[1]:v[0].length>=32?g=v[0]:g=v[1]||v[0]}if(!g||g.length<6||g.includes("?")||g.includes("/")||g.includes("#"))return null;let P=new URLSearchParams(s);return n||(n=P.get("remarks")||P.get("remark")||P.get("name")||""),{isBase64Encoded:d,userInfo:h,uuid:g,host:m,port:b,queryStr:s,searchParams:P,remark:n}}catch(t){return console.error("Error in parseSingleVless:",t),null}}var so={fieldAliases:{security:["security","tls"],sni:["sni","peer","obfsParam","host"],host:["host","obfsParam","peer","sni"],fp:["fp","fingerprint"],type:["type","net","obfs","network"],path:["path"],pbk:["pbk","publicKey"],sid:["sid","shortId"],spx:["spx","spiderX"],serviceName:["serviceName","service_name"],mode:["mode"],flow:["flow"],alpn:["alpn"],allowInsecure:["allowInsecure","insecure"],headerType:["headerType","header_type"],seed:["seed","kcpSeed"],quicSecurity:["quicSecurity","quic_security"],key:["key","quicKey"]},valueTransformers:{type:{xhttp:"xhttp",splithttp:"xhttp",websocket:"ws",ws:"ws",httpupgrade:"httpupgrade",grpc:"grpc",gun:"grpc",multi:"grpc",http:"tcp",tcp:"tcp",raw:"tcp",h2:"h2",kcp:"kcp",mkcp:"kcp",quic:"quic"},security:{1:"tls",true:"tls",tls:"tls",reality:"reality",none:"none",0:"none",false:"none"}},tlsDefaultPorts:["443","8443","2053","2083","2087","2096"]};function D(e,t=[]){if(!e||!Array.isArray(t))return"";for(let o of t)if(e.has(o)){let n=e.get(o);if(n!=null&&n!=="")return n}return""}function Nt(e,t={}){if(!e||!e.uuid)return"";try{let o=t.host||e.host||"",n=Mt(o),a=t.port||e.port||"443",s=t.remark!==void 0?t.remark:e.remark||"",i=e.searchParams||new URLSearchParams(e.queryStr||""),c=new URLSearchParams,{fieldAliases:d,valueTransformers:u,tlsDefaultPorts:h}=so,p=D(i,d.pbk),m=D(i,d.security),b=u.security[m.toLowerCase()]||m;p?b="reality":b||(b=h.includes(a)?"tls":"none"),c.set("security",b),c.set("encryption",i.get("encryption")||"none");let g=D(i,d.type),P=u.type[g.toLowerCase()];P||(i.has("path")&&g!=="tcp"?P="ws":b==="reality"?P="tcp":g?P=g:P="tcp"),c.set("type",P);let v=D(i,d.headerType);v&&c.set("headerType",v);let N=D(i,d.flow);N&&P==="tcp"&&c.set("flow",N);let k=D(i,d.alpn);k&&c.set("alpn",k);let Y=D(i,d.allowInsecure);Y&&c.set("allowInsecure",Y);let ut=D(i,d.seed);ut&&c.set("seed",ut);let G=D(i,d.quicSecurity);G&&c.set("quicSecurity",G);let q=D(i,d.key);q&&c.set("key",q);let R=wt(e.host)?"":e.host,W=D(i,d.sni),_=D(i,d.host),tt=W||R,st=_||R;wt(tt)&&!wt(st)&&(tt=st),tt&&b!=="none"&&c.set("sni",tt);let J=["ws","xhttp","splithttp","httpupgrade","h2"].includes(P)||P==="tcp"&&v==="http";J&&st&&c.set("host",st);let ht=D(i,d.fp);ht&&c.set("fp",ht);let O=D(i,d.path);if(O&&(J||P==="ws"||P==="xhttp")&&(O=At(O),O.startsWith("/")||(O="/"+O),c.set("path",O)),b==="reality"){let Q=D(i,d.pbk);Q&&c.set("pbk",Q);let et=D(i,d.sid);et&&c.set("sid",et);let M=D(i,d.spx);M&&c.set("spx",M)}if(P==="grpc"){let Q=D(i,d.serviceName);Q&&c.set("serviceName",Q);let et=D(i,d.mode);et&&c.set("mode",et)}let K=c.toString().replace(/%2F/g,"/"),it=K?`?${K}`:"",ft=String(s||"").replace(/[\r\n#]/g,"").trim(),bt=ft?`#${ft}`:"";return`vless://${e.uuid}@${n}:${a}${it}${bt}`}catch(o){return console.error("Error in buildStandardVless:",o),""}}function io(e){if(!e||typeof e!="string")return null;let t=e.trim();if(!t.toLowerCase().startsWith("vless="))return null;try{let n=t.slice(6).trim().split(",").map(p=>p.trim());if(n.length===0)return null;let a=n[0],s={};for(let p=1;p<n.length;p++){let m=n[p],b=m.indexOf("=");b!==-1&&(s[m.slice(0,b).trim().toLowerCase()]=m.slice(b+1).trim())}let i=s.password||s.uuid||"";if(!i)return null;let c=a,d="443";if(a.includes(":")){let p=a.lastIndexOf(":");c=a.slice(0,p),d=a.slice(p+1)}let u=new URLSearchParams,h=s.tls==="true"||s.tls==="1";return u.set("security",h?"tls":"none"),u.set("type",s.obfs||"ws"),s["obfs-host"]&&u.set("host",s["obfs-host"]),s["obfs-uri"]&&u.set("path",s["obfs-uri"]),s.pbk&&(u.set("security","reality"),u.set("pbk",s.pbk)),s.sid&&u.set("sid",s.sid),Nt({uuid:i,host:c,port:d,remark:s.tag||"",searchParams:u})}catch{return null}}function Le(e){if(!e||typeof e!="string")return"";try{let t=e.trim();if(!t||t.startsWith("#")||t.startsWith("//")||t.startsWith(";")||t.startsWith("!"))return"";if(t.toLowerCase().startsWith("vless=")){let o=io(t);if(o)return o}if(t.toLowerCase().startsWith("vless://")){let o=Ae(t);if(o&&o.uuid&&o.port){let n=Nt(o);if(n)return n}return t}if(!t.includes("://")){let o=nt(t);if(o&&(o.includes("://")||o.toLowerCase().includes("vless=")))return o.replace(/\r\n|\r/g,`
`).split(`
`).map(s=>s.trim()).filter(Boolean).map(Le).filter(Boolean).join(`
`)}return t.includes("://")?t:""}catch(t){return console.error("Error in standardizeNode:",t),String(e||"").trim()}}function Wt(e){if(!e)return[];try{let t="";if(Array.isArray(e)?t=e.join(`
`):t=String(e||""),!t.includes("://")){let a=nt(t.trim());a&&a.includes("://")&&(t=a)}let o=t.replace(/\r\n|\r/g,`
`).split(`
`).map(a=>a.trim()).filter(Boolean),n=[];for(let a of o){let s=Le(a);if(s){let i=s.split(`
`).map(c=>c.trim()).filter(Boolean);n.push(...i)}}return[...new Set(n)]}catch(t){return console.error("Error in standardizeNodesText:",t),Array.isArray(e)?e.map(String).filter(Boolean):String(e||"").split(`
`).map(o=>o.trim()).filter(Boolean)}}function It(e){if(!e||typeof e!="string")return null;let t=e.trim();if(!t)return null;if(!t.startsWith("vless://")){let n=nt(t);n&&n.includes("vless://")&&(t=n.trim())}let o=t.replace(/\r\n|\r/g,`
`).split(`
`);for(let n of o){if(n=n.trim(),!n)continue;let a=Ae(n);if(a&&a.uuid&&a.port)return a}return null}function $e(e){if(!e||typeof e!="string")return[];let t=e.trim().replace(/^\uFEFF/,"");if(!t)return[];let o=[];if(t.startsWith("{")&&t.endsWith("}")||t.startsWith("[")&&t.endsWith("]"))try{let a=JSON.parse(t);if(a&&typeof a=="object"){let s=i=>{if(!i||typeof i!="object")return!1;let c=!1;for(let[d,u]of Object.entries(i))Array.isArray(u)&&(u.forEach(h=>{if(h&&typeof h=="object"){let p=[h.line_name||h.isp||d,h.colo||h.city||h.datacenter].filter(Boolean).join("-");o.push({raw:h,tag:p||void 0})}else o.push({raw:h})}),c=!0);return c};a.result&&typeof a.result=="object"?(Array.isArray(a.result.ipv4_cidrs)&&a.result.ipv4_cidrs.forEach(i=>o.push({raw:i,tag:"IPv4"})),Array.isArray(a.result.ipv6_cidrs)&&a.result.ipv6_cidrs.forEach(i=>o.push({raw:i,tag:"IPv6"})),Array.isArray(a.result)?a.result.forEach(i=>o.push({raw:i})):typeof a.result=="object"&&s(a.result)):Array.isArray(a.ipv4_cidrs)||Array.isArray(a.ipv6_cidrs)?(Array.isArray(a.ipv4_cidrs)&&a.ipv4_cidrs.forEach(i=>o.push({raw:i,tag:"IPv4"})),Array.isArray(a.ipv6_cidrs)&&a.ipv6_cidrs.forEach(i=>o.push({raw:i,tag:"IPv6"}))):Array.isArray(a.data)?a.data.forEach(i=>o.push({raw:i})):Array.isArray(a.ips)?a.ips.forEach(i=>o.push({raw:i})):Array.isArray(a)?a.forEach(i=>o.push({raw:i})):a.info&&typeof a.info=="object"?Array.isArray(a.info)?a.info.forEach(i=>o.push({raw:i})):s(a.info):a.data&&typeof a.data=="object"?s(a.data):s(a)}}catch{}if(o.length>0)return o;let n=t.replace(/\r\n|\r/g,`
`).split(`
`);for(let a of n){if(a=a.trim(),!a||a.startsWith("//")||a.startsWith(";"))continue;let s="";if(a.includes("#")){let c=a.split("#");a=c[0].trim(),s=c.slice(1).join("#").trim()}if(!a)continue;if(a.includes(",")){let c=a.split(",").map(d=>d.trim()).filter(Boolean);if(c.length>=2&&/^\d+$/.test(c[1])&&parseInt(c[1],10)>0&&parseInt(c[1],10)<=65535){o.push({raw:c[0],port:c[1],remark:s||c.slice(2).join("-")});continue}if(c.length===2){let d=vt(c[0]),u=vt(c[1]);if((!d||!xt(d.host))&&u&&xt(u.host)){o.push({raw:c[1],remark:s||c[0]});continue}}for(let d of c)o.push({raw:d,remark:s});continue}let i=a.split(/\s+/).filter(Boolean);if(i.length>=2&&/^\d+$/.test(i[1])&&parseInt(i[1],10)>0&&parseInt(i[1],10)<=65535){o.push({raw:i[0],port:i[1],remark:s||i.slice(2).join("-")});continue}o.push({raw:a,remark:s})}return o}async function Gt(e,t,o="base64"){if(!e)return new Response("404 Not Found",{status:404,headers:{"Content-Type":"text/plain; charset=utf-8"}});let n=It(e);if(!n)return new Response("404 Not Found",{status:404,headers:{"Content-Type":"text/plain; charset=utf-8"}});let s=(t||[]).filter(p=>p&&(p.url||p.content)&&p.enabled!==!1).map(async p=>{if(p.content&&typeof p.content=="string")return{source:p,text:p.content};if(!p.url)return{source:p,text:""};try{let m=new AbortController,b=setTimeout(()=>m.abort(),8e3),g=await fetch(p.url,{signal:m.signal,headers:{"User-Agent":"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko)",Accept:"text/html,application/xhtml+xml,application/xml,text/plain,application/json,*/*"}});if(clearTimeout(b),!g.ok)return console.warn(`[fetchIPsAndGenerateNodes] \u4F18\u9009\u6E90\u54CD\u5E94\u975E 200: ${p.url}, HTTP ${g.status}`),{source:p,text:""};let P=await g.text();return{source:p,text:P}}catch(m){return console.warn(`[fetchIPsAndGenerateNodes] \u4F18\u9009\u6E90\u8BF7\u6C42\u5931\u8D25: ${p.url}, \u9519\u8BEF: ${m.message||m}`),{source:p,text:""}}}),i=await Promise.all(s),c=[];i.forEach(({source:p,text:m})=>{if(!m)return;$e(m).forEach(g=>{let P="",v=g.port||"",N=g.remark||"";if(typeof g.raw=="object"&&g.raw!==null){if(P=g.raw.ip||g.raw.host||g.raw.cidr||g.raw.address||"",v||(v=g.raw.port||""),!N){let tt=[g.raw.line_name||g.raw.isp,g.raw.colo||g.raw.city||g.raw.datacenter].filter(Boolean).join("-");N=g.raw.remark||g.raw.tag||g.raw.name||tt||""}}else P=String(g.raw||"").trim();if(!P)return;let k=vt(P,v);if(!k||!k.host||!xt(k.host))return;let Y=k.host;if(k.port&&(!/^\d+$/.test(k.port)||parseInt(k.port,10)<=0||parseInt(k.port,10)>65535))return;let ut=k.port||n.port||"443",G=p&&p.name&&!p.name.startsWith("\u6E90-")&&!p.name.startsWith("http")?p.name.replace(/\s*\(.*?\)/g,"").trim():"",q=(N||g.tag||"").replace(/^CF\s*/i,"").trim(),X="";G&&q?G.toLowerCase().includes(q.toLowerCase())?X=G:X=`${G}-${q}`:G?X=G:q&&(X=q);let R=Y.replace(/^\[|\]$/g,""),W=X?`${X}-${R}`:R,_=Nt(n,{host:Y,port:ut,remark:W});_&&c.push(_)})});let d=[...new Set(c)];d.length===0&&d.push(Nt(n));let u=d.join(`
`),h=o==="base64"?yt(u):u;return new Response(h,{status:200,headers:{"Content-Type":"text/plain; charset=utf-8","Cache-Control":"no-store, no-cache, must-revalidate, max-age=0",Pragma:"no-cache","Access-Control-Allow-Origin":"*","Subscription-Userinfo":"upload=0; download=0; total=1073741824000; expire=0","Profile-Update-Interval":"24"}})}function Jt(e){if(!e||typeof e!="string")return{validText:"",validCount:0,invalidLines:[]};let t=e.replace(/\r\n|\r/g,`
`).split(`
`).map(s=>s.trim()).filter(Boolean),o=[],n=[],a=0;for(let s of t){if(s.startsWith("#")||s.startsWith("//")||s.startsWith(";"))continue;if(/^https?:\/\//i.test(s)||s.includes("://")){n.push(s);continue}let i=$e(s);if(i.length===0){n.push(s);continue}let c=!0;for(let d of i){let u=vt(String(d.raw||""),d.port||""),h=!u||!u.port||/^\d+$/.test(u.port)&&parseInt(u.port,10)>0&&parseInt(u.port,10)<=65535;if(!u||!u.host||!xt(u.host)||!h){c=!1;break}}c?(o.push(s),a+=i.length):n.push(s)}return{validText:o.join(`
`),validCount:a,invalidLines:n}}function ze(e){return e==null?"":String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Rt(e="",t="",o="",n=0){let a=n>0;return`<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
  <meta name="cloudflare-insights-beacon" content="false">
  <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>\u26A1</text></svg>">
  <title>\u767B\u5F55\u9762\u677F</title>
  <script>
    // \u62E6\u622A\u5E76\u963B\u65AD Cloudflare \u8FB9\u7F18\u81EA\u52A8\u6CE8\u5165\u7684 beacon \u6027\u80FD\u63A2\u9488\u811A\u672C\uFF0C\u9632\u6B62\u62A5\u9519
    (function() {
      // 1. \u5F7B\u5E95\u62E6\u622A\u52A8\u6001\u63D2\u5165\u7684 Cloudflare beacon / insights \u811A\u672C
      const isBeacon = (node) => node && node.tagName === 'SCRIPT' && (
        (node.src && (node.src.includes('cloudflareinsights.com') || node.src.includes('beacon.min.js'))) ||
        node.hasAttribute('data-cf-beacon')
      );
      const originalAppendChild = Node.prototype.appendChild;
      const originalInsertBefore = Node.prototype.insertBefore;
      Node.prototype.appendChild = function(child) {
        if (isBeacon(child)) return child;
        return originalAppendChild.apply(this, arguments);
      };
      Node.prototype.insertBefore = function(newNode, referenceNode) {
        if (isBeacon(newNode)) return newNode;
        return originalInsertBefore.apply(this, arguments);
      };

      // 2. \u589E\u5F3A performance API \u5BB9\u9519\u4FDD\u62A4\uFF0C\u9632\u6B62\u7B2C\u4E09\u65B9\u811A\u672C\u6216 DevTools \u8BFB\u53D6 startTime \u65F6\u62A5\u7A7A\u6307\u9488
      if (typeof window !== 'undefined' && window.performance) {
        const dummyEntry = {
          name: location.href,
          entryType: 'navigation',
          startTime: 0,
          duration: 0,
          responseStart: 0,
          responseEnd: 0,
          domInteractive: 0,
          domContentLoadedEventStart: 0,
          domContentLoadedEventEnd: 0,
          domComplete: 0,
          loadEventStart: 0,
          loadEventEnd: 0
        };
        if (typeof window.performance.getEntriesByType === 'function') {
          const rawGetEntries = window.performance.getEntriesByType.bind(window.performance);
          window.performance.getEntriesByType = function(type) {
            try {
              const res = rawGetEntries(type);
              if (Array.isArray(res) && res.length > 0) return res;
              return [{ ...dummyEntry, entryType: type }];
            } catch {
              return [{ ...dummyEntry, entryType: type }];
            }
          };
        }
        if (typeof window.performance.getEntriesByName === 'function') {
          const rawGetByName = window.performance.getEntriesByName.bind(window.performance);
          window.performance.getEntriesByName = function(name, type) {
            try {
              const res = rawGetByName(name, type);
              if (Array.isArray(res) && res.length > 0) return res;
              return [{ ...dummyEntry, name: name, entryType: type || 'resource' }];
            } catch {
              return [{ ...dummyEntry, name: name, entryType: type || 'resource' }];
            }
          };
        }
      }
    })();
  <\/script>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      background: #f1f5f9;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
      color: #1e293b;
    }
    .card {
      background: #ffffff;
      border: 1px solid #e2e8f0;
      border-radius: 16px;
      padding: 36px 28px;
      width: 100%;
      max-width: 400px;
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.05), 0 20px 48px rgba(0, 0, 0, 0.05);
    }
    .card-icon {
      font-size: 38px;
      text-align: center;
      margin-bottom: 8px;
      line-height: 1;
    }
    .card h2 {
      font-size: 22px;
      font-weight: 700;
      text-align: center;
      margin-bottom: 6px;
      color: #0f172a;
    }
    .card p.subtitle {
      font-size: 13px;
      color: #64748b;
      text-align: center;
      margin-bottom: 20px;
    }
    .form-group {
      margin-bottom: 16px;
    }
    .form-group label {
      display: block;
      margin-bottom: 6px;
      font-size: 13px;
      font-weight: 600;
      color: #334155;
    }
    .form-group input {
      width: 100%;
      padding: 11px 14px;
      background: #f8fafc;
      border: 1px solid #cbd5e1;
      border-radius: 8px;
      color: #0f172a;
      font-size: 14px;
      outline: none;
      transition: border-color 0.2s, box-shadow 0.2s;
    }
    .form-group input:focus {
      border-color: #0284c7;
      box-shadow: 0 0 0 3px rgba(2, 132, 199, 0.15);
      background: #ffffff;
    }
    .form-group input:disabled {
      background: #f1f5f9;
      cursor: not-allowed;
      color: #94a3b8;
    }
    .password-wrap {
      position: relative;
      display: flex;
      align-items: center;
      width: 100%;
    }
    .password-wrap input {
      padding-right: 42px;
    }
    .toggle-password-btn {
      position: absolute;
      right: 8px;
      top: 50%;
      transform: translateY(-50%);
      background: none;
      border: none;
      padding: 6px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #94a3b8;
      cursor: pointer;
      border-radius: 6px;
      transition: color 0.2s, background-color 0.2s;
    }
    .toggle-password-btn:hover {
      color: #334155;
      background-color: #f1f5f9;
    }
    .captcha-row {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .captcha-row input {
      flex: 1;
      min-width: 0;
    }
    .captcha-img-box {
      width: 120px;
      height: 42px;
      flex-shrink: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      border-radius: 6px;
      overflow: hidden;
      border: 1px solid #cbd5e1;
      background: #f8fafc;
      transition: opacity 0.2s;
    }
    .captcha-img-box:hover {
      opacity: 0.85;
    }
    .captcha-img-box img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    .btn {
      width: 100%;
      padding: 12px;
      background: #0284c7;
      color: #ffffff;
      border: none;
      border-radius: 8px;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      margin-top: 6px;
      transition: background 0.2s, transform 0.1s;
    }
    .btn:hover:not(:disabled) {
      background: #0369a1;
    }
    .btn:active:not(:disabled) {
      transform: scale(0.99);
    }
    .btn:disabled {
      background: #94a3b8;
      cursor: not-allowed;
      opacity: 0.75;
    }
    .error-msg {
      background: #fef2f2;
      border: 1px solid #fecaca;
      color: #dc2626;
      padding: 10px 14px;
      border-radius: 8px;
      font-size: 13px;
      margin-bottom: 16px;
      text-align: center;
      font-weight: 500;
      line-height: 1.5;
    }
    .security-notice {
      margin-top: 18px;
      font-size: 11px;
      color: #94a3b8;
      text-align: center;
      line-height: 1.5;
    }
    @media (max-width: 640px) {
      .form-group input {
        font-size: 16px;
      }
    }
  </style>
</head>
<body>
  <div class="card">
    <div class="card-icon">\u26A1</div>
    <h2>\u767B\u5F55\u9762\u677F</h2>
    <p class="subtitle">\u8BF7\u8F93\u5165\u7BA1\u7406\u5458\u5BC6\u7801\u53CA\u9A8C\u8BC1\u7801\u4EE5\u8FDB\u5165\u63A7\u5236\u9762\u677F</p>
    ${e?`<div class="error-msg" id="error-alert">${ze(e)}</div>`:""}
    <form method="POST" id="login-form">
      <input type="hidden" name="captcha_token" id="captcha-token-input" value="${ze(o)}" />
      
      <div class="form-group">
        <label for="password">\u7BA1\u7406\u5458\u5BC6\u7801</label>
        <div class="password-wrap">
          <input type="password" id="password" name="password" placeholder="\u8BF7\u8F93\u5165\u5BC6\u7801" ${a?"disabled":""} required autofocus autocomplete="current-password" />
          <button type="button" class="toggle-password-btn" id="toggle-password-btn" onclick="togglePasswordVisibility()" title="\u663E\u793A/\u9690\u85CF\u5BC6\u7801" tabindex="-1">
            <svg id="eye-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
              <circle cx="12" cy="12" r="3"></circle>
            </svg>
          </button>
        </div>
      </div>

      <div class="form-group">
        <label for="captcha">\u56FE\u5F62\u9A8C\u8BC1\u7801 (\u70B9\u51FB\u56FE\u7247\u5237\u65B0)</label>
        <div class="captcha-row">
          <input type="text" id="captcha" name="captcha" placeholder="4\u4F4D\u5B57\u7B26" maxlength="6" ${a?"disabled":""} required autocomplete="off" />
          <div class="captcha-img-box" id="captcha-box" onclick="refreshCaptcha()" title="\u70B9\u51FB\u6362\u4E00\u5F20">
            <img id="captcha-img" src="${t}" alt="\u9A8C\u8BC1\u7801" />
          </div>
        </div>
      </div>

      <button type="submit" class="btn" id="login-submit-btn" ${a?"disabled":""}>${a?`\u23F3 \u8BF7\u7A0D\u540E (${n}s)`:"\u767B \u5F55"}</button>
    </form>
  </div>

  <script>
    // \u4ECE\u6D4F\u89C8\u5668\u540E\u9000/\u524D\u8FDB\u7F13\u5B58 (BFCache) \u6062\u590D\u65F6\u5F3A\u5236\u91CD\u8F7D\uFF1A\u5DF2\u767B\u5F55\u7528\u6237\u4F1A\u88AB\u670D\u52A1\u7AEF\u91CD\u5B9A\u5411\u56DE\u63A7\u5236\u53F0\uFF0C\u907F\u514D\u5C55\u793A\u767B\u5F55\u524D\u7684\u9648\u65E7\u9875\u9762
    window.addEventListener('pageshow', function (e) { if (e.persisted) location.reload(); });

    // \u9875\u9762\u79BB\u5F00\u65F6\uFF08\u542B\u767B\u5F55\u6210\u529F\u540E\u7684\u8DF3\u8F6C\uFF09\u7ACB\u5373\u6E05\u7A7A\u5BC6\u7801\u4E0E\u9A8C\u8BC1\u7801\uFF1A\u6B64\u65F6\u8868\u5355\u6570\u636E\u5DF2\u91C7\u96C6\u5B8C\u6BD5\u4E0D\u5F71\u54CD\u63D0\u4EA4\uFF0C\u540C\u65F6\u4FDD\u8BC1\u6D4F\u89C8\u5668\u7F13\u5B58\u7684\u9875\u9762\u5FEB\u7167\u4E2D\u4E0D\u6B8B\u7559\u51ED\u8BC1
    window.addEventListener('pagehide', function () {
      const pwdEl = document.getElementById('password');
      const captchaEl = document.getElementById('captcha');
      if (pwdEl) pwdEl.value = '';
      if (captchaEl) captchaEl.value = '';
    });

    let remainingLockSeconds = ${n||0};
    if (remainingLockSeconds > 0) {
      const btn = document.getElementById('login-submit-btn');
      const pwdInput = document.getElementById('password');
      const captchaInput = document.getElementById('captcha');
      const timer = setInterval(() => {
        remainingLockSeconds--;
        if (remainingLockSeconds <= 0) {
          clearInterval(timer);
          btn.disabled = false;
          btn.textContent = '\u767B \u5F55';
          if (pwdInput) pwdInput.disabled = false;
          if (captchaInput) captchaInput.disabled = false;
          const errBox = document.getElementById('error-alert');
          if (errBox) {
            errBox.style.background = '#f0fdf4';
            errBox.style.borderColor = '#bbf7d0';
            errBox.style.color = '#15803d';
            errBox.textContent = '\u2705 \u51B7\u5374\u65F6\u95F4\u5DF2\u7ED3\u675F\uFF0C\u8BF7\u91CD\u65B0\u8F93\u5165\u5BC6\u7801\u767B\u5F55\u3002';
          }
        } else {
          const m = Math.floor(remainingLockSeconds / 60);
          const s = remainingLockSeconds % 60;
          const timeStr = m > 0 ? (m + '\u5206' + (s < 10 ? '0' : '') + s + '\u79D2') : (s + '\u79D2');
          btn.textContent = '\u23F3 \u51B7\u5374\u9501\u5B9A\u4E2D (' + timeStr + ')';
        }
      }, 1000);
    }

    function togglePasswordVisibility() {
      const pwdInput = document.getElementById('password');
      const eyeIcon = document.getElementById('eye-icon');
      if (!pwdInput) return;
      if (pwdInput.type === 'password') {
        pwdInput.type = 'text';
        if (eyeIcon) {
          eyeIcon.innerHTML = '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line>';
        }
      } else {
        pwdInput.type = 'password';
        if (eyeIcon) {
          eyeIcon.innerHTML = '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle>';
        }
      }
    }

    async function refreshCaptcha() {
      try {
        const img = document.getElementById('captcha-img');
        const tokenInput = document.getElementById('captcha-token-input');
        img.style.opacity = '0.5';
        const res = await fetch('/api/captcha');
        const data = await res.json();
        if (data && data.svg && data.token) {
          img.src = data.svg;
          tokenInput.value = data.token;
          // \u6362\u56FE\u540E\u65E7\u9A8C\u8BC1\u7801\u7ACB\u5373\u5931\u6548\uFF0C\u6E05\u7A7A\u8F93\u5165\u6846\u907F\u514D\u7528\u6237\u63D0\u4EA4\u5DF2\u5931\u6548\u7684\u503C
          const captchaInputEl = document.getElementById('captcha');
          if (captchaInputEl) captchaInputEl.value = '';
        }
      } catch (err) {
        console.error('\u5237\u65B0\u9A8C\u8BC1\u7801\u5931\u8D25', err);
      } finally {
        document.getElementById('captcha-img').style.opacity = '1';
      }
    }
  <\/script>
</body>
</html>`}function _t({hasKV:e=!1,hasAdmin:t=!1,hasKvId:o=!1,isPages:n=!1}={}){let a="\u7CFB\u7EDF\u521D\u59CB\u5316\u914D\u7F6E\u672A\u5B8C\u6210",s=n?"Cloudflare Pages":"Cloudflare Workers",i=`\u5F53\u524D\u68C0\u6D4B\u5230\u8FD0\u884C\u73AF\u5883\u4E3A <strong>${s}</strong>\uFF0C\u8BF7\u6309\u4E0B\u65B9\u6307\u5F15\u5B8C\u6210\u57FA\u7840\u914D\u7F6E`,c="\u26A1",d="";!e&&!t?(a="\u672A\u7ED1\u5B9A KV \u4E14\u672A\u914D\u7F6E\u5BC6\u7801",c="\u26A0\uFE0F",d=`\u7CFB\u7EDF\u68C0\u6D4B\u5230\u5F53\u524D\u5C1A\u672A\u7ED1\u5B9A <code>KV</code> \u6570\u636E\u5E93\uFF0C\u4E5F\u672A\u914D\u7F6E <code>ADMIN</code> \u5BC6\u7801\u3002\u8BF7\u524D\u5F80 ${s} \u63A7\u5236\u53F0\u5B8C\u6210\u5FC5\u8981\u8BBE\u7F6E\u3002`):e?(a="\u672A\u914D\u7F6E\u7BA1\u7406\u5458\u5BC6\u7801",c="\u{1F510}",d="\u7CFB\u7EDF\u672A\u68C0\u6D4B\u5230 <code>ADMIN</code> \u73AF\u5883\u53D8\u91CF\u3002\u4E3A\u4FDD\u969C\u8282\u70B9\u4E0E\u8BA2\u9605\u5B89\u5168\uFF0C\u5FC5\u987B\u5148\u5728\u63A7\u5236\u53F0\u8BBE\u7F6E\u7BA1\u7406\u5458\u5BC6\u7801\u3002"):(a="\u672A\u7ED1\u5B9A KV \u547D\u540D\u7A7A\u95F4",c="\u{1F5C4}\uFE0F",d=n?"\u7CFB\u7EDF\u68C0\u6D4B\u5230\u5C1A\u672A\u7ED1\u5B9A <code>KV</code> \u547D\u540D\u7A7A\u95F4\u3002Pages \u90E8\u7F72\u4EC5\u9700\u5728\u51FD\u6570\u8BBE\u7F6E\u4E2D\u7ED1\u5B9A\u4E00\u6B21\u5373\u53EF\u7EC8\u8EAB\u751F\u6548\u3002":"\u7CFB\u7EDF\u68C0\u6D4B\u5230\u5C1A\u672A\u7ED1\u5B9A <code>KV</code> \u547D\u540D\u7A7A\u95F4\u3002\u82E5\u60A8\u4F7F\u7528 GitHub \u81EA\u52A8\u53D1\u5305\uFF0C\u8BF7\u52A1\u5FC5\u540C\u65F6\u914D\u7F6E <code>KV_ID</code> \u73AF\u5883\u53D8\u91CF\u4EE5\u9632\u6B62\u6BCF\u6B21\u53D1\u5E03\u88AB\u89E3\u7ED1\u3002");let u=[];return n?(e||(u.push("\u8FDB\u5165 Cloudflare \u63A7\u5236\u53F0 -> <strong>Workers \u548C Pages</strong> -> \u70B9\u51FB\u8FDB\u5165\u5F53\u524D Pages \u9879\u76EE\u3002"),u.push("\u8FDB\u5165 <strong>\u8BBE\u7F6E (Settings)</strong> -> \u70B9\u51FB <strong>\u51FD\u6570 (Functions)</strong> -> \u4E0B\u6ED1\u81F3 <strong>KV \u547D\u540D\u7A7A\u95F4\u7ED1\u5B9A</strong>\u3002"),u.push("\u70B9\u51FB <strong>\u6DFB\u52A0\u7ED1\u5B9A (Add binding)</strong>\uFF1A\u53D8\u91CF\u540D\u79F0\u4E25\u683C\u586B\u5199\u4E3A <code>KV</code>\uFF0C\u9009\u62E9\u4F60\u521B\u5EFA\u597D\u7684 KV \u7A7A\u95F4\u5E76\u4FDD\u5B58\u3002<em>\uFF08Pages \u5929\u751F\u6C38\u4E45\u9501\u5B9A\u7ED1\u5B9A\uFF0C\u65E0\u9700\u914D\u7F6E KV_ID\uFF01\uFF09</em>")),t||u.push("\u5728 Pages \u9879\u76EE\u8BBE\u7F6E -> \u8FDB\u5165 <strong>\u73AF\u5883\u53D8\u91CF (Environment variables)</strong> -> \u70B9\u51FB <strong>\u6DFB\u52A0\u53D8\u91CF</strong>\uFF1A\u53D8\u91CF\u540D\u586B <code>ADMIN</code>\uFF0C\u503C\u586B\u4F60\u7684\u767B\u5F55\u5BC6\u7801\u3002"),u.push("\u914D\u7F6E\u5B8C\u6210\u540E\u70B9\u51FB <strong>\u4FDD\u5B58\u5E76\u90E8\u7F72</strong>\uFF0C\u5B8C\u6210\u540E\u70B9\u51FB\u4E0B\u65B9\u6309\u94AE\u5237\u65B0\u9875\u9762\u5373\u53EF\u8FDB\u5165\u7CFB\u7EDF\u3002")):(u.push("\u767B\u5F55 Cloudflare \u63A7\u5236\u53F0 -> <strong>Workers \u548C Pages</strong> -> \u70B9\u51FB\u8FDB\u5165\u5F53\u524D Worker\u3002"),u.push("\u5207\u6362\u5230 <strong>\u8BBE\u7F6E (Settings)</strong> \u9009\u9879\u5361 -> \u70B9\u51FB <strong>\u53D8\u91CF\u4E0E\u673A\u5BC6 (Variables and Secrets)</strong>\u3002"),e||u.push("\u5728 <strong>KV \u547D\u540D\u7A7A\u95F4\u7ED1\u5B9A</strong> \u533A\u57DF\u70B9\u51FB\u6DFB\u52A0\u7ED1\u5B9A\uFF1A\u53D8\u91CF\u540D\u79F0\u5FC5\u987B\u586B\u5199 <code>KV</code>\uFF0C\u9009\u62E9\u5BF9\u5E94\u7684 KV \u7A7A\u95F4\u3002"),t||u.push("\u5728 <strong>\u73AF\u5883\u53D8\u91CF\u4E0E\u673A\u5BC6</strong> \u533A\u57DF\u70B9\u51FB\u6DFB\u52A0\uFF1A\u53D8\u91CF\u540D\u79F0\u586B\u5199 <code>ADMIN</code>\uFF0C\u503C\u586B\u5199\u60A8\u7684\u7BA1\u7406\u5BC6\u7801\u3002"),o||u.push("<strong>\u3010\u91CD\u8981\u9632\u89E3\u7ED1\u53D8\u91CF KV_ID\u3011</strong>\uFF1A\u524D\u5F80\u63A7\u5236\u53F0 <strong>\u5B58\u50A8\u4E0E\u6570\u636E\u5E93 -> KV</strong> \u590D\u5236 <code>KV</code> \u7A7A\u95F4\u7684 32 \u4F4D\u771F\u5B9E ID\u3002<br/>\u5728 Worker <strong>\u8BBE\u7F6E -> \u6784\u5EFA (Build) -> \u6784\u5EFA\u73AF\u5883\u53D8\u91CF</strong> \u6DFB\u52A0\uFF1A<code>KV_ID</code> = 32 \u4F4D\u771F\u5B9E ID\uFF1B<br/>\u540C\u65F6\u5728 <strong>\u53D8\u91CF\u4E0E\u673A\u5BC6</strong> \u73AF\u5883\u53D8\u91CF\u6DFB\u52A0\uFF1A<code>KV_ID</code> = 32 \u4F4D\u771F\u5B9E ID\u3002<br/><em>\uFF08\u53CC\u91CD\u6CE8\u5165\u540E\uFF0C\u6BCF\u6B21 GitHub \u81EA\u52A8\u53D1\u5305\u5373\u53EF\u6C38\u4E45\u9501\u5B9A KV \u7ED1\u5B9A\uFF0C\u675C\u7EDD\u88AB\u5B98\u65B9 CI \u5F3A\u5236\u6E05\u7A7A\uFF01\uFF09</em>"),u.push("\u{1F4A1} <strong>\u7EC8\u6781\u514D\u6298\u817E\u63A8\u8350</strong>\uFF1A\u76F4\u63A5\u6539\u7528 <strong>Cloudflare Pages</strong> \u90E8\u7F72\uFF01Pages \u67B6\u6784\u4E0B\u7ED1\u5B9A\u4E00\u6B21 KV \u6C38\u751F\u4E0D\u6389\uFF0C\u65E0\u9700\u4EFB\u4F55 KV_ID \u4E0E\u6784\u5EFA\u914D\u7F6E\uFF01"),u.push("\u70B9\u51FB <strong>\u4FDD\u5B58\u5E76\u90E8\u7F72</strong>\uFF0C\u5B8C\u6210\u540E\u70B9\u51FB\u4E0B\u65B9\u6309\u94AE\u5237\u65B0\u9875\u9762\u3002")),`<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="cloudflare-insights-beacon" content="false">
  <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>\u26A1</text></svg>">
  <title>${a} - \u8282\u70B9\u7BA1\u7406\u7CFB\u7EDF</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      background: #f1f5f9;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px 16px;
      color: #1e293b;
    }
    .card {
      background: #ffffff;
      border: 1px solid #e2e8f0;
      border-radius: 16px;
      padding: 36px 32px;
      width: 100%;
      max-width: 540px;
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.05), 0 20px 48px rgba(0, 0, 0, 0.05);
    }
    .card-icon {
      font-size: 42px;
      text-align: center;
      margin-bottom: 12px;
      line-height: 1;
    }
    .card h2 {
      font-size: 22px;
      font-weight: 700;
      text-align: center;
      margin-bottom: 8px;
      color: #0f172a;
    }
    .card p.subtitle {
      font-size: 13px;
      color: #64748b;
      text-align: center;
      margin-bottom: 20px;
      line-height: 1.5;
    }
    .status-box {
      display: flex;
      gap: 10px;
      margin-bottom: 20px;
    }
    .status-item {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 6px;
      padding: 12px 8px;
      border-radius: 10px;
      text-align: center;
    }
    .status-item.status-ok {
      background: #f0fdf4;
      border: 1px solid #bbf7d0;
    }
    .status-item.status-err {
      background: #fef2f2;
      border: 1px solid #fecaca;
    }
    .status-item.status-warn {
      background: #fffbeb;
      border: 1px solid #fde68a;
    }
    .status-badge {
      font-size: 11px;
      padding: 2px 8px;
      border-radius: 999px;
      font-weight: 700;
    }
    .status-ok .status-badge {
      background: #dcfce7;
      color: #15803d;
    }
    .status-err .status-badge {
      background: #fee2e2;
      color: #dc2626;
    }
    .status-warn .status-badge {
      background: #fef3c7;
      color: #b45309;
    }
    .status-name {
      color: #334155;
      font-size: 12px;
      font-weight: 600;
    }
    .warning-box {
      background: #fffbeb;
      border: 1px solid #fde68a;
      border-radius: 10px;
      padding: 14px 16px;
      margin-bottom: 24px;
      display: flex;
      gap: 12px;
      align-items: flex-start;
    }
    .warning-icon {
      font-size: 20px;
      line-height: 1.3;
      flex-shrink: 0;
    }
    .warning-text {
      font-size: 13px;
      color: #92400e;
      line-height: 1.6;
    }
    .steps-container {
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 10px;
      padding: 18px 20px;
      margin-bottom: 24px;
    }
    .steps-title {
      font-size: 13px;
      font-weight: 700;
      color: #334155;
      margin-bottom: 12px;
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .steps-list {
      list-style: none;
      counter-reset: step-counter;
    }
    .steps-list li {
      counter-increment: step-counter;
      font-size: 13px;
      color: #475569;
      line-height: 1.6;
      margin-bottom: 12px;
      position: relative;
      padding-left: 26px;
    }
    .steps-list li:last-child {
      margin-bottom: 0;
    }
    .steps-list li::before {
      content: counter(step-counter);
      position: absolute;
      left: 0;
      top: 1px;
      width: 18px;
      height: 18px;
      background: #0284c7;
      color: #ffffff;
      border-radius: 50%;
      font-size: 11px;
      font-weight: 600;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    code {
      background: #e2e8f0;
      color: #0f172a;
      padding: 2px 6px;
      border-radius: 4px;
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      font-size: 12px;
      font-weight: 600;
    }
    .btn {
      width: 100%;
      padding: 12px;
      background: #0284c7;
      color: #ffffff;
      border: none;
      border-radius: 8px;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      transition: background 0.2s, transform 0.1s;
    }
    .btn:hover {
      background: #0369a1;
    }
    .btn:active {
      transform: scale(0.99);
    }
    .footer-note {
      margin-top: 18px;
      font-size: 12px;
      color: #94a3b8;
      text-align: center;
    }
  </style>
</head>
<body>
  <div class="card">
    <div class="card-icon">${c}</div>
    <h2>${a}</h2>
    <p class="subtitle">${i}</p>

    <!-- \u52A8\u6001\u53D8\u91CF\u72B6\u6001\u5361\u7247\uFF1A\u6839\u636E\u662F\u5426\u4E3A Pages \u667A\u80FD\u8C03\u6574 -->
    <div class="status-box">
      <div class="status-item ${e?"status-ok":"status-err"}">
        <span class="status-badge">${e?"\u2713 \u5DF2\u7ED1\u5B9A":"\u2715 \u672A\u7ED1\u5B9A"}</span>
        <span class="status-name">\u5B58\u50A8\u7A7A\u95F4 (KV)</span>
      </div>
      <div class="status-item ${t?"status-ok":"status-err"}">
        <span class="status-badge">${t?"\u2713 \u5DF2\u914D\u7F6E":"\u2715 \u672A\u914D\u7F6E"}</span>
        <span class="status-name">\u540E\u53F0\u5BC6\u7801 (ADMIN)</span>
      </div>
      ${n?"":`
        <div class="status-item ${o?"status-ok":"status-warn"}">
          <span class="status-badge">${o?"\u2713 \u5DF2\u914D\u7F6E":"\u26A0\uFE0F \u5EFA\u8BAE\u914D\u7F6E"}</span>
          <span class="status-name">\u9632\u89E3\u7ED1\u5BC6\u94A5 (KV_ID)</span>
        </div>
      `}
    </div>

    <div class="warning-box">
      <div class="warning-icon">\u26A0\uFE0F</div>
      <div class="warning-text">${d}</div>
    </div>

    <div class="steps-container">
      <div class="steps-title">\u{1F4CB} ${s} \u4E13\u5C5E\u914D\u7F6E\u6B65\u9AA4\uFF1A</div>
      <ol class="steps-list">
        ${u.map(h=>`<li>${h}</li>`).join("")}
      </ol>
    </div>

    <button type="button" class="btn" onclick="window.location.reload()">
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="23 4 23 10 17 10"></polyline>
        <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path>
      </svg>
      \u5DF2\u5B8C\u6210\u914D\u7F6E\uFF0C\u5237\u65B0\u9875\u9762
    </button>

    <div class="footer-note">
      \u914D\u7F6E\u5B8C\u6210\u5E76\u70B9\u51FB\u4FDD\u5B58\u90E8\u7F72\u540E\uFF0C\u70B9\u51FB\u4E0A\u65B9\u6309\u94AE\u5237\u65B0\u5373\u53EF\u8FDB\u5165\u767B\u5F55\u9875\u9762
    </div>
  </div>
</body>
</html>`}var De=`
:root {
  --bg-body: #f1f5f9;
  --bg-main: #f8fafc;
  --bg-sidebar: #ffffff;
  --bg-topbar: #ffffff;
  --bg-card: #ffffff;
  --bg-input: #f8fafc;
  --bg-drawer: #ffffff;
  --bg-dialog: #ffffff;
  --border-color: #e2e8f0;
  --border-input: #cbd5e1;
  --text-main: #1e293b;
  --text-muted: #64748b;
  --text-title: #0f172a;
  --text-label: #334155;
  --code-color: #0284c7;
  --hover-bg: #f1f5f9;
  --shadow-card: rgba(0, 0, 0, 0.06);
  --shadow-modal: rgba(0, 0, 0, 0.15);
  --toast-bg: #ffffff;
  --toast-text: #0f172a;
}

* { box-sizing: border-box; margin: 0; padding: 0; }
body {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  background: var(--bg-body);
  color: var(--text-main);
  height: 100vh;
  overflow: hidden;
  display: flex;
  transition: background-color 0.25s ease, color 0.25s ease;
}

/* \u5DE6\u4FA7\u4FA7\u8FB9\u680F\u5BFC\u822A */
.sidebar {
  width: 240px;
  background: var(--bg-sidebar);
  border-right: 1px solid var(--border-color);
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  transition: background-color 0.25s ease, border-color 0.25s ease, transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  z-index: 100;
}
.sidebar-backdrop {
  display: none;
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(3px);
  z-index: 99;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.25s ease, visibility 0.25s ease;
}
.sidebar-backdrop.active {
  display: block;
  opacity: 1;
  visibility: visible;
}
.sidebar-close-btn {
  display: none;
  background: none;
  border: none;
  font-size: 24px;
  color: var(--text-muted);
  cursor: pointer;
  line-height: 1;
  padding: 4px;
}
.mobile-menu-btn {
  display: none;
  background: none;
  border: 1px solid var(--border-color);
  border-radius: 8px;
  padding: 6px 8px;
  cursor: pointer;
  flex-direction: column;
  gap: 4px;
  align-items: center;
  justify-content: center;
}
.mobile-menu-btn span {
  display: block;
  width: 18px;
  height: 2px;
  background: var(--text-title);
  border-radius: 2px;
}
.sidebar-header {
  height: 64px;
  padding: 0 20px;
  border-bottom: 1px solid var(--border-color);
  display: flex;
  align-items: center;
  gap: 10px;
}
.sidebar-header h2 {
  font-size: 16px;
  font-weight: 700;
  color: #0284c7;
}
.sidebar-nav {
  flex: 1;
  padding: 20px 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.nav-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  border-radius: 8px;
  color: var(--text-muted);
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}
.nav-item:hover {
  background: var(--hover-bg);
  color: var(--text-title);
}
.nav-item.active {
  background: #0284c7;
  color: #ffffff;
  box-shadow: 0 4px 12px rgba(2, 132, 199, 0.3);
}
.nav-icon {
  font-size: 17px;
}
.nav-section-title {
  padding: 8px 12px 2px;
  font-size: 11px;
  font-weight: 700;
  color: var(--text-muted);
  letter-spacing: 0.5px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  user-select: none;
}
.nav-section-divider {
  height: 1px;
  background: var(--border-color);
  margin: 6px 4px;
}
.nav-badge-pill {
  font-size: 10px;
  background: rgba(2, 132, 199, 0.1);
  color: #0284c7;
  padding: 1px 6px;
  border-radius: 10px;
  font-weight: 600;
}
.badge-success-pill {
  background: rgba(16, 185, 129, 0.15) !important;
  color: #059669 !important;
}
.badge-danger-pill {
  background: rgba(239, 68, 68, 0.15) !important;
  color: #dc2626 !important;
}
.nav-item.active .badge-success-pill,
.nav-item.active .badge-danger-pill {
  background: rgba(255, 255, 255, 0.25) !important;
  color: #ffffff !important;
}
.quick-add-bar {
  display: flex;
  align-items: center;
  margin: 14px 0 16px 0;
  gap: 10px;
}
.quick-add-wrap {
  position: relative;
  display: flex;
  align-items: center;
  flex: 1;
}
.quick-add-icon {
  position: absolute;
  left: 12px;
  font-size: 14px;
  color: var(--text-muted);
  pointer-events: none;
  z-index: 2;
  user-select: none;
}
.quick-add-wrap .form-input {
  padding-left: 36px !important;
  height: 38px;
}
.batch-editor-panel {
  background: var(--bg-main, #f8fafc);
  border: 1px dashed var(--border-color, #cbd5e1);
  border-radius: 8px;
  padding: 14px;
  margin: 12px 0 16px 0;
  animation: fadeIn 0.2s ease;
}
.nav-badge-tag {
  font-size: 10px;
  background: var(--card-bg, #f1f5f9);
  border: 1px solid var(--border-color);
  color: var(--text-muted);
  padding: 2px 6px;
  border-radius: 4px;
  font-weight: 600;
  line-height: 1;
}
.badge-global-tip {
  font-size: 11px;
  background: rgba(2, 132, 199, 0.1);
  border: 1px solid rgba(2, 132, 199, 0.25);
  color: #0284c7;
  padding: 2px 8px;
  border-radius: 12px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
}
.sidebar-footer {
  padding: 16px 20px;
  border-top: 1px solid var(--border-color);
}
.logout-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  background: var(--hover-bg);
  color: var(--text-muted);
  border: 1px solid var(--border-color);
  padding: 10px;
  border-radius: 8px;
  text-decoration: none;
  font-size: 13px;
  font-weight: 500;
  transition: all 0.2s;
}
.logout-btn:hover {
  background: var(--border-color);
  color: var(--text-title);
}

/* \u53F3\u4FA7\u4E3B\u5DE5\u4F5C\u533A */
.main-wrapper {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
  background: var(--bg-main);
  transition: background-color 0.25s ease;
}
.topbar {
  height: 64px;
  border-bottom: 1px solid var(--border-color);
  padding: 0 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: var(--bg-topbar);
  transition: background-color 0.25s ease, border-color 0.25s ease;
}
.topbar-title {
  font-size: 17px;
  font-weight: 600;
  color: var(--text-title);
}
.badge-status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: #059669;
  background: rgba(16, 185, 129, 0.12);
  border: 1px solid rgba(16, 185, 129, 0.25);
  padding: 4px 12px;
  border-radius: 20px;
  font-weight: 500;
}
.badge-session {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 12px;
  color: #0284c7;
  background: rgba(2, 132, 199, 0.1);
  border: 1px solid rgba(2, 132, 199, 0.25);
  padding: 4px 10px;
  border-radius: 20px;
  font-weight: 500;
  cursor: default;
  transition: all 0.2s;
}
.badge-session:hover {
  background: rgba(2, 132, 199, 0.18);
}
.status-dot {
  width: 6px;
  height: 6px;
  background: #10b989;
  border-radius: 50%;
  box-shadow: 0 0 6px #10b989;
}



.content-area {
  flex: 1;
  padding: 20px;
  overflow-y: auto;
}
.tab-content {
  display: none;
  width: 100%;
  max-width: 100%;
}
.tab-content.active {
  display: block;
  animation: fadeIn 0.2s ease;
}
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(4px); }
  to { opacity: 1; transform: translateY(0); }
}

/* \u5361\u7247\u89C4\u8303 */
.section-card {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 20px;
  box-shadow: 0 2px 12px var(--shadow-card);
  transition: background-color 0.25s ease, border-color 0.25s ease;
}
.ip-management-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-bottom: 20px;
}
.ip-management-grid .section-card {
  margin-bottom: 0;
  display: flex;
  flex-direction: column;
}
.ip-management-grid .section-card .form-field {
  flex: 1;
  display: flex;
  flex-direction: column;
}
.ip-management-grid .section-card .form-textarea {
  flex: 1;
}
.config-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 20px;
}
.config-grid .section-card {
  margin-bottom: 0;
}
@media (max-width: 860px) {
  .config-grid {
    grid-template-columns: 1fr;
  }
}
.settings-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-bottom: 20px;
}
@media (max-width: 900px) {
  .settings-grid {
    grid-template-columns: 1fr;
    gap: 16px;
    margin-bottom: 16px;
  }
}
.section-header-actions {
  display: flex;
  gap: 8px;
  align-items: center;
  flex-wrap: wrap;
}
.section-footer-actions {
  padding-top: 16px;
  border-top: 1px solid var(--border-color);
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  flex-wrap: wrap;
}
.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 12px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--border-color);
}
.section-title-group {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  min-width: 0;
}
.section-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-title);
  display: flex;
  align-items: center;
  gap: 8px;
  white-space: nowrap;
}
.section-desc {
  font-size: 13px;
  color: var(--text-muted);
  margin-bottom: 16px;
  line-height: 1.5;
}
code {
  font-family: "JetBrains Mono", Menlo, Consolas, monospace;
  background: var(--hover-bg);
  color: var(--code-color);
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 12px;
  border: 1px solid var(--border-color);
}

/* \u8868\u5355\u4E0E\u8F93\u5165\u6846 */
.form-label {
  font-size: 13px;
  color: var(--text-label);
  margin-bottom: 8px;
  display: block;
  font-weight: 500;
}
.form-input,
input[type="text"]:not(.copy-input):not(.filter-input):not(.table-checkbox),
input[type="password"],
input[type="number"] {
  width: 100%;
  height: 38px;
  padding: 0 14px;
  background: var(--bg-input);
  border: 1px solid var(--border-input);
  border-radius: 8px;
  color: var(--text-main);
  font-size: 13px;
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s, background-color 0.25s ease;
  box-sizing: border-box;
}
.form-input:focus,
input[type="text"]:not(.copy-input):not(.filter-input):not(.table-checkbox):focus,
input[type="password"]:focus,
input[type="number"]:focus {
  border-color: #0284c7;
  box-shadow: 0 0 0 3px rgba(2, 132, 199, 0.15);
  background: var(--bg-card);
}
.form-input::placeholder,
input::placeholder {
  color: var(--text-muted);
  font-size: 13px;
}
.form-input:disabled,
input:disabled {
  background: var(--hover-bg);
  cursor: not-allowed;
  opacity: 0.7;
}
.form-textarea {
  width: 100%;
  min-height: 120px;
  background: var(--bg-input);
  border: 1px solid var(--border-input);
  padding: 12px 14px;
  border-radius: 8px;
  color: var(--code-color);
  font-family: "JetBrains Mono", Menlo, Consolas, monospace;
  font-size: 13px;
  outline: none;
  resize: vertical;
  line-height: 1.6;
  margin-bottom: 12px;
  transition: background-color 0.25s ease, border-color 0.2s;
}
.form-textarea:focus {
  border-color: #0284c7;
  box-shadow: 0 0 0 2px rgba(2, 132, 199, 0.15);
}
.copy-box {
  display: flex;
  gap: 10px;
}
.copy-input {
  flex: 1;
  background: var(--bg-input);
  border: 1px solid var(--border-input);
  padding: 10px 14px;
  border-radius: 8px;
  color: var(--code-color);
  font-family: "JetBrains Mono", Menlo, Consolas, monospace;
  font-size: 13px;
  outline: none;
  transition: background-color 0.25s ease, border-color 0.2s;
}
.copy-input:focus { border-color: #0284c7; }

/* \u6309\u94AE\u89C4\u8303 */
.btn-action {
  background: #0284c7;
  color: white;
  border: none;
  border-radius: 8px;
  padding: 0 16px;
  height: 38px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
  white-space: nowrap;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
}
.btn-action:hover { background: #0369a1; }
.btn-success { background: #059669; }
.btn-success:hover { background: #047857; }
.btn-danger {
  background: #fef2f2;
  color: #ef4444;
  border: 1px solid #fecaca;
}
.btn-danger:hover {
  background: #fee2e2;
  color: #dc2626;
  border-color: #fca5a5;
}
.btn-secondary { background: var(--hover-bg); color: var(--text-main); border: 1px solid var(--border-color); }
.btn-secondary:hover { background: var(--border-color); }
.btn-purple { background: #f5f3ff; color: #7c3aed; border: 1px solid #ddd6fe; }
.btn-purple:hover { background: #ede9fe; color: #6d28d9; border-color: #c4b5fd; }

/* \u6570\u636E\u8868\u683C\u89C4\u8303 */
.table-container {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: 10px;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  width: 100%;
}
.table-container::-webkit-scrollbar {
  height: 6px;
}
.table-container::-webkit-scrollbar-track {
  background: var(--bg-input);
  border-radius: 4px;
}
.table-container::-webkit-scrollbar-thumb {
  background: var(--border-input);
  border-radius: 4px;
}
.data-table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
  font-size: 13px;
}
.data-table th {
  background: var(--bg-input);
  color: var(--text-muted);
  font-weight: 600;
  padding: 12px 16px;
  border-bottom: 1px solid var(--border-color);
  white-space: nowrap;
}
.data-table td {
  padding: 12px 16px;
  border-bottom: 1px solid var(--border-color);
  color: var(--text-main);
  vertical-align: middle;
}
.table-actions {
  display: inline-flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  white-space: nowrap;
  min-width: max-content;
}
.node-count-badge {
  background: var(--hover-bg);
  color: var(--code-color);
  padding: 4px 10px;
  border-radius: 12px;
  font-size: 11px;
  font-weight: 600;
  border: 1px solid var(--border-color);
  display: inline-block;
  white-space: nowrap;
}
.badge-limit {
  background: #fef2f2;
  color: #dc2626;
  border-color: #fca5a5;
}
.badge-unlimited {
  background: #f1f5f9;
  color: #475569;
  border-color: #cbd5e1;
}
.badge-success {
  background: #ecfdf5;
  color: #059669;
  border-color: #a7f3d0;
}
.badge-danger {
  background: #fef2f2;
  color: #dc2626;
  border-color: #fca5a5;
}
.badge-warning {
  background: #fffbeb;
  color: #d97706;
  border-color: #fde68a;
}

/* \u6279\u91CF\u64CD\u4F5C\u5DE5\u5177\u680F */
.batch-toolbar {
  display: none;
  align-items: center;
  justify-content: space-between;
  background: #f0f9ff;
  border: 1px solid #bae6fd;
  border-radius: 8px;
  padding: 10px 16px;
  margin-bottom: 14px;
  animation: fadeIn 0.2s ease;
}
.batch-toolbar.active {
  display: flex;
}
.batch-toolbar-info {
  font-size: 13px;
  font-weight: 600;
  color: #0369a1;
  display: flex;
  align-items: center;
  gap: 8px;
}
.batch-toolbar-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}
.checkbox-cell {
  width: 42px;
  text-align: center;
  padding: 12px 8px !important;
}
.table-checkbox {
  width: 16px;
  height: 16px;
  cursor: pointer;
  accent-color: #0284c7;
  vertical-align: middle;
}

/* \u65E5\u5FD7\u591A\u6761\u4EF6\u7B5B\u9009\u5DE5\u5177\u680F */
.logs-filter-toolbar {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: 8px;
  padding: 12px 14px;
  margin-bottom: 14px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.logs-filter-group {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  flex: 1;
}
.filter-input-wrap {
  position: relative;
  display: flex;
  align-items: center;
  min-width: 220px;
  flex: 1;
  max-width: 320px;
}
.filter-icon {
  position: absolute;
  left: 10px;
  font-size: 13px;
  color: var(--text-muted);
  pointer-events: none;
}
.filter-input {
  width: 100%;
  height: 34px;
  padding: 0 28px 0 30px;
  background: var(--bg-input);
  border: 1px solid var(--border-color);
  border-radius: 6px;
  font-size: 13px;
  color: var(--text-title);
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;
}
.filter-input:focus {
  border-color: #0284c7;
  box-shadow: 0 0 0 2px rgba(2, 132, 199, 0.15);
  background: var(--bg-card);
}
.filter-clear-btn {
  position: absolute;
  right: 8px;
  background: none;
  border: none;
  color: var(--text-muted);
  font-size: 12px;
  cursor: pointer;
  padding: 2px 4px;
  line-height: 1;
}
.filter-clear-btn:hover {
  color: var(--text-title);
}
.filter-select {
  height: 34px;
  padding: 0 10px;
  background: var(--bg-input);
  border: 1px solid var(--border-color);
  border-radius: 6px;
  font-size: 12px;
  color: var(--text-title);
  outline: none;
  cursor: pointer;
  transition: border-color 0.2s;
}
.filter-select:focus {
  border-color: #0284c7;
}
.filter-reset-btn {
  height: 34px;
  font-size: 12px;
  padding: 0 12px;
}
.logs-filter-summary {
  font-size: 12px;
  color: var(--text-muted);
  white-space: nowrap;
}
@media (max-width: 768px) {
  .logs-filter-group {
    width: 100%;
  }
  .filter-input-wrap {
    max-width: 100%;
    min-width: 100%;
  }
  .filter-select {
    flex: 1;
    min-width: 130px;
  }
  .logs-filter-summary {
    width: 100%;
    text-align: right;
  }
}

/* \u7EDF\u4E00\u5206\u9875\u63A7\u5236\u5668\u6837\u5F0F */
.table-pagination {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  background: var(--bg-input);
  border-top: 1px solid var(--border-color);
  font-size: 13px;
  color: var(--text-muted);
  gap: 12px;
  flex-wrap: wrap;
}
.pagination-info {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: var(--text-muted);
  font-weight: 500;
}
.pagination-controls {
  display: flex;
  align-items: center;
  gap: 6px;
}
.pagination-btn {
  background: var(--bg-card);
  border: 1px solid var(--border-input);
  color: var(--text-main);
  padding: 4px 12px;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
  min-width: 34px;
  height: 32px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
}
.pagination-btn:hover:not(:disabled) {
  background: var(--hover-bg);
  border-color: #0284c7;
  color: #0284c7;
}
.pagination-btn:disabled {
  opacity: 0.35;
  cursor: not-allowed;
  background: var(--bg-input);
  border-color: var(--border-color);
  color: var(--text-muted);
}
.pagination-btn.active {
  background: #0284c7 !important;
  border-color: #0284c7 !important;
  color: #ffffff !important;
  font-weight: 700;
  box-shadow: 0 2px 6px rgba(2, 132, 199, 0.35);
}
.pagination-select {
  background: var(--bg-input);
  border: 1px solid var(--border-input);
  color: var(--text-main);
  padding: 4px 10px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 500;
  height: 32px;
  outline: none;
  cursor: pointer;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
  transition: border-color 0.2s, box-shadow 0.2s;
}
.pagination-select:focus {
  border-color: #0284c7;
  box-shadow: 0 0 0 2px rgba(2, 132, 199, 0.15);
}

/* \u62BD\u5C49\u5F0F\u4FA7\u62C9\u5F39\u7A97\u6837\u5F0F (\u4ECE\u53F3\u8FB9\u63A8\u62C9\u6ED1\u51FA) */
.drawer-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
  z-index: 99;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.3s ease, visibility 0.3s ease;
  display: flex;
  justify-content: flex-end;
}
.drawer-overlay.active {
  opacity: 1;
  visibility: visible;
}
.drawer-content {
  background: var(--bg-drawer);
  border-left: 1px solid var(--border-color);
  width: 50%;
  min-width: 480px;
  max-width: 90vw;
  height: 100vh;
  box-shadow: -10px 0 30px var(--shadow-modal);
  display: flex;
  flex-direction: column;
  transform: translateX(100%);
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.25s ease;
  overflow-y: auto;
}
@media (max-width: 768px) {
  .drawer-content {
    width: 100%;
    min-width: 100%;
    max-width: 100%;
  }
}
.drawer-overlay.active .drawer-content {
  transform: translateX(0);
}
.drawer-header {
  padding: 20px 24px;
  border-bottom: 1px solid var(--border-color);
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.drawer-header h3 {
  font-size: 17px;
  font-weight: 700;
  color: var(--text-title);
}
.drawer-close {
  background: none;
  border: none;
  color: var(--text-muted);
  font-size: 22px;
  cursor: pointer;
  line-height: 1;
  transition: color 0.2s;
}
.drawer-close:hover { color: var(--text-title); }
.drawer-body {
  flex: 1;
  padding: 24px;
  overflow-y: auto;
}
.drawer-footer {
  padding: 16px 24px;
  border-top: 1px solid var(--border-color);
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  background: var(--bg-sidebar);
}
.form-field {
  margin-bottom: 20px;
}
.form-field label {
  display: block;
  font-size: 13px;
  color: var(--text-label);
  margin-bottom: 8px;
  font-weight: 500;
}
.form-field input {
  width: 100%;
  padding: 10px 14px;
  background: var(--bg-input);
  border: 1px solid var(--border-input);
  border-radius: 8px;
  color: var(--text-main);
  font-size: 14px;
  outline: none;
  transition: border-color 0.2s, background-color 0.25s ease;
}
.form-field input:focus { border-color: #0284c7; }

/* \u5168\u5C40\u81EA\u5B9A\u4E49 Toast \u6D88\u606F\u63D0\u793A */
.toast-container {
  position: fixed;
  top: 24px;
  right: 24px;
  z-index: 9999;
  display: flex;
  flex-direction: column;
  gap: 10px;
  pointer-events: none;
}
.toast-item {
  pointer-events: auto;
  min-width: 280px;
  max-width: 420px;
  background: var(--toast-bg);
  border: 1px solid var(--border-color);
  color: var(--toast-text);
  padding: 12px 18px;
  border-radius: 10px;
  font-size: 14px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.25);
  display: flex;
  align-items: center;
  gap: 12px;
  animation: slideInRight 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  transition: all 0.3s ease;
}
.toast-item.toast-success {
  background: #ecfdf5;
  color: #065f46;
  border-color: #a7f3d0;
}
.toast-item.toast-error {
  background: #fef2f2;
  color: #991b1b;
  border-color: #fecaca;
}
.toast-item.toast-info {
  background: #f0f9ff;
  color: #075985;
  border-color: #bae6fd;
}
@keyframes slideInRight {
  from { transform: translateX(120%); opacity: 0; }
  to { transform: translateX(0); opacity: 1; }
}
@keyframes fadeOutRight {
  from { transform: translateX(0); opacity: 1; }
  to { transform: translateX(120%); opacity: 0; }
}

/* \u5168\u5C40\u5168\u5C4F\u52A0\u8F7D\u906E\u7F69\u8499\u7248 (Loading Mask) */
.loading-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.65);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  z-index: 10000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.25s ease, visibility 0.25s ease;
  pointer-events: none;
}
.loading-overlay.active {
  opacity: 1;
  visibility: visible;
  pointer-events: auto;
}
.loading-box {
  background: var(--bg-dialog);
  border: 1px solid var(--border-color);
  padding: 26px 36px;
  border-radius: 14px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  box-shadow: 0 20px 45px var(--shadow-modal);
  transform: scale(0.92);
  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
  min-width: 240px;
}
.loading-overlay.active .loading-box {
  transform: scale(1);
}
.loading-spinner {
  width: 38px;
  height: 38px;
  border: 3px solid rgba(140, 140, 140, 0.2);
  border-top-color: var(--primary);
  border-radius: 50%;
  animation: loadingSpin 0.8s linear infinite;
}
@keyframes loadingSpin {
  to { transform: rotate(360deg); }
}
.loading-text {
  font-size: 14px;
  font-weight: 500;
  color: var(--text-title);
  letter-spacing: 0.5px;
  text-align: center;
}

/* \u5168\u5C40\u81EA\u5B9A\u4E49\u786E\u8BA4/\u5220\u9664/\u8B66\u544A\u5BF9\u8BDD\u6846 */
.dialog-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.55);
  backdrop-filter: blur(4px);
  z-index: 999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.2s ease, visibility 0.2s ease;
}
.dialog-overlay.active {
  opacity: 1;
  visibility: visible;
}
.dialog-box {
  background: var(--bg-dialog);
  border: 1px solid var(--border-color);
  border-radius: 14px;
  width: 100%;
  max-width: 440px;
  padding: 24px;
  box-shadow: 0 20px 40px var(--shadow-modal);
  transform: scale(0.92);
  transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.25s ease;
}
.dialog-overlay.active .dialog-box {
  transform: scale(1);
}
.dialog-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}
.dialog-icon {
  font-size: 24px;
  line-height: 1;
}
.dialog-title {
  font-size: 16px;
  font-weight: 700;
  color: var(--text-title);
}
.dialog-message {
  font-size: 14px;
  color: var(--text-muted);
  line-height: 1.6;
  margin-bottom: 22px;
}
.dialog-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}
.dialog-box-large {
  max-width: 680px;
}
.test-result-box {
  width: 100%;
  min-height: 220px;
  max-height: 380px;
  background: var(--bg-input);
  border: 1px solid var(--border-input);
  padding: 12px 14px;
  border-radius: 8px;
  color: var(--code-color);
  font-family: "JetBrains Mono", Menlo, Consolas, monospace;
  font-size: 12px;
  line-height: 1.6;
  overflow-y: auto;
  white-space: pre-wrap;
  word-break: break-all;
  user-select: text;
}

/* ========================================================= */
/* \u{1F4F1} \u54CD\u5E94\u5F0F\u65AD\u70B9\u9002\u914D\uFF1A\u5E73\u677F & \u624B\u673A\u7AEF\u4F18\u5316 (Pad & Mobile)      */
/* ========================================================= */
@media (max-width: 1080px) {
  .ip-management-grid {
    grid-template-columns: 1fr;
    gap: 16px;
    margin-bottom: 16px;
  }
}

@media (max-width: 900px) {
  body {
    position: relative;
  }
  .sidebar {
    position: fixed;
    top: 0;
    left: 0;
    bottom: 0;
    width: 260px;
    box-shadow: 10px 0 30px rgba(0, 0, 0, 0.2);
    transform: translateX(-100%);
  }
  .sidebar.active {
    transform: translateX(0);
  }
  .sidebar-close-btn {
    display: block;
  }
  .mobile-menu-btn {
    display: inline-flex;
  }
  .topbar {
    padding: 0 14px;
  }
  .topbar-title {
    font-size: 15px;
  }
  .content-area {
    padding: 14px;
  }
  .section-card {
    padding: 16px;
    margin-bottom: 16px;
  }
}

@media (max-width: 768px) {
  input[type="text"],
  input[type="password"],
  input[type="number"],
  textarea,
  select {
    font-size: 16px !important;
  }
}

@media (max-width: 640px) {
  .topbar {
    height: 56px;
  }
  .badge-status span:last-child {
    display: none;
  }
  .badge-status {
    padding: 4px 6px;
  }
  .copy-box {
    flex-direction: column;
    gap: 8px;
  }
  .copy-box .btn-action {
    width: 100%;
  }
  .section-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
  .section-header .btn-action {
    width: 100%;
  }
  .section-header-actions,
  .section-footer-actions {
    width: 100%;
    flex-direction: column;
    gap: 8px;
  }
  .section-header-actions .btn-action,
  .section-footer-actions .btn-action {
    width: 100%;
  }

  /* \u{1F4F1} \u79FB\u52A8\u7AEF\u8868\u683C\u6DF1\u5EA6\u8F6C\u6362\u4E3A\u539F\u751F App \u5361\u7247\u6D41\u89C6\u56FE (Card View) */
  .table-container {
    background: transparent !important;
    border: none !important;
    border-radius: 0 !important;
    overflow: visible !important;
  }
  .data-table {
    display: block !important;
    width: 100% !important;
  }
  .data-table thead {
    display: none !important; /* \u624B\u673A\u7AEF\u9690\u85CF\u8868\u683C\u8868\u5934 */
  }
  .data-table tbody {
    display: flex !important;
    flex-direction: column !important;
    gap: 12px !important;
    width: 100% !important;
  }
  
  /* \u7A7A\u6570\u636E\u5361\u7247\u72B6\u6001 */
  .data-table tbody tr:has(td[colspan]) {
    display: block !important;
    background: var(--bg-card);
    border: 1px dashed var(--border-color);
    border-radius: 12px;
    padding: 24px 16px;
    text-align: center;
  }
  .data-table tbody tr td[colspan] {
    display: block !important;
    padding: 0 !important;
    border: none !important;
    text-align: center !important;
  }

  /* \u{1F4E6} \u666E\u901A\u8BA2\u9605 & \u26A1 CF\u4F18\u9009\u8BA2\u9605 \u624B\u673A\u7AEF\u5361\u7247\u89C4\u8303 */
  .data-table tbody tr.plain-table-row,
  .data-table tbody tr.cf-table-row {
    display: flex !important;
    flex-direction: column !important;
    gap: 10px !important;
    background: var(--bg-card) !important;
    border: 1px solid var(--border-color) !important;
    border-radius: 12px !important;
    padding: 14px !important;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04) !important;
    position: relative !important;
  }
  .data-table tbody tr.plain-table-row td,
  .data-table tbody tr.cf-table-row td {
    display: flex !important;
    width: 100% !important;
    padding: 0 !important;
    border: none !important;
    background: transparent !important;
  }
  /* \u5361\u7247\u7B2C1\u884C\uFF1A\u590D\u9009\u6846 (\u7B2C1\u5217) \u4E0E \u8BA2\u9605\u540D\u79F0 (\u7B2C4\u5217) \u6C34\u5E73\u5BF9\u9F50 */
  .data-table tbody tr.plain-table-row td:nth-child(1),
  .data-table tbody tr.cf-table-row td:nth-child(1) {
    order: 1 !important;
    width: auto !important;
    display: inline-flex !important;
    align-items: center !important;
    margin-right: 8px !important;
  }
  .data-table tbody tr.plain-table-row td:nth-child(4),
  .data-table tbody tr.cf-table-row td:nth-child(4) {
    order: 1 !important;
    flex: 1 !important;
    font-size: 15px !important;
    font-weight: 700 !important;
    color: var(--text-title) !important;
    display: flex !important;
    align-items: center !important;
  }
  /* \u5361\u7247\u7B2C2\u884C\uFF1A\u8BBF\u95EE\u9650\u5236\u5FBD\u7AE0 (\u7B2C3\u5217) */
  .data-table tbody tr.plain-table-row td:nth-child(3),
  .data-table tbody tr.cf-table-row td:nth-child(3) {
    order: 2 !important;
  }
  /* \u5361\u7247\u7B2C3\u884C\uFF1A\u76F4\u8FDE\u8BA2\u9605\u94FE\u63A5\u8F93\u5165\u6846\u4E0E\u590D\u5236 (\u7B2C2\u5217) */
  .data-table tbody tr.plain-table-row td:nth-child(2),
  .data-table tbody tr.cf-table-row td:nth-child(2) {
    order: 3 !important;
    width: 100% !important;
  }
  .data-table .copy-box {
    display: flex !important;
    flex-direction: row !important;
    gap: 6px !important;
    width: 100% !important;
  }
  .data-table .copy-box .copy-input {
    flex: 1 !important;
    font-size: 12px !important;
    padding: 6px 10px !important;
    height: 34px !important;
    background: var(--bg-input) !important;
  }
  .data-table .copy-box .btn-action {
    width: auto !important;
    height: 34px !important;
    font-size: 12px !important;
    padding: 0 12px !important;
    flex-shrink: 0 !important;
  }
  /* \u5361\u7247\u7B2C4\u884C\uFF1A\u64CD\u4F5C\u680F (\u7B2C5\u5217) */
  .data-table tbody tr.plain-table-row td:nth-child(5),
  .data-table tbody tr.cf-table-row td:nth-child(5) {
    order: 4 !important;
    width: 100% !important;
    border-top: 1px solid var(--border-color) !important;
    padding-top: 10px !important;
    margin-top: 2px !important;
  }
  .data-table tbody tr.plain-table-row .table-actions,
  .data-table tbody tr.cf-table-row .table-actions {
    width: 100% !important;
    display: flex !important;
    gap: 8px !important;
    justify-content: flex-end !important;
  }
  .data-table tbody tr.plain-table-row .table-actions .btn-action,
  .data-table tbody tr.cf-table-row .table-actions .btn-action {
    flex: 1 !important;
    height: 34px !important;
    font-size: 12px !important;
    padding: 0 10px !important;
    justify-content: center !important;
  }

  /* \u{1F4CA} \u8BBF\u95EE\u65E5\u5FD7 \u624B\u673A\u7AEF\u5361\u7247\u89C4\u8303 */
  .data-table tbody tr.logs-table-row {
    display: flex !important;
    flex-direction: column !important;
    gap: 8px !important;
    background: var(--bg-card) !important;
    border: 1px solid var(--border-color) !important;
    border-radius: 12px !important;
    padding: 14px !important;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04) !important;
  }
  .data-table tbody tr.logs-table-row td {
    display: flex !important;
    width: 100% !important;
    padding: 0 !important;
    border: none !important;
    background: transparent !important;
  }
  /* \u7B2C\u4E00\u884C\uFF1A\u52FE\u9009\u6846(\u7B2C1\u5217)\u3001\u65F6\u95F4(\u7B2C2\u5217)\u4E0E\u72B6\u6001(\u7B2C4\u5217) */
  .data-table tbody tr.logs-table-row td:nth-child(1) {
    order: 1 !important;
    width: auto !important;
    display: inline-flex !important;
    align-items: center !important;
    margin-right: 6px !important;
  }
  .data-table tbody tr.logs-table-row td:nth-child(2) {
    order: 1 !important;
    flex: 1 !important;
    font-size: 12px !important;
    color: var(--text-muted) !important;
    align-items: center !important;
  }
  .data-table tbody tr.logs-table-row td:nth-child(4) {
    order: 1 !important;
    width: auto !important;
    display: flex !important;
    align-items: center !important;
  }
  /* \u7B2C\u4E8C\u884C\uFF1AIP \u4E0E \u5730\u7406\u4F4D\u7F6E (\u7B2C3\u5217) */
  .data-table tbody tr.logs-table-row td:nth-child(3) {
    order: 2 !important;
  }
  /* \u7B2C\u4E09\u884C\uFF1A\u8BF7\u6C42\u8DEF\u5F84\u4E0E\u7C7B\u578B (\u7B2C5\u5217) */
  .data-table tbody tr.logs-table-row td:nth-child(5) {
    order: 3 !important;
    background: var(--bg-input) !important;
    padding: 8px 10px !important;
    border-radius: 6px !important;
  }
  /* \u7B2C\u56DB\u884C\uFF1AUser-Agent (\u7B2C6\u5217) */
  .data-table tbody tr.logs-table-row td:nth-child(6) {
    order: 4 !important;
    font-size: 11px !important;
    color: var(--text-muted) !important;
    word-break: break-all !important;
    white-space: normal !important;
  }
  /* \u7B2C\u4E94\u884C\uFF1A\u5FEB\u6377\u64CD\u4F5C\u6309\u94AE\u7EC4 (\u7B2C7\u5217) */
  .data-table tbody tr.logs-table-row td:nth-child(7) {
    order: 5 !important;
    width: 100% !important;
    border-top: 1px solid var(--border-color) !important;
    padding-top: 10px !important;
    margin-top: 2px !important;
  }
  .data-table tbody tr.logs-table-row td:nth-child(7) > div {
    width: 100% !important;
    display: flex !important;
    gap: 8px !important;
  }
  .data-table tbody tr.logs-table-row td:nth-child(7) .btn-action {
    flex: 1 !important;
    height: 34px !important;
    font-size: 12px !important;
    justify-content: center !important;
  }

  /* \u{1F4F1} \u79FB\u52A8\u7AEF\u5206\u9875\u5668\u7D27\u51D1\u81EA\u9002\u5E94\u6392\u7248 */
  .table-pagination {
    padding: 12px 14px;
    background: var(--bg-card);
    border: 1px solid var(--border-color);
    border-radius: 12px;
    flex-direction: column;
    gap: 10px;
    align-items: center;
    margin-top: 12px;
  }
  .pagination-info {
    width: 100%;
    justify-content: space-between;
    font-size: 12px;
  }
  .pagination-select {
    font-size: 12px;
    padding: 4px 8px;
    height: 32px;
  }
  .pagination-controls {
    width: 100%;
    justify-content: center;
    gap: 4px;
    flex-wrap: wrap;
  }
  .pagination-btn {
    min-width: 32px;
    height: 32px;
    font-size: 12px;
    padding: 0 8px;
  }

  .drawer-header {
    padding: 16px 18px;
  }
  .drawer-body {
    padding: 16px 18px;
  }
  .drawer-footer {
    padding: 14px 18px;
    flex-wrap: wrap;
  }
  .drawer-footer .btn-action {
    flex: 1;
    min-width: 100px;
  }
  .toast-container {
    left: 16px;
    right: 16px;
    top: 16px;
  }
  .toast-item {
    min-width: unset;
    max-width: 100%;
  }
  .dialog-box {
    padding: 18px;
  }
}
`;var Ne=`
// \u9875\u9762\u5185\u5168\u5C40\u7EC4\u6570\u636E
const allGroupsData = JSON.parse(document.getElementById('data-plain-groups').textContent);
const allCfGroupsData = JSON.parse(document.getElementById('data-cf-groups').textContent);
const allSourcesData = JSON.parse(document.getElementById('data-sources').textContent);
const blockedIPsData = JSON.parse(document.getElementById('data-blocked-ips')?.textContent || '[]');
const whitelistIPsData = JSON.parse(document.getElementById('data-whitelist-ips')?.textContent || '[]');

// \u5168\u5C40\u62E6\u622A\u4E1A\u52A1 API \u8BF7\u6C42\uFF0C\u53EA\u8981\u6709 API \u8BF7\u6C42\u5E76\u6210\u529F\u54CD\u5E94\uFF0C\u81EA\u52A8\u91CD\u7F6E 10 \u5206\u949F\u5012\u8BA1\u65F6
const originalFetch = window.fetch;
window.fetch = async function(...args) {
  const response = await originalFetch.apply(this, args);
  if (response.ok && typeof args[0] === 'string' && args[0].startsWith('/api/')) {
    if (typeof resetSessionCountdown === 'function') {
      resetSessionCountdown();
    }
  }
  return response;
};

// ==========================================
// \u5168\u5C40\u7EDF\u4E00 UI \u5C01\u88C5\uFF1AToast \u63D0\u793A\u7CFB\u7EDF
// ==========================================
function showToast(message, type = 'info', duration = 2500) {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = 'toast-item toast-' + type;

  const icons = {
    success: '\u2705',
    error: '\u274C',
    info: '\u{1F4A1}'
  };

  toast.innerHTML = '<span>' + (icons[type] || '\u{1F4A1}') + '</span><span>' + message + '</span>';
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = 'fadeOutRight 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards';
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

// ==========================================
// \u5168\u5C40\u5168\u5C4F\u52A0\u8F7D\u8499\u7248\u906E\u7F69 (Loading Mask)
// ==========================================
function showLoading(text = '\u6B63\u5728\u5904\u7406\u4E2D\uFF0C\u8BF7\u7A0D\u5019...') {
  const overlay = document.getElementById('loading-overlay');
  const textEl = document.getElementById('loading-text');
  if (textEl) textEl.innerText = text;
  if (overlay) overlay.classList.add('active');
}

function hideLoading() {
  const overlay = document.getElementById('loading-overlay');
  if (overlay) overlay.classList.remove('active');
}

// ==========================================
// \u5168\u5C40\u7EDF\u4E00 UI \u5C01\u88C5\uFF1A\u786E\u8BA4/\u5220\u9664/\u8B66\u544A Dialog \u7CFB\u7EDF
// ==========================================
function showConfirmDialog({
  title = '\u786E\u8BA4\u64CD\u4F5C',
  message = '\u60A8\u786E\u5B9A\u8981\u7EE7\u7EED\u5417\uFF1F',
  icon = '\u26A0\uFE0F',
  confirmText = '\u786E\u8BA4',
  confirmType = 'danger'
}) {
  return new Promise((resolve) => {
    const dialog = document.getElementById('app-dialog');
    const titleEl = document.getElementById('dialog-title');
    const msgEl = document.getElementById('dialog-message');
    const iconEl = document.getElementById('dialog-icon');
    const confirmBtn = document.getElementById('dialog-btn-confirm');
    const cancelBtn = document.getElementById('dialog-btn-cancel');

    titleEl.innerText = title;
    msgEl.innerText = message;
    iconEl.innerText = icon;
    confirmBtn.innerText = confirmText;
    confirmBtn.className = 'btn-action btn-' + confirmType;

    dialog.classList.add('active');

    function cleanup() {
      dialog.classList.remove('active');
      confirmBtn.onclick = null;
      cancelBtn.onclick = null;
      dialog.onclick = null;
      window.removeEventListener('keydown', onKeyDown);
    }

    function onConfirm() {
      cleanup();
      resolve(true);
    }

    function onCancel() {
      cleanup();
      resolve(false);
    }

    function onKeyDown(e) {
      if (e.key === 'Escape') {
        onCancel();
      }
    }

    confirmBtn.onclick = onConfirm;
    cancelBtn.onclick = onCancel;
    dialog.onclick = function(e) {
      if (e.target === dialog) onCancel();
    };
    window.addEventListener('keydown', onKeyDown);
  });
}

function addCountryToInput(inputId, code) {
  const input = document.getElementById(inputId);
  if (!input) return;
  const parts = input.value.split(',').map(s => s.trim().toUpperCase()).filter(Boolean);
  if (!parts.includes(code.toUpperCase())) {
    parts.push(code.toUpperCase());
  }
  input.value = parts.join(', ');
}

async function testTelegramNotify() {
  const token = document.getElementById('cfg-tg-token').value.trim();
  const chatId = document.getElementById('cfg-tg-chat-id').value.trim();
  const apiHost = document.getElementById('cfg-tg-api-host').value.trim();

  if (!token || !chatId) {
    showToast('\u8BF7\u5148\u8F93\u5165 Bot Token \u548C Chat ID \u518D\u8FDB\u884C\u6D4B\u8BD5\uFF01', 'error');
    return;
  }

  showToast('\u6B63\u5728\u5411 Telegram \u53D1\u9001\u6D4B\u8BD5\u901A\u77E5...', 'info');

  try {
    const res = await fetch('/api/test-tg-notify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token, chatId, apiHost })
    });

    const result = await res.json();
    if (res.ok && result.success) {
      const chat = result.chat;
      const chatType = chat ? (chat.type || 'unknown') : 'unknown';
      const chatTitle = chat ? (chat.title || chat.username || (chat.first_name ? chat.first_name : '') || ('ID: ' + chatId)) : ('ID: ' + chatId);

      if (chatType === 'private') {
        showToast('\u26A0\uFE0F \u6D4B\u8BD5\u5DF2\u6210\u529F\u53D1\u9001\uFF0C\u4F46\u76EE\u6807\u662F\u3010\u4E2A\u4EBA\u79C1\u804A: ' + chatTitle + '\u3011\u800C\u975E\u7FA4\u7EC4\uFF01\u82E5\u8981\u63A8\u9001\u5230\u7FA4\u7EC4\uFF0C\u8BF7\u5C06 Bot \u62C9\u5165\u7FA4\uFF0C\u7FA4\u7EC4 ID \u5FC5\u987B\u4EE5 -100 \u5F00\u5934\uFF08\u4F8B\u5982 -1001234567890\uFF09\u3002', 'info', 7000);
      } else {
        showToast('\u{1F389} \u6D4B\u8BD5\u901A\u77E5\u5DF2\u6210\u529F\u9001\u8FBE\u7FA4\u7EC4\u3010' + chatTitle + '\u3011(' + chatType + ')\uFF01', 'success', 5000);
      }
    } else {
      showToast('\u53D1\u9001\u5931\u8D25: ' + (result.error || '\u672A\u77E5\u9519\u8BEF'), 'error', 6000);
    }
  } catch (err) {
    showToast('\u8BF7\u6C42\u5F02\u5E38: ' + err.message, 'error', 5000);
  }
}

async function saveTgConfig() {
  const enabled = document.getElementById('cfg-tg-enabled').checked;
  const token = document.getElementById('cfg-tg-token').value.trim();
  const chatId = document.getElementById('cfg-tg-chat-id').value.trim();
  const apiHost = document.getElementById('cfg-tg-api-host').value.trim();

  if (enabled && (!token || !chatId)) {
    showToast('\u542F\u7528\u901A\u77E5\u65F6\uFF0CBot Token \u4E0E Chat ID \u5747\u4E0D\u53EF\u4E3A\u7A7A\uFF01', 'error');
    return;
  }

  const res = await fetch('/api/tg-config', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ enabled, token, chatId, apiHost })
  });

  if (res.ok) {
    showToast('Telegram \u8BA2\u9605\u901A\u77E5\u914D\u7F6E\u4FDD\u5B58\u6210\u529F\uFF01', 'success');
    setTimeout(() => location.reload(), 600);
  } else {
    const err = await res.text();
    showToast('\u4FDD\u5B58\u5931\u8D25: ' + err, 'error');
  }
}

function randomGroupId() {
  document.getElementById('form-group-id').value = generateRandomString(12, 33).toLowerCase();
}

function updateNodeStats() {
  const textarea = document.getElementById('form-group-nodes');
  const val = textarea ? textarea.value : '';
  const charCount = val.length;
  const lines = val ? val.split('\\n').filter(l => l.trim().length > 0).length : 0;
  const statsEl = document.getElementById('node-stats-info');
  if (statsEl) {
    statsEl.innerText = charCount + ' \u4E2A\u5B57\u7B26 | ' + lines + ' \u884C';
  }
}

function openAddGroupModal() {
  document.getElementById('modal-group-title').innerText = '\u6DFB\u52A0\u65B0\u666E\u901A\u8BA2\u9605';
  randomGroupId();
  document.getElementById('form-group-name').value = '';
  document.getElementById('form-group-max-views').value = '';
  const countryEl = document.getElementById('form-group-allowed-countries');
  if (countryEl) countryEl.value = '';
  document.getElementById('form-group-nodes').value = '';
  updateNodeStats();
  document.getElementById('group-modal').classList.add('active');
}

function openEditGroupModal(id) {
  document.getElementById('modal-group-title').innerText = '\u7F16\u8F91\u666E\u901A\u8BA2\u9605';
  document.getElementById('form-group-id').value = id;
  const target = allGroupsData.find(g => g.id.toLowerCase() === String(id).toLowerCase());
  document.getElementById('form-group-name').value = target ? (target.name || '') : '';
  document.getElementById('form-group-max-views').value = (target && target.maxViews > 0) ? target.maxViews : '';
  const countryEl = document.getElementById('form-group-allowed-countries');
  if (countryEl) countryEl.value = (target && Array.isArray(target.allowedCountries)) ? target.allowedCountries.join(', ') : '';
  document.getElementById('form-group-nodes').value = target ? (target.nodes || '') : '';
  updateNodeStats();
  document.getElementById('group-modal').classList.add('active');
}

function closeGroupModal() {
  document.getElementById('group-modal').classList.remove('active');
}

function generateRandomString(minOrExact = 12, max = null) {
  const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let length;
  if (max === null) {
    length = minOrExact;
  } else {
    const minLen = Math.min(minOrExact, max);
    const maxLen = Math.max(minOrExact, max);
    if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
      const lengthBytes = new Uint8Array(1);
      crypto.getRandomValues(lengthBytes);
      length = minLen + (lengthBytes[0] % (maxLen - minLen + 1));
    } else {
      length = Math.floor(Math.random() * (maxLen - minLen + 1)) + minLen;
    }
  }
  let result = '';
  try {
    if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
      const randomValues = new Uint8Array(length);
      crypto.getRandomValues(randomValues);
      for (let i = 0; i < length; i++) {
        result += chars[randomValues[i] % chars.length];
      }
      return result;
    }
  } catch {}
  for (let i = 0; i < length; i++) {
    result += chars[Math.floor(Math.random() * chars.length)];
  }
  return result;
}

function randomToken() {
  document.getElementById('cfg-token').value = generateRandomString(12, 33);
}

function randomizeSecurityConfig() {
  randomToken();
}

async function saveSecurityConfig() {
  const token = document.getElementById('cfg-token').value.trim();
  const rawCountries = document.getElementById('cfg-allowed-countries') ? document.getElementById('cfg-allowed-countries').value.trim() : '';
  const allowedCountries = rawCountries ? rawCountries.split(',').map(c => c.trim().toUpperCase()).filter(Boolean) : [];
  const proxyClientOnly = document.getElementById('cfg-proxy-client-only') ? document.getElementById('cfg-proxy-client-only').checked : true;

  if (!token) {
    showToast('\u8BA2\u9605\u9274\u6743\u4EE4\u724C (TOKEN) \u4E0D\u80FD\u4E3A\u7A7A\uFF01', 'error');
    return;
  }

  if (!/^[a-zA-Z0-9]{12,33}$/.test(token)) {
    showToast('\u8BA2\u9605\u9274\u6743\u4EE4\u724C\u5FC5\u987B\u4E3A 12~33 \u4F4D\u5B57\u6BCD\u6216\u6570\u5B57 (a-zA-Z0-9)\uFF01', 'error');
    return;
  }

  const res = await fetch('/api/security-config', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ token, allowedCountries, proxyClientOnly })
  });

  if (res.ok) {
    showToast('\u8BA2\u9605\u5B89\u5168\u914D\u7F6E\u4FDD\u5B58\u6210\u529F\uFF01\u6240\u6709\u8BA2\u9605\u8BBF\u95EE\u7B56\u7565\u5DF2\u66F4\u65B0\u751F\u6548\u3002', 'success');
    setTimeout(() => location.reload(), 600);
  } else {
    const err = await res.text();
    showToast('\u4FDD\u5B58\u5931\u8D25: ' + err, 'error');
  }
}

// ==========================================
// \u9009\u9879\u5361\u8DEF\u7531\u4E0E\u72B6\u6001\u4FDD\u6301\u7CFB\u7EDF
// ==========================================
function toggleMobileSidebar(show) {
  const sidebar = document.getElementById('app-sidebar');
  const backdrop = document.getElementById('sidebar-backdrop');
  if (show === undefined) {
    show = !sidebar.classList.contains('active');
  }
  if (show) {
    sidebar.classList.add('active');
    backdrop.classList.add('active');
  } else {
    sidebar.classList.remove('active');
    backdrop.classList.remove('active');
  }
}

function switchTab(tabId, pushHash = true) {
  toggleMobileSidebar(false);
  const validTabs = ['custom-sub', 'cf-sub', 'access-logs', 'ip-whitelist', 'ip-blacklist', 'security-config', 'tg-config'];
  if (!validTabs.includes(tabId)) {
    tabId = 'custom-sub';
  }

  document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));

  const navEl = document.getElementById('nav-item-' + tabId);
  if (navEl) navEl.classList.add('active');

  const targetTab = document.getElementById('tab-' + tabId);
  if (targetTab) {
    targetTab.classList.add('active');
  }

  const titles = {
    'custom-sub': '\u{1F4E6} \u666E\u901A\u8BA2\u9605\u7BA1\u7406',
    'cf-sub': '\u26A1 CF \u4F18\u9009\u8BA2\u9605\u7BA1\u7406',
    'access-logs': '\u{1F4CA} \u5BA2\u6237\u7AEF\u8BBF\u95EE\u5B9E\u65F6\u65E5\u5FD7',
    'ip-whitelist': '\u2728 IP \u8BBF\u95EE\u767D\u540D\u5355\u7BA1\u7406',
    'ip-blacklist': '\u{1F6E1}\uFE0F IP \u8BBF\u95EE\u9ED1\u540D\u5355\u7BA1\u7406',
    'security-config': '\u{1F511} \u8BA2\u9605\u5B89\u5168\u914D\u7F6E (\u5168\u5C40)',
    'tg-config': '\u2708\uFE0F TG \u8BA2\u9605\u901A\u77E5 (\u5168\u5C40)'
  };
  const titleEl = document.getElementById('page-title');
  if (titleEl) {
    titleEl.innerText = titles[tabId] || '\u63A7\u5236\u53F0';
  }

  localStorage.setItem('active_dashboard_tab', tabId);

  // \u5207\u6362 Tab \u65F6\u81EA\u52A8\u5237\u65B0\u5BF9\u5E94\u8868\u683C\u5206\u9875\u5668
  const tabPaginatorMap = {
    'custom-sub': 'plain-table-row',
    'cf-sub': 'cf-table-row',
    'access-logs': 'logs-table-row',
    'ip-whitelist': 'whitelist-table-row',
    'ip-blacklist': 'blacklist-table-row'
  };
  const activeRowClass = tabPaginatorMap[tabId];
  if (activeRowClass && window._paginators && window._paginators[activeRowClass]) {
    window._paginators[activeRowClass].render();
  }

  if (pushHash && window.location.hash !== '#' + tabId) {
    history.replaceState(null, '', '#' + tabId);
  }
}

function initActiveTab() {
  const hash = window.location.hash ? window.location.hash.replace('#', '') : '';
  const savedTab = localStorage.getItem('active_dashboard_tab') || 'custom-sub';
  const validTabs = ['custom-sub', 'cf-sub', 'access-logs', 'ip-whitelist', 'ip-blacklist', 'security-config', 'tg-config'];
  const targetTab = validTabs.includes(hash) ? hash : (validTabs.includes(savedTab) ? savedTab : 'custom-sub');
  switchTab(targetTab, true);
}

window.addEventListener('hashchange', () => {
  const hash = window.location.hash ? window.location.hash.replace('#', '') : '';
  const validTabs = ['custom-sub', 'cf-sub', 'access-logs', 'ip-whitelist', 'ip-blacklist', 'security-config', 'tg-config'];
  if (validTabs.includes(hash)) {
    switchTab(hash, false);
  }
});

// \u4ECE\u6D4F\u89C8\u5668\u540E\u9000/\u524D\u8FDB\u7F13\u5B58 (BFCache) \u6062\u590D\u65F6\u5F3A\u5236\u91CD\u8F7D\uFF1A\u767B\u51FA\u540E\u8FD4\u56DE\u4E0D\u4F1A\u770B\u5230\u9648\u65E7\u7684\u5DF2\u767B\u5F55\u9875\u9762
window.addEventListener('pageshow', function (e) { if (e.persisted) location.reload(); });

initActiveTab();

async function pasteClipboard(id) {
  try {
    const text = await navigator.clipboard.readText();
    if (text) {
      document.getElementById(id).value = text.trim();
      updateNodeStats();
      if (typeof updateCfFixedHostsStats === 'function') updateCfFixedHostsStats();
      showToast('\u5DF2\u6210\u529F\u7C98\u8D34\u526A\u8D34\u677F\u5185\u5BB9\uFF01', 'success');
    } else {
      showToast('\u526A\u8D34\u677F\u4E3A\u7A7A\uFF01', 'info');
    }
  } catch (err) {
    showToast('\u65E0\u6CD5\u8BFB\u53D6\u526A\u8D34\u677F\uFF0C\u8BF7\u76F4\u63A5\u5728\u8F93\u5165\u6846\u4E2D\u4F7F\u7528\u5FEB\u6377\u952E\u7C98\u8D34\uFF01', 'error');
  }
}

async function clearInput(id) {
  const confirmed = await showConfirmDialog({
    title: '\u6E05\u7A7A\u786E\u8BA4',
    message: '\u786E\u5B9A\u8981\u6E05\u7A7A\u8F93\u5165\u6846\u5185\u7684\u5168\u90E8\u5185\u5BB9\u5417\uFF1F\u6B64\u64CD\u4F5C\u65E0\u6CD5\u64A4\u9500\u3002',
    icon: '\u{1F5D1}\uFE0F',
    confirmText: '\u786E\u8BA4\u6E05\u7A7A',
    confirmType: 'danger'
  });
  if (confirmed) {
    document.getElementById(id).value = '';
    updateNodeStats();
    if (typeof updateCfFixedHostsStats === 'function') updateCfFixedHostsStats();
    showToast('\u5DF2\u6E05\u7A7A\u5185\u5BB9', 'info');
  }
}

async function submitGroupForm(e) {
  e.preventDefault();
  let id = document.getElementById('form-group-id').value.trim();
  if (!id) {
    id = generateRandomString(12, 33).toLowerCase();
    document.getElementById('form-group-id').value = id;
  } else {
    id = id.toLowerCase();
  }

  const name = document.getElementById('form-group-name').value.trim();
  if (!name) {
    showToast('\u8BF7\u8F93\u5165\u8BA2\u9605\u540D\u79F0\uFF01', 'error');
    return;
  }
  if (name.length > 30) {
    showToast('\u8BA2\u9605\u540D\u79F0/\u5907\u6CE8\u4E0D\u80FD\u8D85\u8FC730\u4E2A\u5B57\uFF01', 'error');
    return;
  }

  const maxViewsRaw = document.getElementById('form-group-max-views').value.trim();
  let maxViews = 0;
  if (maxViewsRaw) {
    const val = parseInt(maxViewsRaw, 10);
    if (isNaN(val) || val < 0 || val > 999) {
      showToast('\u6700\u5927\u8BBF\u95EE\u6B21\u6570\u5FC5\u987B\u5728 0 ~ 999 \u4E4B\u95F4\uFF01', 'error');
      return;
    }
    maxViews = val;
  }

  const rawNodes = document.getElementById('form-group-nodes').value.trim();
  if (!rawNodes) {
    showToast('\u8BF7\u81F3\u5C11\u8F93\u5165\u6216\u7C98\u8D34\u4E00\u4E2A\u8282\u70B9\u94FE\u63A5\uFF01', 'error');
    return;
  }
  const nodes = rawNodes.replace(/\\r\\n|\\r/g, '\\n').split('\\n').map(n => n.trim()).filter(n => n.length > 0);
  if (nodes.length === 0) {
    showToast('\u672A\u80FD\u8BC6\u522B\u5230\u6709\u6548\u7684\u8282\u70B9\u5185\u5BB9\uFF0C\u8BF7\u786E\u8BA4\u8282\u70B9\u683C\u5F0F\uFF01', 'error');
    return;
  }

  // \u6821\u9A8C\u8282\u70B9\u6709\u6548\u6027\uFF1A\u81F3\u5C11\u5E94\u5305\u542B\u4E00\u4E2A\u652F\u6301\u7684\u534F\u8BAE\u94FE\u63A5\u6216 Base64 \u8BA2\u9605\u6587\u672C
  const validProtocolRegex = /^(vless|vmess|ss|ssr|trojan|tuic|hysteria|hysteria2|hy2|wireguard|wg|socks|socks5):\\/\\//i;
  const isBase64Block = rawNodes.length > 20 && /^[A-Za-z0-9+\\/=\\r\\n\\s]+$/.test(rawNodes) && !rawNodes.includes('://');
  const hasValidProtocolNode = nodes.some(n => validProtocolRegex.test(n) || n.toLowerCase().startsWith('vless='));
  if (!hasValidProtocolNode && !isBase64Block) {
    showToast('\u672A\u80FD\u8BC6\u522B\u5230\u6709\u6548\u7684\u8282\u70B9\u94FE\u63A5\uFF0C\u8BF7\u786E\u8BA4\u5305\u542B vless://\u3001vmess://\u3001ss:// \u7B49\u5408\u6CD5\u534F\u8BAE\u8282\u70B9\u6216 Base64 \u6587\u672C\uFF01', 'error');
    return;
  }

  const rawCountries = document.getElementById('form-group-allowed-countries') ? document.getElementById('form-group-allowed-countries').value.trim() : '';
  const allowedCountries = rawCountries ? rawCountries.split(',').map(c => c.trim().toUpperCase()).filter(c => /^[A-Z]{2}$/.test(c)) : [];

  try {
    const res = await fetch('/api/custom-groups', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, name, maxViews, nodes, allowedCountries })
    });

    if (res.ok) {
      showToast('\u666E\u901A\u8BA2\u9605\u3010' + name + '\u3011\u4FDD\u5B58\u6210\u529F\uFF01', 'success');
      setTimeout(() => {
        window.location.hash = '#custom-sub';
        location.reload();
      }, 600);
    } else if (res.status === 401) {
      showToast('\u767B\u5F55\u4F1A\u8BDD\u5DF2\u8D85\u65F6\uFF0C\u8BF7\u91CD\u65B0\u767B\u5F55\uFF01', 'error');
      setTimeout(() => location.href = '/login', 1200);
    } else {
      let errMsg = '\u4FDD\u5B58\u5931\u8D25';
      try {
        const data = await res.json();
        errMsg = data.error || data.message || JSON.stringify(data);
      } catch {
        errMsg = await res.text();
      }
      showToast('\u4FDD\u5B58\u5931\u8D25: ' + errMsg, 'error');
    }
  } catch (err) {
    showToast('\u7F51\u7EDC\u8BF7\u6C42\u5F02\u5E38: ' + (err.message || '\u8BF7\u68C0\u67E5\u7F51\u7EDC'), 'error');
  }
}

async function deleteGroup(id) {
  if (!id) {
    showToast('\u672A\u80FD\u83B7\u53D6\u5230\u8BA2\u9605 ID\uFF0C\u8BF7\u5237\u65B0\u9875\u9762\u91CD\u8BD5\uFF01', 'error');
    return;
  }
  const cleanId = String(id).trim();
  const target = allGroupsData.find(g => g.id.toLowerCase() === cleanId.toLowerCase());
  const name = target ? target.name : cleanId;

  const confirmed = await showConfirmDialog({
    title: '\u5220\u9664\u666E\u901A\u8BA2\u9605',
    message: '\u786E\u5B9A\u8981\u5220\u9664\u666E\u901A\u8BA2\u9605\u3010' + name + '\u3011(ID: ' + cleanId + ') \u5417\uFF1F\u5220\u9664\u540E\u76F8\u5173\u5BA2\u6237\u7AEF\u5C06\u65E0\u6CD5\u7EE7\u7EED\u62C9\u53D6\u8282\u70B9\uFF01',
    icon: '\u{1F5D1}\uFE0F',
    confirmText: '\u786E\u8BA4\u5220\u9664',
    confirmType: 'danger'
  });

  if (!confirmed) return;

  try {
    let res = await fetch('/api/custom-groups/' + encodeURIComponent(cleanId), { method: 'DELETE' });
    if (!res.ok && res.status !== 401) {
      // \u5BB9\u9519\u964D\u7EA7\uFF1A\u82E5\u6D4F\u89C8\u5668\u6216\u4EE3\u7406\u62E6\u622A DELETE \u8C13\u8BCD\uFF0C\u6539\u7528 POST \u6279\u91CF\u5220\u9664
      res = await fetch('/api/custom-groups/batch-delete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ids: [cleanId] })
      });
    }

    if (res.ok) {
      showToast('\u666E\u901A\u8BA2\u9605\u3010' + name + '\u3011\u5DF2\u6210\u529F\u5220\u9664\uFF01', 'success');
      setTimeout(() => {
        window.location.hash = '#custom-sub';
        location.reload();
      }, 500);
    } else if (res.status === 401) {
      showToast('\u767B\u5F55\u4F1A\u8BDD\u5DF2\u8D85\u65F6\uFF0C\u8BF7\u91CD\u65B0\u767B\u5F55\uFF01', 'error');
      setTimeout(() => location.href = '/login', 1200);
    } else {
      let errMsg = '\u5220\u9664\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5';
      try {
        const data = await res.json();
        errMsg = data.error || data.message || errMsg;
      } catch {}
      showToast(errMsg, 'error');
    }
  } catch (err) {
    showToast('\u7F51\u7EDC\u8BF7\u6C42\u5F02\u5E38: ' + err.message, 'error');
  }
}

// ==========================================
// CF \u4F18\u9009\u8BA2\u9605\u7EC4\u6A21\u6001\u7A97\u53E3\u53CA\u63D0\u4EA4\u7BA1\u7406
// ==========================================
function updateCfFixedHostsStats() {
  const textarea = document.getElementById('form-cf-group-fixed-hosts');
  const statsEl = document.getElementById('cf-fixed-hosts-stats');
  if (!textarea || !statsEl) return;
  const val = textarea.value || '';
  const charCount = val.length;
  const lines = val ? val.split('\\n').map(l => l.trim()).filter(l => l && !l.startsWith('#') && !l.startsWith('//') && !l.startsWith(';')).length : 0;
  statsEl.innerText = charCount + ' \u4E2A\u5B57\u7B26 | ' + lines + ' \u884C';
}

function toggleCfApiSourcesState() {
  const useApiEl = document.getElementById('form-cf-group-use-api');
  const sourcesEl = document.getElementById('global-sources-text');
  const hintEl = document.getElementById('cf-api-sources-hint');
  if (!useApiEl || !sourcesEl) return;
  const enabled = useApiEl.checked;
  sourcesEl.style.opacity = enabled ? '1' : '0.5';
  if (hintEl) {
    hintEl.innerHTML = enabled
      ? '<span>\u{1F4A1} \u4E00\u884C\u4E00\u4E2A\u63A5\u53E3\u6E90\uFF08\u683C\u5F0F\uFF1A<code>\u540D\u79F0,URL</code> \u6216\u5355\u7EAF <code>URL</code>\uFF0C\u4E5F\u652F\u6301\u76F4\u63A5\u586B\u5199 IP/\u57DF\u540D\uFF09\u3002\u5982\u53EA\u9700\u4E0A\u65B9\u56FA\u5B9A IP/\u57DF\u540D\uFF0C\u53EF\u53D6\u6D88\u52FE\u9009\u201C\u542F\u7528 API \u63A5\u53E3\u6E90\u62C9\u53D6\u201D</span>'
      : '<span style="color: #7e22ce; font-weight: 600;">\u{1F3AF} \u5F53\u524D\u5DF2\u5173\u95ED API \u62C9\u53D6\uFF1A\u4EC5\u4F7F\u7528\u4E0A\u65B9\u201C\u56FA\u5B9A\u4F18\u9009 IP / \u57DF\u540D\u201D\u751F\u6210\u8282\u70B9\uFF0C\u4E0D\u8BF7\u6C42\u5916\u90E8\u63A5\u53E3\u3002</span>';
  }
}

function isValidDomainOrHostToken(rawToken) {
  if (!rawToken || typeof rawToken !== 'string') return false;
  let clean = rawToken.trim();
  if (!clean || /^https?:\\/\\//i.test(clean) || clean.includes('://')) return false;
  // \u53BB\u9664\u7AEF\u53E3\uFF08IPv6 [::]:port \u6216 host:port\uFF09
  if (clean.startsWith('[')) {
    const m = clean.match(/^\\[([^\\]]+)\\](?::(\\d+))?$/);
    if (!m) return false;
    if (m[2] && (parseInt(m[2], 10) <= 0 || parseInt(m[2], 10) > 65535)) return false;
    clean = m[1];
  } else if (!clean.includes(':') || (clean.match(/:/g) || []).length === 1) {
    const colonIdx = clean.lastIndexOf(':');
    if (colonIdx !== -1) {
      const portStr = clean.slice(colonIdx + 1);
      if (!/^\\d+$/.test(portStr) || parseInt(portStr, 10) <= 0 || parseInt(portStr, 10) > 65535) return false;
      clean = clean.slice(0, colonIdx);
    }
  }
  if (isValidIPOrCIDR(clean)) return true;
  if (clean.length > 253 || !clean.includes('.')) return false;
  const labels = clean.split('.');
  if (labels.some(l => !l || l.length > 63 || !/^[a-zA-Z0-9]([a-zA-Z0-9-]*[a-zA-Z0-9])?$/.test(l))) return false;
  if (/^\\d+$/.test(labels[labels.length - 1])) return false;
  return true;
}

function formatSourceLine(s) {
  if (!s) return '';
  if (s.content) {
    return s.name ? (s.name + ',' + s.content) : s.content;
  }
  return (s.name && !s.name.startsWith('\u6E90-') && !s.name.startsWith('\u4F18\u9009\u6E90')) ? (s.name + ',' + s.url) : (s.url || '');
}

function parseGlobalSourcesText(rawText, isTestMode = false, referenceSources = allSourcesData) {
  const rawLines = rawText.replace(/\\r\\n|\\r/g, '\\n').split('\\n').map(l => l.trim()).filter(Boolean);
  const expandedLines = [];
  for (const l of rawLines) {
    const urlMatches = l.match(/https?:\\/\\/[^\\s]+/gi);
    if (urlMatches && urlMatches.length > 1 && !l.includes(',')) {
      urlMatches.forEach(u => expandedLines.push(u));
    } else {
      expandedLines.push(l);
    }
  }

  const parsedSources = [];
  let counter = 1;

  for (const line of expandedLines) {
    if (line.startsWith('#') || line.startsWith('//') || line.startsWith(';')) continue;
    let srcName = '';
    let srcTarget = '';

    if (line.includes(',')) {
      const parts = line.split(',');
      // \u517C\u5BB9 IP,\u7AEF\u53E3,\u5907\u6CE8 \u683C\u5F0F
      if (parts.length >= 2 && /^\\d+$/.test(parts[1].trim()) && isValidDomainOrHostToken(parts[0].trim())) {
        srcTarget = line;
      } else {
        srcName = parts[0].trim();
        srcTarget = parts.slice(1).join(',').trim();
      }
    } else {
      srcTarget = line.trim();
    }

    if (srcTarget.startsWith('http://') || srcTarget.startsWith('https://')) {
      let srcId = isTestMode ? ('test_src_' + counter) : '';
      if (!isTestMode) {
        const existing = (referenceSources || []).find(s => s && s.url === srcTarget);
        if (existing) {
          srcId = existing.id;
          if (!srcName) srcName = existing.name;
        } else {
          srcId = 'src_' + counter + '_' + generateRandomString(6).toLowerCase();
        }
      }
      if (!srcName) {
        if (srcTarget.includes('ips-v4')) srcName = 'Cloudflare IPv4';
        else if (srcTarget.includes('ips-v6')) srcName = 'Cloudflare IPv6';
        else if (srcTarget.includes('client/v4/ips')) srcName = 'Cloudflare \u5B98\u65B9 IP';
        else if (srcTarget.includes('ipdb.api.030101.xyz')) {
          if (srcTarget.includes('bestproxy')) srcName = 'IPDB \u4F18\u8D28\u53CD\u4EE3';
          else if (srcTarget.includes('cfv4')) srcName = 'IPDB CFv4\u53CD\u4EE3';
          else srcName = 'IPDB \u4F18\u9009 IP';
        } else if (srcTarget.includes('wetest.vip')) {
          srcName = 'Wetest \u4F18\u9009 IP';
        } else srcName = '\u4F18\u9009\u6E90 ' + counter;
      }
      parsedSources.push({
        id: srcId.toLowerCase(),
        name: srcName || ('\u4F18\u9009\u6E90 ' + counter),
        url: srcTarget,
        enabled: true
      });
      counter++;
    } else {
      // \u68C0\u67E5\u662F\u5426\u4E3A\u76F4\u63A5\u586B\u5199\u7684\u56FA\u5B9A IP / CIDR / \u57DF\u540D\uFF08\u652F\u6301 #\u5907\u6CE8\u3001\u9017\u53F7/\u7A7A\u683C\u5206\u9694\u7AEF\u53E3\uFF09
      const hostOnly = srcTarget.split('#')[0].split(',')[0].trim().split(/\\s+/)[0].trim();
      if (isValidDomainOrHostToken(hostOnly)) {
        const srcId = isTestMode
          ? ('test_fixed_' + counter)
          : ('src_fixed_' + counter + '_' + generateRandomString(6).toLowerCase());
        parsedSources.push({
          id: srcId.toLowerCase(),
          name: srcName || '',
          content: srcTarget,
          enabled: true
        });
        counter++;
      }
    }
  }

  return parsedSources;
}

function openAddCfGroupModal() {
  document.getElementById('modal-cf-group-title').innerText = '\u6DFB\u52A0\u65B0 CF \u4F18\u9009\u8BA2\u9605';
  document.getElementById('form-cf-group-id').value = generateRandomString(12, 33).toLowerCase();
  document.getElementById('form-cf-group-name').value = '';
  document.getElementById('form-cf-group-max-views').value = '';
  const countryEl = document.getElementById('form-cf-group-allowed-countries');
  if (countryEl) countryEl.value = '';
  document.getElementById('form-cf-group-base').value = '';
  const fixedHostsEl = document.getElementById('form-cf-group-fixed-hosts');
  if (fixedHostsEl) fixedHostsEl.value = '';
  const useApiEl = document.getElementById('form-cf-group-use-api');
  if (useApiEl) useApiEl.checked = true;
  const sourcesTextEl = document.getElementById('global-sources-text');
  if (sourcesTextEl) {
    sourcesTextEl.value = allSourcesData.map(formatSourceLine).filter(Boolean).join('\\n');
  }
  toggleCfApiSourcesState();
  updateCfFixedHostsStats();
  document.getElementById('cf-group-modal').classList.add('active');
}

function openEditCfGroupModal(id) {
  document.getElementById('modal-cf-group-title').innerText = '\u7F16\u8F91 CF \u4F18\u9009\u8BA2\u9605';
  document.getElementById('form-cf-group-id').value = id;
  const target = allCfGroupsData.find(g => g.id.toLowerCase() === String(id).toLowerCase());
  document.getElementById('form-cf-group-name').value = target ? (target.name || '') : '';
  document.getElementById('form-cf-group-max-views').value = (target && target.maxViews > 0) ? target.maxViews : '';
  const countryEl = document.getElementById('form-cf-group-allowed-countries');
  if (countryEl) countryEl.value = (target && Array.isArray(target.allowedCountries)) ? target.allowedCountries.join(', ') : '';
  document.getElementById('form-cf-group-base').value = target ? (target.baseVless || '') : '';
  const fixedHostsEl = document.getElementById('form-cf-group-fixed-hosts');
  if (fixedHostsEl) fixedHostsEl.value = target ? (target.fixedHosts || '') : '';
  const useApiEl = document.getElementById('form-cf-group-use-api');
  if (useApiEl) useApiEl.checked = target ? (target.useApiSources !== false) : true;
  
  const sourcesTextEl = document.getElementById('global-sources-text');
  if (sourcesTextEl) {
    let groupSourcesToDisplay = allSourcesData;
    if (target && Array.isArray(target.sources) && target.sources.length > 0) {
      if (typeof target.sources[0] === 'object') {
        groupSourcesToDisplay = target.sources;
      } else {
        const targetIds = target.sources.map(sid => String(sid).toLowerCase());
        const matched = allSourcesData.filter(s => s && s.id && targetIds.includes(String(s.id).toLowerCase()));
        if (matched.length > 0) groupSourcesToDisplay = matched;
      }
    }
    sourcesTextEl.value = groupSourcesToDisplay.map(formatSourceLine).filter(Boolean).join('\\n');
  }
  toggleCfApiSourcesState();
  updateCfFixedHostsStats();
  document.getElementById('cf-group-modal').classList.add('active');
}

function closeCfGroupModal() {
  document.getElementById('cf-group-modal').classList.remove('active');
}

async function submitCfGroupForm(e) {
  e.preventDefault();
  let id = document.getElementById('form-cf-group-id').value.trim();
  if (!id) {
    id = generateRandomString(12, 33).toLowerCase();
    document.getElementById('form-cf-group-id').value = id;
  } else {
    id = id.toLowerCase();
  }

  const name = document.getElementById('form-cf-group-name').value.trim();
  if (!name) {
    showToast('\u8BF7\u8F93\u5165\u4F18\u9009\u8BA2\u9605\u540D\u79F0\uFF01', 'error');
    return;
  }
  if (name.length > 30) {
    showToast('\u8BA2\u9605\u540D\u79F0/\u5907\u6CE8\u4E0D\u80FD\u8D85\u8FC730\u4E2A\u5B57\uFF01', 'error');
    return;
  }

  const maxViewsRaw = document.getElementById('form-cf-group-max-views').value.trim();
  let maxViews = 0;
  if (maxViewsRaw) {
    const val = parseInt(maxViewsRaw, 10);
    if (isNaN(val) || val < 0 || val > 999) {
      showToast('\u6700\u5927\u8BBF\u95EE\u6B21\u6570\u5FC5\u987B\u5728 0 ~ 999 \u4E4B\u95F4\uFF01', 'error');
      return;
    }
    maxViews = val;
  }

  const baseVless = document.getElementById('form-cf-group-base').value.trim();
  if (baseVless) {
    const isVless = baseVless.toLowerCase().startsWith('vless://') || baseVless.toLowerCase().startsWith('vless=');
    const isBase64 = /^[A-Za-z0-9+\\/=\\s]+$/.test(baseVless) && baseVless.length > 20;
    if (!isVless && !isBase64) {
      showToast('\u57FA\u7840\u6A21\u677F\u8282\u70B9\u683C\u5F0F\u4E0D\u6B63\u786E\uFF0C\u5FC5\u987B\u4E3A\u6709\u6548\u7684 vless:// \u8282\u70B9\u94FE\u63A5\uFF08\u6216 Base64 \u7F16\u7801\uFF09\uFF01', 'error');
      return;
    }
  }

  const fixedHostsEl = document.getElementById('form-cf-group-fixed-hosts');
  const fixedHosts = fixedHostsEl ? fixedHostsEl.value.trim() : '';
  const useApiEl = document.getElementById('form-cf-group-use-api');
  const useApiSources = useApiEl ? useApiEl.checked : true;

  // 1. \u89E3\u6790\u5F53\u524D\u8BA2\u9605\u7EC4\u72EC\u7ACB\u7684\u4F18\u9009\u63A5\u53E3\u6E90\uFF08\u4EC5\u4FDD\u5B58\u5728\u5F53\u524D\u8BA2\u9605\u7EC4\u4E2D\uFF0C\u4E0D\u5F71\u54CD\u5176\u4ED6\u8BA2\u9605\u7EC4\uFF09
  const existingGroup = allCfGroupsData.find(g => g.id.toLowerCase() === id.toLowerCase());
  const referenceSources = (existingGroup && Array.isArray(existingGroup.sources) && existingGroup.sources.length > 0 && typeof existingGroup.sources[0] === 'object')
    ? existingGroup.sources
    : allSourcesData;

  const sourcesTextEl = document.getElementById('global-sources-text');
  const rawSourcesText = sourcesTextEl ? sourcesTextEl.value.trim() : '';
  let groupSources = [];
  if (rawSourcesText) {
    groupSources = parseGlobalSourcesText(rawSourcesText, false, referenceSources);
    if (useApiSources && groupSources.length === 0) {
      showToast('\u4F18\u9009\u6E90\u914D\u7F6E\u4E2D\u672A\u8BC6\u522B\u5230\u6709\u6548\u7684\u63A5\u53E3 URL \u6216 IP/\u57DF\u540D\uFF01', 'error');
      return;
    }
  }

  let effectiveUseApi = useApiSources;
  if (effectiveUseApi && groupSources.length === 0) {
    if (!fixedHosts) {
      showToast('\u8BF7\u81F3\u5C11\u586B\u5199\u56FA\u5B9A\u4F18\u9009 IP/\u57DF\u540D\uFF0C\u6216\u5728\u4F18\u9009\u63A5\u53E3\u6E90\u914D\u7F6E\u4E2D\u8F93\u5165\u81F3\u5C11\u4E00\u4E2A\u6709\u6548\u7684 API \u5730\u5740\uFF01', 'error');
      return;
    }
    // \u5DF2\u6E05\u7A7A API \u6E90\u6846\u4E14\u586B\u5199\u4E86\u56FA\u5B9A IP/\u57DF\u540D\u65F6\uFF0C\u81EA\u52A8\u5173\u95ED API \u62C9\u53D6\u907F\u514D\u56DE\u9000\u5230\u9ED8\u8BA4\u5168\u5C40\u6E90
    effectiveUseApi = false;
  }

  if (!effectiveUseApi && !fixedHosts) {
    showToast('\u5DF2\u5173\u95ED API \u63A5\u53E3\u6E90\u62C9\u53D6\uFF0C\u8BF7\u81F3\u5C11\u586B\u5199\u4E00\u4E2A\u56FA\u5B9A\u4F18\u9009 IP \u6216\u57DF\u540D\uFF01', 'error');
    return;
  }

  // 2. \u4FDD\u5B58 CF \u4F18\u9009\u8BA2\u9605\uFF08\u72EC\u7ACB\u5B58\u50A8\u8BE5\u5206\u7EC4\u7684 sources\uFF09
  const rawCountries = document.getElementById('form-cf-group-allowed-countries') ? document.getElementById('form-cf-group-allowed-countries').value.trim() : '';
  const allowedCountries = rawCountries ? rawCountries.split(',').map(c => c.trim().toUpperCase()).filter(c => /^[A-Z]{2}$/.test(c)) : [];

  try {
    const res = await fetch('/api/cf-groups', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, name, maxViews, baseVless, fixedHosts, useApiSources: effectiveUseApi, sources: groupSources, allowedCountries })
    });

    if (res.ok) {
      showToast('CF \u4F18\u9009\u8BA2\u9605\u3010' + name + '\u3011\u4FDD\u5B58\u6210\u529F\uFF01', 'success');
      setTimeout(() => {
        window.location.hash = '#cf-sub';
        location.reload();
      }, 600);
    } else if (res.status === 401) {
      showToast('\u767B\u5F55\u4F1A\u8BDD\u5DF2\u8D85\u65F6\uFF0C\u8BF7\u91CD\u65B0\u767B\u5F55\uFF01', 'error');
      setTimeout(() => location.href = '/login', 1200);
    } else {
      let errMsg = '\u4FDD\u5B58\u5931\u8D25';
      try {
        const data = await res.json();
        errMsg = data.error || data.message || JSON.stringify(data);
      } catch {
        errMsg = await res.text();
      }
      showToast('\u4FDD\u5B58\u5931\u8D25: ' + errMsg, 'error');
    }
  } catch (err) {
    showToast('\u7F51\u7EDC\u8BF7\u6C42\u5F02\u5E38: ' + (err.message || '\u8BF7\u68C0\u67E5\u7F51\u7EDC'), 'error');
  }
}

async function deleteCfGroup(id) {
  if (!id) {
    showToast('\u672A\u80FD\u83B7\u53D6\u5230\u4F18\u9009\u8BA2\u9605 ID\uFF0C\u8BF7\u5237\u65B0\u9875\u9762\u91CD\u8BD5\uFF01', 'error');
    return;
  }
  const cleanId = String(id).trim();
  const target = allCfGroupsData.find(g => g.id.toLowerCase() === cleanId.toLowerCase());
  const name = target ? target.name : cleanId;

  const confirmed = await showConfirmDialog({
    title: '\u5220\u9664 CF \u4F18\u9009\u8BA2\u9605',
    message: '\u786E\u5B9A\u8981\u5220\u9664 CF \u4F18\u9009\u8BA2\u9605\u3010' + name + '\u3011(ID: ' + cleanId + ') \u5417\uFF1F\u5220\u9664\u540E\u76F8\u5173\u5BA2\u6237\u7AEF\u5C06\u65E0\u6CD5\u83B7\u53D6\u4F18\u9009\u8282\u70B9\uFF01',
    icon: '\u{1F5D1}\uFE0F',
    confirmText: '\u786E\u8BA4\u5220\u9664',
    confirmType: 'danger'
  });

  if (!confirmed) return;

  try {
    let res = await fetch('/api/cf-groups/' + encodeURIComponent(cleanId), { method: 'DELETE' });
    if (!res.ok && res.status !== 401) {
      // \u5BB9\u9519\u964D\u7EA7\uFF1A\u82E5\u6D4F\u89C8\u5668\u6216\u4EE3\u7406\u62E6\u622A DELETE \u8C13\u8BCD\uFF0C\u6539\u7528 POST \u6279\u91CF\u5220\u9664
      res = await fetch('/api/cf-groups/batch-delete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ids: [cleanId] })
      });
    }

    if (res.ok) {
      showToast('CF \u4F18\u9009\u8BA2\u9605\u3010' + name + '\u3011\u5DF2\u6210\u529F\u5220\u9664\uFF01', 'success');
      setTimeout(() => {
        window.location.hash = '#cf-sub';
        location.reload();
      }, 500);
    } else if (res.status === 401) {
      showToast('\u767B\u5F55\u4F1A\u8BDD\u5DF2\u8D85\u65F6\uFF0C\u8BF7\u91CD\u65B0\u767B\u5F55\uFF01', 'error');
      setTimeout(() => location.href = '/login', 1200);
    } else {
      let errMsg = '\u5220\u9664\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5';
      try {
        const data = await res.json();
        errMsg = data.error || data.message || errMsg;
      } catch {}
      showToast(errMsg, 'error');
    }
  } catch (err) {
    showToast('\u7F51\u7EDC\u8BF7\u6C42\u5F02\u5E38: ' + err.message, 'error');
  }
}

function copyStringToClipboard(text, successMsg = '\u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F\uFF01') {
  if (!text) {
    showToast('\u5185\u5BB9\u4E3A\u7A7A\uFF0C\u65E0\u9700\u590D\u5236', 'info');
    return;
  }
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(() => {
      showToast(successMsg, 'success');
    }).catch(() => {
      fallbackCopyText(text, successMsg);
    });
  } else {
    fallbackCopyText(text, successMsg);
  }
}

function fallbackCopyText(text, successMsg = '\u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F\uFF01') {
  try {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    textArea.style.top = '-999999px';
    textArea.setAttribute('readonly', '');
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    const successful = document.execCommand('copy');
    document.body.removeChild(textArea);
    if (successful) {
      showToast(successMsg, 'success');
    } else {
      showToast('\u590D\u5236\u5931\u8D25\uFF0C\u8BF7\u957F\u6309\u6587\u672C\u624B\u52A8\u590D\u5236', 'error');
    }
  } catch {
    showToast('\u590D\u5236\u5931\u8D25\uFF0C\u8BF7\u957F\u6309\u6587\u672C\u624B\u52A8\u590D\u5236', 'error');
  }
}

function copyText(id) {
  const input = document.getElementById(id);
  if (!input) return;
  const text = input.value !== undefined ? input.value : input.innerText;
  copyStringToClipboard(text);
}

// ==========================================
// \u4F18\u9009\u8282\u70B9\u751F\u6210\u6D4B\u8BD5\u4E0E\u7ED3\u679C\u5C55\u793A\u7CFB\u7EDF
// ==========================================
function showTestResultDialog(title, summary, content) {
  const dialog = document.getElementById('test-result-dialog');
  document.getElementById('test-result-title').innerText = title || '\u4F18\u9009\u8282\u70B9\u751F\u6210\u6D4B\u8BD5\u7ED3\u679C';
  document.getElementById('test-result-summary').innerText = summary || '';
  document.getElementById('test-result-content').innerText = content || '\uFF08\u672A\u751F\u6210\u4EFB\u4F55\u8282\u70B9\uFF09';
  dialog.classList.add('active');
}

function closeTestResultDialog() {
  document.getElementById('test-result-dialog').classList.remove('active');
}

function copyTestResultContent() {
  const content = document.getElementById('test-result-content')?.innerText;
  copyStringToClipboard(content, '\u5DF2\u6210\u529F\u590D\u5236\u5168\u90E8\u751F\u6210\u8282\u70B9\u5230\u526A\u8D34\u677F\uFF01');
}

// 1. \u5728\u5F39\u7A97\u62BD\u5C49\u5185\u6D4B\u8BD5\u5F53\u524D\u7F16\u8F91\u7684\u6A21\u677F\u8282\u70B9\u3001\u56FA\u5B9A IP/\u57DF\u540D\u4E0E\u4F18\u9009\u6E90
async function testModalCfNodes() {
  const baseVless = document.getElementById('form-cf-group-base').value.trim();
  const fixedHostsEl = document.getElementById('form-cf-group-fixed-hosts');
  const fixedHosts = fixedHostsEl ? fixedHostsEl.value.trim() : '';
  const useApiEl = document.getElementById('form-cf-group-use-api');
  const useApiSources = useApiEl ? useApiEl.checked : true;
  const rawText = document.getElementById('global-sources-text').value.trim();

  const parsedSources = (useApiSources && rawText) ? parseGlobalSourcesText(rawText, true) : [];
  if (!fixedHosts && (!useApiSources || parsedSources.length === 0)) {
    showToast('\u8BF7\u5148\u586B\u5199\u81F3\u5C11\u4E00\u4E2A\u56FA\u5B9A\u4F18\u9009 IP/\u57DF\u540D\uFF0C\u6216\u542F\u7528\u5E76\u914D\u7F6E\u4F18\u9009 API \u63A5\u53E3\u6E90\uFF01', 'error');
    return;
  }

  const btn = document.getElementById('btn-test-modal-nodes');
  const originalText = btn.innerText;
  btn.innerText = '\u23F3 \u6D4B\u8BD5\u4E2D...';
  btn.disabled = true;

  try {
    showToast(useApiSources ? '\u6B63\u5728\u5E76\u53D1\u6293\u53D6\u4F18\u9009\u6E90\u5E76\u751F\u6210\u8282\u70B9...' : '\u6B63\u5728\u6839\u636E\u56FA\u5B9A IP/\u57DF\u540D\u751F\u6210\u8282\u70B9...', 'info', 1800);
    const res = await fetch('/api/test-cf-nodes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ baseVless, fixedHosts, useApiSources, sources: parsedSources })
    });

    const data = await res.json();
    if (res.ok && data.success) {
      const nodeCount = data.content ? data.content.split('\\n').filter(l => l.trim().length > 0).length : 0;
      showTestResultDialog(
        '\u{1F9EA} \u4F18\u9009\u8282\u70B9\u6D4B\u8BD5\u7ED3\u679C (\u5B9E\u65F6\u751F\u6210)',
        '\u5171\u6210\u529F\u5B9E\u65F6\u751F\u6210 ' + nodeCount + ' \u4E2A\u4F18\u9009\u8282\u70B9\uFF0C\u8282\u70B9\u5217\u8868\u5982\u4E0B\uFF1A',
        data.content
      );
    } else {
      showToast('\u6D4B\u8BD5\u5931\u8D25: ' + (data.content || '\u8282\u70B9\u683C\u5F0F\u9519\u8BEF\u6216\u4F18\u9009\u6E90\u62C9\u53D6\u5931\u8D25'), 'error', 4000);
    }
  } catch (err) {
    showToast('\u6D4B\u8BD5\u8BF7\u6C42\u5F02\u5E38: ' + err.message, 'error');
  } finally {
    btn.innerText = originalText;
    btn.disabled = false;
  }
}

// 2. \u6D4B\u8BD5\u5DF2\u6709 CF \u72EC\u7ACB\u8BA2\u9605\u7EC4
async function testCfGroup(id) {
  const target = allCfGroupsData.find(g => g.id.toLowerCase() === String(id).toLowerCase());
  const name = target ? target.name : id;
  const baseVless = target ? (target.baseVless || '') : '';
  const fixedHosts = target ? (target.fixedHosts || '') : '';
  const useApiSources = target ? (target.useApiSources !== false) : true;
  const sources = target && Array.isArray(target.sources) ? target.sources : [];

  showToast('\u6B63\u5728\u6D4B\u8BD5\u3010' + name + '\u3011\u4F18\u9009\u8282\u70B9\u751F\u6210...', 'info', 1800);
  try {
    const res = await fetch('/api/test-cf-nodes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ baseVless, fixedHosts, useApiSources, sources })
    });

    const data = await res.json();
    if (res.ok && data.success) {
      const nodeCount = data.content ? data.content.split('\\n').filter(l => l.trim().length > 0).length : 0;
      showTestResultDialog(
        '\u{1F9EA}\u3010' + name + '\u3011\u751F\u6210\u6D4B\u8BD5\u7ED3\u679C',
        '\u5171\u6210\u529F\u5B9E\u65F6\u751F\u6210 ' + nodeCount + ' \u4E2A\u4F18\u9009\u8282\u70B9\uFF0C\u8282\u70B9\u5217\u8868\u5982\u4E0B\uFF1A',
        data.content
      );
    } else {
      showToast('\u6D4B\u8BD5\u5931\u8D25: ' + (data.content || '\u8282\u70B9\u683C\u5F0F\u9519\u8BEF'), 'error', 4000);
    }
  } catch (err) {
    showToast('\u6D4B\u8BD5\u8BF7\u6C42\u5F02\u5E38: ' + err.message, 'error');
  }
}


// ==========================================
// \u{1F6E1}\uFE0F IP \u9ED1\u767D\u540D\u5355\u4E0E\u8BBF\u95EE\u65E5\u5FD7\u7BA1\u7406
// ==========================================

// \u515C\u5E95\u7A7A\u51FD\u6570
function toggleBatchPanel() {}

// \u6821\u9A8C IPv4 / IPv6 / CIDR \u683C\u5F0F
function isValidIPOrCIDR(str) {
  if (!str || typeof str !== 'string') return false;
  const s = str.trim();
  const parts = s.split('/');
  if (parts.length > 2) return false;
  const ip = parts[0];
  const mask = parts[1];

  // \u5982\u679C\u6709\u7F51\u6BB5\u63A9\u7801
  if (mask !== undefined) {
    const maskNum = parseInt(mask, 10);
    if (isNaN(maskNum) || String(maskNum) !== mask) return false;
    if (ip.includes(':')) {
      if (maskNum < 0 || maskNum > 128) return false;
    } else {
      if (maskNum < 0 || maskNum > 32) return false;
    }
  }

  // IPv4 \u5355\u673A\u6821\u9A8C
  if (ip.includes('.')) {
    const octets = ip.split('.');
    if (octets.length !== 4) return false;
    return octets.every(octet => {
      if (!/^[0-9]+$/.test(octet)) return false;
      const n = parseInt(octet, 10);
      return n >= 0 && n <= 255 && String(n) === octet;
    });
  }

  // IPv6 \u5355\u673A\u6821\u9A8C
  if (ip.includes(':')) {
    const segs = ip.split(':');
    if (segs.length < 3 || segs.length > 8) return false;
    return segs.every(seg => seg === '' || /^[0-9a-fA-F]{1,4}$/.test(seg));
  }

  return false;
}

// \u89E3\u6790\u8F93\u5165\u6846\u4E2D\u7684\u591A\u4E2A IP/CIDR\uFF08\u652F\u6301\u56DE\u8F66\u3001\u9017\u53F7\u3001\u5206\u53F7\u3001\u7A7A\u683C\uFF09
function parseIPInputList(rawVal) {
  if (!rawVal) return [];
  const LF = String.fromCharCode(10);
  const CR = String.fromCharCode(13);
  return rawVal.split(LF)
    .flatMap(line => line.split(CR))
    .flatMap(line => line.split(','))
    .flatMap(line => line.split(';'))
    .flatMap(line => line.split(' '))
    .map(s => s.trim())
    .filter(Boolean);
}

// \u5FEB\u901F\u6DFB\u52A0 IP \u5230\u767D\u540D\u5355\uFF08\u652F\u6301\u5355\u4E2A\u6216\u591A\u4E2A\uFF0C\u652F\u6301 CIDR\uFF09
async function quickAddWhitelistIP() {
  const input = document.getElementById('input-quick-add-whitelist');
  const rawVal = input?.value?.trim() || '';
  if (!rawVal) {
    showToast('\u8BF7\u8F93\u5165\u6709\u6548\u7684 IP \u6216 CIDR \u7F51\u6BB5', 'warning');
    input?.focus();
    return;
  }

  // \u652F\u6301\u4EE5\u6362\u884C\u3001\u9017\u53F7\u3001\u5206\u53F7\u6216\u7A7A\u683C\u5206\u9694\u591A\u4E2A\u8F93\u5165
  const items = parseIPInputList(rawVal);
  if (items.length === 0) {
    showToast('\u8BF7\u8F93\u5165\u6709\u6548\u7684 IP \u6216 CIDR \u7F51\u6BB5', 'warning');
    return;
  }

  // \u683C\u5F0F\u6821\u9A8C
  const invalidItems = items.filter(item => !isValidIPOrCIDR(item));
  if (invalidItems.length > 0) {
    showToast('\u8F93\u5165\u5305\u542B\u4E0D\u5408\u6CD5\u7684 IP/CIDR \u5730\u5740: ' + invalidItems.slice(0, 3).join(', '), 'error');
    return;
  }

  // \u68C0\u67E5\u662F\u5426\u5DF2\u5728\u767D\u540D\u5355
  const newItems = items.filter(ip => !whitelistIPsData.includes(ip));
  if (newItems.length === 0) {
    showToast('\u6240\u586B IP \u5DF2\u5168\u90E8\u5728\u767D\u540D\u5355\u4E2D\uFF0C\u65E0\u9700\u91CD\u590D\u6DFB\u52A0', 'info');
    return;
  }

  // \u68C0\u67E5\u662F\u5426\u6709\u4E0E\u9ED1\u540D\u5355\u91CD\u53E0\u7684\u9879
  const overlapWithBlacklist = newItems.filter(ip => blockedIPsData.includes(ip));

  const confirmed = await showConfirmDialog({
    title: '\u786E\u8BA4\u52A0\u5165\u767D\u540D\u5355',
    message: '\u786E\u5B9A\u8981\u5C06 ' + newItems.length + ' \u4E2A IP/\u7F51\u6BB5\u52A0\u5165\u767D\u540D\u5355\u5417\uFF1F' + 
      (overlapWithBlacklist.length > 0 ? '<br><small style="color:#d97706;">\u26A0\uFE0F \u5176\u4E2D ' + overlapWithBlacklist.length + ' \u4E2A\u9879\u539F\u5728\u9ED1\u540D\u5355\u4E2D\uFF0C\u5C06\u81EA\u52A8\u89E3\u9664\u9ED1\u540D\u5355\u62E6\u622A\u5E76\u8F6C\u4E3A\u4FE1\u4EFB\u653E\u884C\u3002</small>' : ''),
    icon: '\u2B50',
    confirmText: '\u786E\u8BA4\u52A0\u5165 (' + newItems.length + ')',
    confirmType: 'primary'
  });
  if (!confirmed) return;

  try {
    const updatedWhitelist = Array.from(new Set([...whitelistIPsData, ...newItems]));
    const res = await fetch('/api/whitelist-ips', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ips: updatedWhitelist })
    });
    if (!res.ok) {
      showToast('\u52A0\u5165\u767D\u540D\u5355\u5931\u8D25', 'error');
      return;
    }

    // \u82E5\u6709\u4E0E\u9ED1\u540D\u5355\u51B2\u7A81\u7684\u9879\uFF0C\u540C\u6B65\u4ECE\u9ED1\u540D\u5355\u79FB\u51FA
    if (overlapWithBlacklist.length > 0) {
      const updatedBlacklist = blockedIPsData.filter(ip => !overlapWithBlacklist.includes(ip));
      await fetch('/api/blocked-ips', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ips: updatedBlacklist })
      });
    }

    showToast('\u5DF2\u6210\u529F\u6DFB\u52A0 ' + newItems.length + ' \u4E2A IP \u5230\u767D\u540D\u5355\uFF01', 'success');
    if (input) input.value = '';
    setTimeout(() => {
      window.location.hash = '#ip-whitelist';
      location.reload();
    }, 600);
  } catch (err) {
    showToast('\u8BF7\u6C42\u5F02\u5E38: ' + err.message, 'error');
  }
}

// \u5FEB\u901F\u6DFB\u52A0\u5355\u4E2A IP \u5230\u767D\u540D\u5355\uFF08\u6765\u81EA\u65E5\u5FD7\u7B49\u5355\u6761\u64CD\u4F5C\uFF09
async function addWhitelistIP(ip) {
  if (!ip) return;
  const confirmed = await showConfirmDialog({
    title: '\u786E\u8BA4\u52A0\u5165\u767D\u540D\u5355',
    message: '\u786E\u5B9A\u8981\u5C06 IP [' + ip + '] \u52A0\u5165\u767D\u540D\u5355\u5417\uFF1F\u767D\u540D\u5355 IP \u5C06\u6C38\u4E45\u8C41\u514D\u62E6\u622A\u4E0E\u767B\u5F55\u5931\u8D25\u5C01\u7981\u3002',
    icon: '\u2B50',
    confirmText: '\u786E\u8BA4\u52A0\u5165',
    confirmType: 'primary'
  });
  if (!confirmed) return;

  const currentIPs = Array.from(new Set([...whitelistIPsData, ip.trim()]));
  try {
    const res = await fetch('/api/whitelist-ips', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ips: currentIPs })
    });
    if (res.ok) {
      // \u82E5\u539F\u5728\u9ED1\u540D\u5355\u4E2D\uFF0C\u987A\u5E26\u79FB\u51FA
      if (blockedIPsData.includes(ip.trim())) {
        const updatedBlacklist = blockedIPsData.filter(item => item !== ip.trim());
        await fetch('/api/blocked-ips', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ips: updatedBlacklist })
        });
      }
      showToast('\u5DF2\u6210\u529F\u5C06 IP: ' + ip + ' \u52A0\u5165\u767D\u540D\u5355', 'success');
      setTimeout(() => location.reload(), 600);
    } else {
      showToast('\u52A0\u5165\u767D\u540D\u5355\u5931\u8D25', 'error');
    }
  } catch (err) {
    showToast('\u8BF7\u6C42\u5F02\u5E38: ' + err.message, 'error');
  }
}

// \u5FEB\u901F\u4ECE\u767D\u540D\u5355\u79FB\u9664\u5355\u4E2A IP
async function removeWhitelistIP(ip) {
  if (!ip) return;
  const confirmed = await showConfirmDialog({
    title: '\u786E\u8BA4\u79FB\u9664\u767D\u540D\u5355',
    message: '\u786E\u5B9A\u8981\u4ECE\u767D\u540D\u5355\u4E2D\u79FB\u9664 IP [' + ip + '] \u5417\uFF1F',
    icon: '\u26A0\uFE0F',
    confirmText: '\u786E\u8BA4\u79FB\u9664',
    confirmType: 'danger'
  });
  if (!confirmed) return;

  const currentIPs = whitelistIPsData.filter(item => item !== ip.trim());
  try {
    const res = await fetch('/api/whitelist-ips', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ips: currentIPs })
    });
    if (res.ok) {
      showToast('\u5DF2\u6210\u529F\u4ECE\u767D\u540D\u5355\u79FB\u9664 IP: ' + ip, 'success');
      setTimeout(() => {
        window.location.hash = '#ip-whitelist';
        location.reload();
      }, 600);
    } else {
      showToast('\u79FB\u9664\u767D\u540D\u5355\u5931\u8D25', 'error');
    }
  } catch (err) {
    showToast('\u8BF7\u6C42\u5F02\u5E38: ' + err.message, 'error');
  }
}

// \u6E05\u7A7A\u6240\u6709\u767D\u540D\u5355 IP
async function clearAllWhitelistIPs() {
  // \u767D\u540D\u5355\u6570\u636E\u662F\u9875\u9762\u52A0\u8F7D\u65F6\u7684\u5FEB\u7167\uFF0C\u53EF\u80FD\u6EDE\u540E\u4E8E\u670D\u52A1\u7AEF\uFF0C\u6545\u4E0D\u505A\u7A7A\u5224\u65AD\u77ED\u8DEF\uFF0C\u59CB\u7EC8\u5F39\u786E\u8BA4\u6846
  const knownCount = Array.isArray(whitelistIPsData) ? whitelistIPsData.length : 0;
  const countSuffix = knownCount > 0 ? '\uFF08\u5171 ' + knownCount + ' \u9879\uFF09' : '';

  const confirmed = await showConfirmDialog({
    title: '\u6E05\u7A7A\u6240\u6709\u767D\u540D\u5355',
    message: '\u786E\u5B9A\u8981\u6E05\u7A7A\u6240\u6709\u767D\u540D\u5355' + countSuffix + '\u5417\uFF1F\u6E05\u7A7A\u540E\u6240\u6709\u4E4B\u524D\u653E\u884C\u7684 IP \u5C06\u6062\u590D\u5E38\u89C4\u5B89\u5168\u68C0\u6D4B\u3002',
    icon: '\u{1F5D1}\uFE0F',
    confirmText: knownCount > 0 ? '\u786E\u8BA4\u6E05\u7A7A (' + knownCount + ')' : '\u786E\u8BA4\u6E05\u7A7A',
    confirmType: 'danger'
  });
  if (!confirmed) return;

  showLoading('\u6B63\u5728\u6E05\u7A7A\u6240\u6709\u767D\u540D\u5355 IP\uFF0C\u8BF7\u7A0D\u5019...');

  try {
    const res = await fetch('/api/whitelist-ips', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ips: [] })
    });
    if (res.ok) {
      showToast('\u5DF2\u6210\u529F\u6E05\u7A7A\u6240\u6709\u767D\u540D\u5355 IP', 'success');
      setTimeout(() => {
        window.location.hash = '#ip-whitelist';
        location.reload();
      }, 600);
    } else {
      hideLoading();
      showToast('\u6E05\u7A7A\u767D\u540D\u5355\u5931\u8D25', 'error');
    }
  } catch (err) {
    hideLoading();
    showToast('\u8BF7\u6C42\u5F02\u5E38: ' + err.message, 'error');
  }
}

// \u4ECE\u767D\u540D\u5355\u4E00\u952E\u8F6C\u79FB\u5230\u9ED1\u540D\u5355
async function moveWhitelistToBlacklist(ip) {
  if (!ip) return;
  const confirmed = await showConfirmDialog({
    title: '\u79FB\u5165\u9ED1\u540D\u5355',
    message: '\u786E\u5B9A\u8981\u5C06 IP [' + ip + '] \u4ECE\u767D\u540D\u5355\u79FB\u9664\u5E76\u7ACB\u5373\u52A0\u5165\u9ED1\u540D\u5355\u8FDB\u884C\u963B\u65AD\u62E6\u622A\u5417\uFF1F',
    icon: '\u{1F6AB}',
    confirmText: '\u786E\u8BA4\u79FB\u5165\u9ED1\u540D\u5355',
    confirmType: 'danger'
  });
  if (!confirmed) return;

  try {
    // 1. \u4ECE\u767D\u540D\u5355\u79FB\u9664
    const updatedWhitelist = whitelistIPsData.filter(item => item !== ip.trim());
    await fetch('/api/whitelist-ips', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ips: updatedWhitelist })
    });

    // 2. \u52A0\u5165\u9ED1\u540D\u5355
    const updatedBlacklist = Array.from(new Set([...blockedIPsData, ip.trim()]));
    await fetch('/api/blocked-ips', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ips: updatedBlacklist })
    });

    showToast('IP [' + ip + '] \u5DF2\u6210\u529F\u8F6C\u5165\u9ED1\u540D\u5355\u5E76\u963B\u65AD\uFF01', 'success');
    setTimeout(() => {
      window.location.hash = '#ip-whitelist';
      location.reload();
    }, 600);
  } catch (err) {
    showToast('\u8BF7\u6C42\u5F02\u5E38: ' + err.message, 'error');
  }
}

// \u5FEB\u901F\u5C4F\u853D\u5355\u4E2A\u6216\u591A\u4E2A IP / CIDR \u7F51\u6BB5
async function quickAddBlockedIP() {
  const input = document.getElementById('input-quick-add-blacklist');
  const rawVal = input?.value?.trim() || '';
  if (!rawVal) {
    showToast('\u8BF7\u8F93\u5165\u6709\u6548\u7684 IP \u6216 CIDR \u7F51\u6BB5', 'warning');
    input?.focus();
    return;
  }

  const items = parseIPInputList(rawVal);
  if (items.length === 0) {
    showToast('\u8BF7\u8F93\u5165\u6709\u6548\u7684 IP \u6216 CIDR \u7F51\u6BB5', 'warning');
    return;
  }

  // \u683C\u5F0F\u6821\u9A8C
  const invalidItems = items.filter(item => !isValidIPOrCIDR(item));
  if (invalidItems.length > 0) {
    showToast('\u8F93\u5165\u5305\u542B\u4E0D\u5408\u6CD5\u7684 IP/CIDR \u5730\u5740: ' + invalidItems.slice(0, 3).join(', '), 'error');
    return;
  }

  // \u9632\u81EA\u9501\u5B89\u5168\u4FDD\u62A4\uFF1A\u7981\u6B62\u5C06\u56DE\u73AF\u5730\u5740\u52A0\u5165\u9ED1\u540D\u5355
  const loopbackDetected = items.find(ip => ip.startsWith('127.') || ip === '::1' || ip === 'localhost');
  if (loopbackDetected) {
    showToast('\u5B89\u5168\u4FDD\u62A4\uFF1A\u7981\u6B62\u5C06\u672C\u5730\u56DE\u73AF\u5730\u5740 (' + loopbackDetected + ') \u52A0\u5165\u9ED1\u540D\u5355\uFF01', 'error');
    return;
  }

  // \u68C0\u67E5\u662F\u5426\u5DF2\u5728\u9ED1\u540D\u5355
  const newItems = items.filter(ip => !blockedIPsData.includes(ip));
  if (newItems.length === 0) {
    showToast('\u6240\u586B IP \u5DF2\u5168\u90E8\u5728\u9ED1\u540D\u5355\u4E2D\uFF0C\u65E0\u9700\u91CD\u590D\u5C4F\u853D', 'info');
    return;
  }

  // \u68C0\u67E5\u662F\u5426\u6709\u4E0E\u767D\u540D\u5355\u91CD\u53E0\u7684\u9879
  const overlapWithWhitelist = newItems.filter(ip => whitelistIPsData.includes(ip));

  const confirmed = await showConfirmDialog({
    title: '\u786E\u8BA4\u5C4F\u853D IP',
    message: '\u786E\u5B9A\u8981\u5C06 ' + newItems.length + ' \u4E2A IP/\u7F51\u6BB5\u5217\u5165\u9ED1\u540D\u5355\u5417\uFF1F\u88AB\u5217\u5165\u540E\u5C06\u76F4\u63A5\u8FD4\u56DE 403 \u963B\u65AD\u8BBF\u95EE\u3002' + 
      (overlapWithWhitelist.length > 0 ? '<br><small style="color:#ef4444;">\u26A0\uFE0F \u5176\u4E2D ' + overlapWithWhitelist.length + ' \u4E2A\u9879\u539F\u5728\u767D\u540D\u5355\u4E2D\uFF0C\u5C06\u81EA\u52A8\u4ECE\u767D\u540D\u5355\u79FB\u9664\u5E76\u751F\u6548\u5C01\u7981\u3002</small>' : ''),
    icon: '\u{1F6AB}',
    confirmText: '\u786E\u8BA4\u5C4F\u853D (' + newItems.length + ')',
    confirmType: 'danger'
  });
  if (!confirmed) return;

  try {
    const updatedBlacklist = Array.from(new Set([...blockedIPsData, ...newItems]));
    const res = await fetch('/api/blocked-ips', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ips: updatedBlacklist })
    });
    if (!res.ok) {
      showToast('\u5C4F\u853D IP \u5931\u8D25', 'error');
      return;
    }

    // \u82E5\u6709\u4E0E\u767D\u540D\u5355\u51B2\u7A81\u7684\u9879\uFF0C\u540C\u6B65\u4ECE\u767D\u540D\u5355\u79FB\u51FA
    if (overlapWithWhitelist.length > 0) {
      const updatedWhitelist = whitelistIPsData.filter(ip => !overlapWithWhitelist.includes(ip));
      await fetch('/api/whitelist-ips', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ips: updatedWhitelist })
      });
    }

    showToast('\u5DF2\u6210\u529F\u5C4F\u853D ' + newItems.length + ' \u4E2A IP\uFF01', 'success');
    if (input) input.value = '';
    setTimeout(() => {
      window.location.hash = '#ip-blacklist';
      location.reload();
    }, 600);
  } catch (err) {
    showToast('\u8BF7\u6C42\u5F02\u5E38: ' + err.message, 'error');
  }
}

// \u5FEB\u901F\u5C4F\u853D\u5355\u4E2A IP\uFF08\u6765\u81EA\u65E5\u5FD7\u6216\u5916\u90E8\u8C03\u7528\uFF09
async function blockIP(ip) {
  if (!ip) return;
  if (ip.startsWith('127.') || ip === '::1' || ip === 'localhost') {
    showToast('\u5B89\u5168\u4FDD\u62A4\uFF1A\u7981\u6B62\u5C06\u672C\u5730\u56DE\u73AF\u5730\u5740\u52A0\u5165\u9ED1\u540D\u5355\uFF01', 'error');
    return;
  }

  const confirmed = await showConfirmDialog({
    title: '\u786E\u8BA4\u5C4F\u853D IP',
    message: '\u786E\u5B9A\u8981\u5C06 IP [' + ip + '] \u52A0\u5165\u9ED1\u540D\u5355\u5E76\u963B\u6B62\u5176\u8BBF\u95EE\u4EFB\u4F55\u8BA2\u9605\u548C\u540E\u53F0\u5417\uFF1F',
    icon: '\u{1F6AB}',
    confirmText: '\u786E\u8BA4\u5C4F\u853D',
    confirmType: 'danger'
  });
  if (!confirmed) return;

  const currentIPs = Array.from(new Set([...blockedIPsData, ip.trim()]));
  try {
    const res = await fetch('/api/blocked-ips', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ips: currentIPs })
    });
    if (res.ok) {
      // \u82E5\u539F\u5728\u767D\u540D\u5355\u4E2D\uFF0C\u540C\u6B65\u79FB\u51FA
      if (whitelistIPsData.includes(ip.trim())) {
        const updatedWhitelist = whitelistIPsData.filter(item => item !== ip.trim());
        await fetch('/api/whitelist-ips', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ips: updatedWhitelist })
        });
      }
      showToast('\u5DF2\u6210\u529F\u5C4F\u853D IP: ' + ip, 'success');
      setTimeout(() => location.reload(), 600);
    } else {
      showToast('\u5C4F\u853D IP \u5931\u8D25', 'error');
    }
  } catch (err) {
    showToast('\u8BF7\u6C42\u5F02\u5E38: ' + err.message, 'error');
  }
}

// \u5FEB\u901F\u89E3\u5C01\u5355\u4E2A IP
async function unblockIP(ip) {
  if (!ip) return;
  const confirmed = await showConfirmDialog({
    title: '\u786E\u8BA4\u89E3\u5C01 IP',
    message: '\u786E\u5B9A\u8981\u89E3\u9664\u5BF9 IP [' + ip + '] \u7684\u8BBF\u95EE\u62E6\u622A\u5417\uFF1F',
    icon: '\u{1F7E2}',
    confirmText: '\u786E\u8BA4\u89E3\u5C01',
    confirmType: 'primary'
  });
  if (!confirmed) return;

  const currentIPs = blockedIPsData.filter(item => item !== ip.trim());
  try {
    const res = await fetch('/api/blocked-ips', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ips: currentIPs })
    });
    if (res.ok) {
      showToast('\u5DF2\u6210\u529F\u89E3\u5C01 IP: ' + ip, 'success');
      setTimeout(() => {
        window.location.hash = '#ip-blacklist';
        location.reload();
      }, 600);
    } else {
      showToast('\u89E3\u5C01 IP \u5931\u8D25', 'error');
    }
  } catch (err) {
    showToast('\u8BF7\u6C42\u5F02\u5E38: ' + err.message, 'error');
  }
}

// \u6E05\u7A7A\u6240\u6709\u9ED1\u540D\u5355 IP
async function clearAllBlockedIPs() {
  // \u9ED1\u540D\u5355\u6570\u636E\u662F\u9875\u9762\u52A0\u8F7D\u65F6\u7684\u5FEB\u7167\uFF0C\u53EF\u80FD\u6EDE\u540E\u4E8E\u670D\u52A1\u7AEF\uFF08\u5982\u671F\u95F4\u53D1\u751F\u7684\u81EA\u52A8\u5C01\u7981\uFF09\uFF0C\u6545\u4E0D\u505A\u7A7A\u5224\u65AD\u77ED\u8DEF\uFF0C\u59CB\u7EC8\u5F39\u786E\u8BA4\u6846
  const knownCount = Array.isArray(blockedIPsData) ? blockedIPsData.length : 0;
  const countSuffix = knownCount > 0 ? '\uFF08\u5171 ' + knownCount + ' \u9879\uFF09' : '';

  const confirmed = await showConfirmDialog({
    title: '\u6E05\u7A7A\u6240\u6709\u9ED1\u540D\u5355',
    message: '\u786E\u5B9A\u8981\u6E05\u7A7A\u6240\u6709\u9ED1\u540D\u5355' + countSuffix + '\u5417\uFF1F\u6E05\u7A7A\u540E\u6240\u6709\u88AB\u5C4F\u853D\u7684 IP \u5C06\u7ACB\u5373\u89E3\u5C01\u5E76\u5141\u8BB8\u6B63\u5E38\u8BBF\u95EE\u3002',
    icon: '\u{1F5D1}\uFE0F',
    confirmText: knownCount > 0 ? '\u786E\u8BA4\u5168\u90E8\u89E3\u5C01 (' + knownCount + ')' : '\u786E\u8BA4\u5168\u90E8\u89E3\u5C01',
    confirmType: 'danger'
  });
  if (!confirmed) return;

  showLoading('\u6B63\u5728\u6E05\u7A7A\u6240\u6709\u9ED1\u540D\u5355 IP\uFF0C\u8BF7\u7A0D\u5019...');

  try {
    const res = await fetch('/api/blocked-ips', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ips: [] })
    });
    if (res.ok) {
      showToast('\u5DF2\u6E05\u7A7A\u6240\u6709\u9ED1\u540D\u5355 IP\uFF0C\u5168\u90E8\u89E3\u5C01\u6210\u529F', 'success');
      setTimeout(() => {
        window.location.hash = '#ip-blacklist';
        location.reload();
      }, 600);
    } else {
      hideLoading();
      showToast('\u6E05\u7A7A\u9ED1\u540D\u5355\u5931\u8D25', 'error');
    }
  } catch (err) {
    hideLoading();
    showToast('\u8BF7\u6C42\u5F02\u5E38: ' + err.message, 'error');
  }
}

// \u4ECE\u9ED1\u540D\u5355\u4E00\u952E\u8F6C\u79FB\u5230\u767D\u540D\u5355
async function moveBlacklistToWhitelist(ip) {
  if (!ip) return;
  const confirmed = await showConfirmDialog({
    title: '\u89E3\u9664\u963B\u65AD\u5E76\u52A0\u767D',
    message: '\u786E\u5B9A\u8981\u89E3\u9664\u5BF9 IP [' + ip + '] \u7684\u62E6\u622A\u5E76\u5C06\u5176\u52A0\u5165\u4FE1\u4EFB\u767D\u540D\u5355\u5417\uFF1F',
    icon: '\u2B50',
    confirmText: '\u786E\u8BA4\u52A0\u767D\u653E\u884C',
    confirmType: 'primary'
  });
  if (!confirmed) return;

  try {
    // 1. \u4ECE\u9ED1\u540D\u5355\u79FB\u9664
    const updatedBlacklist = blockedIPsData.filter(item => item !== ip.trim());
    await fetch('/api/blocked-ips', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ips: updatedBlacklist })
    });

    // 2. \u52A0\u5165\u767D\u540D\u5355
    const updatedWhitelist = Array.from(new Set([...whitelistIPsData, ip.trim()]));
    await fetch('/api/whitelist-ips', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ips: updatedWhitelist })
    });

    showToast('IP [' + ip + '] \u5DF2\u89E3\u9664\u62E6\u622A\u5E76\u52A0\u5165\u767D\u540D\u5355\uFF01', 'success');
    setTimeout(() => {
      window.location.hash = '#ip-blacklist';
      location.reload();
    }, 600);
  } catch (err) {
    showToast('\u8BF7\u6C42\u5F02\u5E38: ' + err.message, 'error');
  }
}

// \u7B5B\u9009\u767D\u540D\u5355\u8868\u683C
function applyWhitelistFilter() {
  const input = document.getElementById('filter-whitelist-keyword');
  const clearBtn = document.getElementById('whitelist-keyword-clear');
  const query = (input?.value || '').toLowerCase().trim();
  if (clearBtn) clearBtn.style.display = query ? 'inline-block' : 'none';

  const paginator = window._paginators ? window._paginators['whitelist-table-row'] : null;
  const statsEl = document.getElementById('whitelist-filter-stats');

  if (paginator) {
    paginator.setFilter(row => {
      const ip = (row.dataset.ip || '').toLowerCase();
      return !query || ip.includes(query);
    });
    const allCount = paginator.getAllRows().length;
    const matchedCount = paginator.getRows().length;
    if (statsEl) {
      if (query) {
        statsEl.innerHTML = '\u5DF2\u7B5B\u9009\u51FA <strong>' + matchedCount + '</strong> / \u5171 <strong>' + allCount + '</strong> \u4E2A IP';
      } else {
        statsEl.innerHTML = '\u663E\u793A <strong>' + matchedCount + '</strong> / \u5171 <strong>' + allCount + '</strong> \u4E2A IP';
      }
    }
  } else {
    const rows = document.querySelectorAll('.whitelist-table-row');
    let matchCount = 0;
    rows.forEach(row => {
      const ip = (row.dataset.ip || '').toLowerCase();
      const isMatch = !query || ip.includes(query);
      row.style.display = isMatch ? '' : 'none';
      if (isMatch) matchCount++;
    });
    if (statsEl) {
      statsEl.innerHTML = '\u663E\u793A <strong>' + matchCount + '</strong> / \u5171 <strong>' + rows.length + '</strong> \u4E2A IP';
    }
    const emptyRow = document.getElementById('whitelist-table-empty-filter-row');
    if (emptyRow) {
      emptyRow.style.display = (matchCount === 0 && rows.length > 0) ? '' : 'none';
    }
    updateBatchSelection('whitelist');
  }
}

function clearWhitelistKeyword() {
  const input = document.getElementById('filter-whitelist-keyword');
  if (input) input.value = '';
  applyWhitelistFilter();
}

// \u7B5B\u9009\u9ED1\u540D\u5355\u8868\u683C
function applyBlacklistFilter() {
  const input = document.getElementById('filter-blacklist-keyword');
  const clearBtn = document.getElementById('blacklist-keyword-clear');
  const query = (input?.value || '').toLowerCase().trim();
  if (clearBtn) clearBtn.style.display = query ? 'inline-block' : 'none';

  const paginator = window._paginators ? window._paginators['blacklist-table-row'] : null;
  const statsEl = document.getElementById('blacklist-filter-stats');

  if (paginator) {
    paginator.setFilter(row => {
      const ip = (row.dataset.ip || '').toLowerCase();
      return !query || ip.includes(query);
    });
    const allCount = paginator.getAllRows().length;
    const matchedCount = paginator.getRows().length;
    if (statsEl) {
      if (query) {
        statsEl.innerHTML = '\u5DF2\u7B5B\u9009\u51FA <strong>' + matchedCount + '</strong> / \u5171 <strong>' + allCount + '</strong> \u4E2A IP';
      } else {
        statsEl.innerHTML = '\u663E\u793A <strong>' + matchedCount + '</strong> / \u5171 <strong>' + allCount + '</strong> \u4E2A IP';
      }
    }
  } else {
    const rows = document.querySelectorAll('.blacklist-table-row');
    let matchCount = 0;
    rows.forEach(row => {
      const ip = (row.dataset.ip || '').toLowerCase();
      const isMatch = !query || ip.includes(query);
      row.style.display = isMatch ? '' : 'none';
      if (isMatch) matchCount++;
    });
    if (statsEl) {
      statsEl.innerHTML = '\u663E\u793A <strong>' + matchCount + '</strong> / \u5171 <strong>' + rows.length + '</strong> \u4E2A IP';
    }
    const emptyRow = document.getElementById('blacklist-table-empty-filter-row');
    if (emptyRow) {
      emptyRow.style.display = (matchCount === 0 && rows.length > 0) ? '' : 'none';
    }
    updateBatchSelection('blacklist');
  }
}

function clearBlacklistKeyword() {
  const input = document.getElementById('filter-blacklist-keyword');
  if (input) input.value = '';
  applyBlacklistFilter();
}

// \u6279\u91CF\u7F16\u8F91\u6587\u672C\u683C\u5F0F\u5316\u53BB\u91CD
function formatAndDeduplicateWhitelist() {
  const textarea = document.getElementById('textarea-whitelist-ips');
  if (!textarea) return;
  const lines = textarea.value.replace(/\\r\\n|\\r/g, '\\n').split('\\n').map(l => l.trim()).filter(Boolean);
  const unique = Array.from(new Set(lines));
  textarea.value = unique.join('\\n');
  showToast('\u5DF2\u683C\u5F0F\u5316\u5E76\u53BB\u91CD\uFF0C\u5F53\u524D\u5171 ' + unique.length + ' \u4E2A\u72EC\u7ACB\u6761\u76EE', 'info');
}

function formatAndDeduplicateBlacklist() {
  const textarea = document.getElementById('textarea-blocked-ips');
  if (!textarea) return;
  const lines = textarea.value.replace(/\\r\\n|\\r/g, '\\n').split('\\n').map(l => l.trim()).filter(Boolean);
  const unique = Array.from(new Set(lines));
  textarea.value = unique.join('\\n');
  showToast('\u5DF2\u683C\u5F0F\u5316\u5E76\u53BB\u91CD\uFF0C\u5F53\u524D\u5171 ' + unique.length + ' \u4E2A\u72EC\u7ACB\u6761\u76EE', 'info');
}

// ==========================================
// \u{1F5D1}\uFE0F \u8868\u683C\u901A\u7528\u6279\u91CF\u9009\u62E9\u4E0E\u6279\u91CF\u5220\u9664\u7BA1\u7406
// ==========================================
function updateBatchSelection(type) {
  const allCheckboxes = Array.from(document.querySelectorAll('.' + type + '-row-checkbox'));
  const checkedBoxes = allCheckboxes.filter(cb => cb.checked);
  const selectedCount = checkedBoxes.length;
  
  const countEl = document.getElementById(type + '-selected-count');
  if (countEl) countEl.innerText = selectedCount;

  const toolbar = document.getElementById(type + '-batch-toolbar');
  if (toolbar) {
    if (selectedCount > 0) {
      toolbar.classList.add('active');
    } else {
      toolbar.classList.remove('active');
    }
  }

  // \u4EC5\u9488\u5BF9\u5F53\u524D\u9875\u53EF\u89C1\u884C\u5224\u65AD\u8868\u5934\u9009\u4E2D\u72B6\u6001
  const visibleCheckboxes = allCheckboxes.filter(cb => {
    const row = cb.closest('.' + type + '-table-row') || cb.closest('tr');
    return row && row.style.display !== 'none';
  });
  const visibleSelectedCount = visibleCheckboxes.filter(cb => cb.checked).length;

  const checkAll = document.getElementById(type + '-check-all');
  if (checkAll) {
    checkAll.checked = (visibleCheckboxes.length > 0 && visibleSelectedCount === visibleCheckboxes.length);
    checkAll.indeterminate = (visibleSelectedCount > 0 && visibleSelectedCount < visibleCheckboxes.length);
  }
}

function toggleAllCheckboxes(type, checked) {
  const allCheckboxes = Array.from(document.querySelectorAll('.' + type + '-row-checkbox'));
  // \u4EC5\u52FE\u9009/\u53D6\u6D88\u52FE\u9009\u5F53\u524D\u9875\u53EF\u89C1\u884C
  const visibleCheckboxes = allCheckboxes.filter(cb => {
    const row = cb.closest('.' + type + '-table-row') || cb.closest('tr');
    return row && row.style.display !== 'none';
  });
  visibleCheckboxes.forEach(cb => {
    cb.checked = checked;
  });
  updateBatchSelection(type);
}

function clearBatchSelection(type) {
  const checkAll = document.getElementById(type + '-check-all');
  if (checkAll) {
    checkAll.checked = false;
    checkAll.indeterminate = false;
  }
  const checkboxes = document.querySelectorAll('.' + type + '-row-checkbox');
  checkboxes.forEach(cb => {
    cb.checked = false;
  });
  updateBatchSelection(type);
}

// 1. \u666E\u901A\u8BA2\u9605\u6279\u91CF\u5220\u9664
async function batchDeletePlainGroups() {
  const checkedBoxes = Array.from(document.querySelectorAll('.plain-row-checkbox:checked'));
  const idsToDelete = checkedBoxes.map(cb => cb.value);
  if (idsToDelete.length === 0) {
    showToast('\u8BF7\u5148\u52FE\u9009\u9700\u8981\u5220\u9664\u7684\u666E\u901A\u8BA2\u9605\uFF01', 'info');
    return;
  }

  const confirmed = await showConfirmDialog({
    title: '\u6279\u91CF\u5220\u9664\u666E\u901A\u8BA2\u9605',
    message: '\u786E\u5B9A\u8981\u6279\u91CF\u5220\u9664\u9009\u4E2D\u7684 ' + idsToDelete.length + ' \u4E2A\u666E\u901A\u8BA2\u9605\u5417\uFF1F\u5220\u9664\u540E\u76F8\u5173\u5BA2\u6237\u7AEF\u5C06\u65E0\u6CD5\u7EE7\u7EED\u62C9\u53D6\u8282\u70B9\uFF01',
    icon: '\u{1F5D1}\uFE0F',
    confirmText: '\u786E\u8BA4\u6279\u91CF\u5220\u9664 (' + idsToDelete.length + ')',
    confirmType: 'danger'
  });

  if (!confirmed) return;

  showLoading('\u6B63\u5728\u6279\u91CF\u5220\u9664\u9009\u4E2D\u7684\u666E\u901A\u8BA2\u9605\uFF0C\u8BF7\u7A0D\u5019...');

  try {
    const res = await fetch('/api/custom-groups/batch-delete', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ids: idsToDelete })
    });
    if (res.ok) {
      showToast('\u5DF2\u6210\u529F\u6279\u91CF\u5220\u9664 ' + idsToDelete.length + ' \u4E2A\u666E\u901A\u8BA2\u9605\uFF01', 'success');
      setTimeout(() => {
        window.location.hash = '#custom-sub';
        location.reload();
      }, 600);
    } else if (res.status === 401) {
      hideLoading();
      showToast('\u767B\u5F55\u4F1A\u8BDD\u5DF2\u8D85\u65F6\uFF0C\u8BF7\u91CD\u65B0\u767B\u5F55\uFF01', 'error');
      setTimeout(() => location.href = '/login', 1200);
    } else {
      hideLoading();
      showToast('\u6279\u91CF\u5220\u9664\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5', 'error');
    }
  } catch (err) {
    hideLoading();
    showToast('\u8BF7\u6C42\u5F02\u5E38: ' + err.message, 'error');
  }
}

// 2. CF \u4F18\u9009\u8BA2\u9605\u6279\u91CF\u5220\u9664
async function batchDeleteCfGroups() {
  const checkedBoxes = Array.from(document.querySelectorAll('.cf-row-checkbox:checked'));
  const idsToDelete = checkedBoxes.map(cb => cb.value);
  if (idsToDelete.length === 0) {
    showToast('\u8BF7\u5148\u52FE\u9009\u9700\u8981\u5220\u9664\u7684 CF \u4F18\u9009\u8BA2\u9605\uFF01', 'info');
    return;
  }

  const confirmed = await showConfirmDialog({
    title: '\u6279\u91CF\u5220\u9664 CF \u4F18\u9009\u8BA2\u9605',
    message: '\u786E\u5B9A\u8981\u6279\u91CF\u5220\u9664\u9009\u4E2D\u7684 ' + idsToDelete.length + ' \u4E2A CF \u4F18\u9009\u8BA2\u9605\u5417\uFF1F\u5220\u9664\u540E\u76F8\u5173\u5BA2\u6237\u7AEF\u5C06\u65E0\u6CD5\u83B7\u53D6\u4F18\u9009\u8282\u70B9\uFF01',
    icon: '\u{1F5D1}\uFE0F',
    confirmText: '\u786E\u8BA4\u6279\u91CF\u5220\u9664 (' + idsToDelete.length + ')',
    confirmType: 'danger'
  });

  if (!confirmed) return;

  showLoading('\u6B63\u5728\u6279\u91CF\u5220\u9664\u9009\u4E2D\u7684 CF \u4F18\u9009\u8BA2\u9605\uFF0C\u8BF7\u7A0D\u5019...');

  try {
    const res = await fetch('/api/cf-groups/batch-delete', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ids: idsToDelete })
    });
    if (res.ok) {
      showToast('\u5DF2\u6210\u529F\u6279\u91CF\u5220\u9664 ' + idsToDelete.length + ' \u4E2A CF \u4F18\u9009\u8BA2\u9605\uFF01', 'success');
      setTimeout(() => {
        window.location.hash = '#cf-sub';
        location.reload();
      }, 600);
    } else if (res.status === 401) {
      hideLoading();
      showToast('\u767B\u5F55\u4F1A\u8BDD\u5DF2\u8D85\u65F6\uFF0C\u8BF7\u91CD\u65B0\u767B\u5F55\uFF01', 'error');
      setTimeout(() => location.href = '/login', 1200);
    } else {
      hideLoading();
      showToast('\u6279\u91CF\u5220\u9664\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5', 'error');
    }
  } catch (err) {
    hideLoading();
    showToast('\u8BF7\u6C42\u5F02\u5E38: ' + err.message, 'error');
  }
}

// \u767D\u540D\u5355\u6279\u91CF\u79FB\u9664
async function batchDeleteWhitelistIPs() {
  const checkedBoxes = Array.from(document.querySelectorAll('.whitelist-row-checkbox:checked'));
  const ipsToDelete = checkedBoxes.map(cb => cb.value.trim()).filter(Boolean);
  if (ipsToDelete.length === 0) {
    showToast('\u8BF7\u5148\u52FE\u9009\u9700\u8981\u79FB\u51FA\u767D\u540D\u5355\u7684 IP\uFF01', 'info');
    return;
  }

  const confirmed = await showConfirmDialog({
    title: '\u6279\u91CF\u79FB\u9664 IP \u767D\u540D\u5355',
    message: '\u786E\u5B9A\u8981\u6279\u91CF\u5C06\u9009\u4E2D\u7684 ' + ipsToDelete.length + ' \u4E2A IP \u4ECE\u767D\u540D\u5355\u4E2D\u79FB\u9664\u5417\uFF1F',
    icon: '\u26A0\uFE0F',
    confirmText: '\u786E\u8BA4\u6279\u91CF\u79FB\u9664 (' + ipsToDelete.length + ')',
    confirmType: 'danger'
  });
  if (!confirmed) return;

  showLoading('\u6B63\u5728\u6279\u91CF\u79FB\u9664\u9009\u4E2D\u767D\u540D\u5355 IP\uFF0C\u8BF7\u7A0D\u5019...');

  const currentIPs = whitelistIPsData.filter(ip => !ipsToDelete.includes(ip));
  try {
    const res = await fetch('/api/whitelist-ips', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ips: currentIPs })
    });
    if (res.ok) {
      showToast('\u5DF2\u6210\u529F\u79FB\u9664\u9009\u4E2D\u7684 ' + ipsToDelete.length + ' \u4E2A\u767D\u540D\u5355 IP', 'success');
      setTimeout(() => {
        window.location.hash = '#ip-whitelist';
        location.reload();
      }, 600);
    } else {
      hideLoading();
      showToast('\u6279\u91CF\u79FB\u9664\u767D\u540D\u5355\u5931\u8D25', 'error');
    }
  } catch (err) {
    hideLoading();
    showToast('\u8BF7\u6C42\u5F02\u5E38: ' + err.message, 'error');
  }
}

// \u9ED1\u540D\u5355\u6279\u91CF\u89E3\u5C01
async function batchDeleteBlacklistIPs() {
  const checkedBoxes = Array.from(document.querySelectorAll('.blacklist-row-checkbox:checked'));
  const ipsToDelete = checkedBoxes.map(cb => cb.value.trim()).filter(Boolean);
  if (ipsToDelete.length === 0) {
    showToast('\u8BF7\u5148\u52FE\u9009\u9700\u8981\u89E3\u9664\u62E6\u622A\u7684\u9ED1\u540D\u5355 IP\uFF01', 'info');
    return;
  }

  const confirmed = await showConfirmDialog({
    title: '\u6279\u91CF\u89E3\u9664 IP \u62E6\u622A',
    message: '\u786E\u5B9A\u8981\u6279\u91CF\u89E3\u5C01\u9009\u4E2D\u7684 ' + ipsToDelete.length + ' \u4E2A IP \u5417\uFF1F',
    icon: '\u{1F7E2}',
    confirmText: '\u786E\u8BA4\u6279\u91CF\u89E3\u9664 (' + ipsToDelete.length + ')',
    confirmType: 'primary'
  });
  if (!confirmed) return;

  showLoading('\u6B63\u5728\u6279\u91CF\u89E3\u9664\u9009\u4E2D IP \u62E6\u622A\uFF0C\u8BF7\u7A0D\u5019...');

  const currentIPs = blockedIPsData.filter(ip => !ipsToDelete.includes(ip));
  try {
    const res = await fetch('/api/blocked-ips', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ips: currentIPs })
    });
    if (res.ok) {
      showToast('\u5DF2\u6210\u529F\u89E3\u9664\u9009\u4E2D\u7684 ' + ipsToDelete.length + ' \u4E2A IP \u62E6\u622A', 'success');
      setTimeout(() => {
        window.location.hash = '#ip-blacklist';
        location.reload();
      }, 600);
    } else {
      hideLoading();
      showToast('\u6279\u91CF\u89E3\u5C01\u9ED1\u540D\u5355\u5931\u8D25', 'error');
    }
  } catch (err) {
    hideLoading();
    showToast('\u8BF7\u6C42\u5F02\u5E38: ' + err.message, 'error');
  }
}
const batchDeleteBlockedIPs = batchDeleteBlacklistIPs;

// 3. \u8BBF\u95EE\u65E5\u5FD7\u6279\u91CF\u5220\u9664
async function batchDeleteLogs() {
  const checkedBoxes = Array.from(document.querySelectorAll('.logs-row-checkbox:checked'));
  const indicesToDelete = checkedBoxes.map(cb => parseInt(cb.value, 10)).filter(n => !isNaN(n));
  if (indicesToDelete.length === 0) {
    showToast('\u8BF7\u5148\u52FE\u9009\u9700\u8981\u5220\u9664\u7684\u8BBF\u95EE\u65E5\u5FD7\u8BB0\u5F55\uFF01', 'info');
    return;
  }

  const confirmed = await showConfirmDialog({
    title: '\u6279\u91CF\u5220\u9664\u8BBF\u95EE\u65E5\u5FD7',
    message: '\u786E\u5B9A\u8981\u6279\u91CF\u5220\u9664\u9009\u4E2D\u7684 ' + indicesToDelete.length + ' \u6761\u8BBF\u95EE\u65E5\u5FD7\u8BB0\u5F55\u5417\uFF1F\u5220\u9664\u540E\u4E0D\u53EF\u6062\u590D\u3002',
    icon: '\u{1F5D1}\uFE0F',
    confirmText: '\u786E\u8BA4\u6279\u91CF\u5220\u9664 (' + indicesToDelete.length + ')',
    confirmType: 'danger'
  });

  if (!confirmed) return;

  showLoading('\u6B63\u5728\u6279\u91CF\u5220\u9664\u9009\u4E2D\u7684\u8BBF\u95EE\u65E5\u5FD7\uFF0C\u8BF7\u7A0D\u5019...');

  try {
    const res = await fetch('/api/logs/batch-delete', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ indices: indicesToDelete })
    });
    if (res.ok) {
      showToast('\u5DF2\u6210\u529F\u6279\u91CF\u5220\u9664 ' + indicesToDelete.length + ' \u6761\u8BBF\u95EE\u65E5\u5FD7\uFF01', 'success');
      setTimeout(() => location.reload(), 600);
    } else {
      hideLoading();
      showToast('\u6279\u91CF\u5220\u9664\u65E5\u5FD7\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5', 'error');
    }
  } catch (err) {
    hideLoading();
    showToast('\u8BF7\u6C42\u5F02\u5E38: ' + err.message, 'error');
  }
}

// \u6E05\u7A7A\u6240\u6709\u8BBF\u95EE\u65E5\u5FD7
async function clearAllLogs() {
  const confirmed = await showConfirmDialog({
    title: '\u6E05\u7A7A\u8BBF\u95EE\u65E5\u5FD7',
    message: '\u786E\u5B9A\u8981\u6E05\u7A7A\u5168\u90E8\u5BA2\u6237\u7AEF\u8BBF\u95EE\u5386\u53F2\u8BB0\u5F55\u5417\uFF1F\u6E05\u7A7A\u540E\u4E0D\u53EF\u6062\u590D\u3002',
    icon: '\u{1F5D1}\uFE0F',
    confirmText: '\u6E05\u7A7A\u65E5\u5FD7',
    confirmType: 'danger'
  });
  if (!confirmed) return;

  showLoading('\u6B63\u5728\u6E05\u7A7A\u5168\u90E8\u8BBF\u95EE\u5386\u53F2\u65E5\u5FD7\uFF0C\u8BF7\u7A0D\u5019...');

  try {
    const res = await fetch('/api/clear-logs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    });
    if (res.ok) {
      showToast('\u5DF2\u6E05\u7A7A\u6240\u6709\u8BBF\u95EE\u65E5\u5FD7', 'success');
      setTimeout(() => location.reload(), 600);
    } else {
      hideLoading();
      showToast('\u6E05\u7A7A\u65E5\u5FD7\u5931\u8D25', 'error');
    }
  } catch (err) {
    hideLoading();
    showToast('\u8BF7\u6C42\u5F02\u5E38: ' + err.message, 'error');
  }
}

// \u5237\u65B0\u8BBF\u95EE\u65E5\u5FD7\uFF08\u91CD\u8F7D\u9875\u9762\u62C9\u53D6\u6700\u65B0\u8BB0\u5F55\uFF0C\u671F\u95F4\u663E\u793A\u5168\u5C40\u52A0\u8F7D\u8499\u7248\uFF09
function refreshLogs() {
  showLoading('\u6B63\u5728\u5237\u65B0\u8BBF\u95EE\u65E5\u5FD7\uFF0C\u8BF7\u7A0D\u5019...');
  setTimeout(() => location.reload(), 300);
}

// ==========================================
// \u{1F4C4} \u901A\u7528\u524D\u7AEF\u96F6\u4F9D\u8D56\u81EA\u9002\u5E94\u8868\u683C\u7FFB\u9875\u7CFB\u7EDF (\u652F\u6301\u52A8\u6001\u6761\u4EF6\u7B5B\u9009)
// ==========================================
class TablePaginator {
  constructor(tableId, rowClass, paginationId, defaultPageSize = 10, type = '') {
    this.tableBody = document.getElementById(tableId);
    this.rowClass = rowClass;
    this.paginationContainer = document.getElementById(paginationId);
    this.pageSize = defaultPageSize;
    this.currentPage = 1;
    this.filterFn = null;
    this.type = type || (rowClass ? rowClass.replace(/-table-row$/, '') : '');
    this.init();
  }

  getAllRows() {
    return Array.from(document.querySelectorAll('.' + this.rowClass));
  }

  getRows() {
    const all = this.getAllRows();
    if (typeof this.filterFn === 'function') {
      return all.filter(this.filterFn);
    }
    return all;
  }

  setFilter(fn) {
    this.filterFn = typeof fn === 'function' ? fn : null;
    this.currentPage = 1;
    this.render();
  }

  init() {
    if (!this.tableBody || !this.paginationContainer) return;
    this.render();
  }

  setPage(page) {
    const rows = this.getRows();
    const totalPages = Math.ceil(rows.length / this.pageSize) || 1;
    if (page < 1) page = 1;
    if (page > totalPages) page = totalPages;
    this.currentPage = page;
    this.render();
    if (this.tableBody) {
      const container = this.tableBody.closest('.table-container') || this.tableBody.closest('.section-card');
      if (container && typeof container.scrollIntoView === 'function') {
        container.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }
  }

  setPageSize(size) {
    this.pageSize = parseInt(size, 10) || 10;
    this.currentPage = 1;
    this.render();
  }

  render() {
    const allRows = this.getAllRows();
    const matchedRows = this.getRows();
    const total = matchedRows.length;
    const emptyFilterRow = document.getElementById(this.rowClass.replace('-row', '-empty-filter-row'));

    if (total <= 0) {
      allRows.forEach(r => r.style.display = 'none');
      this.paginationContainer.style.display = 'none';
      if (emptyFilterRow) {
        if (allRows.length > 0) {
          emptyFilterRow.style.display = '';
        }
      }
      if (this.type && typeof updateBatchSelection === 'function') {
        updateBatchSelection(this.type);
      }
      return;
    }

    if (emptyFilterRow) {
      emptyFilterRow.style.display = 'none';
    }

    // \u9690\u85CF\u4E0D\u6EE1\u8DB3\u7B5B\u9009\u6761\u4EF6\u7684\u884C
    allRows.forEach(row => {
      if (!matchedRows.includes(row)) {
        row.style.display = 'none';
      }
    });

    this.paginationContainer.style.display = 'flex';

    const totalPages = Math.max(1, Math.ceil(total / this.pageSize));
    if (this.currentPage > totalPages) this.currentPage = totalPages;

    const start = (this.currentPage - 1) * this.pageSize;
    const end = start + this.pageSize;

    // \u5206\u9875\u663E\u793A\u5F53\u524D\u5339\u914D\u884C
    matchedRows.forEach((row, index) => {
      if (index >= start && index < end) {
        row.style.display = '';
      } else {
        row.style.display = 'none';
      }
    });

    // \u7FFB\u9875\u6216\u7B5B\u9009\u540E\u66F4\u65B0\u5168\u9009\u72B6\u6001
    if (this.type && typeof updateBatchSelection === 'function') {
      updateBatchSelection(this.type);
    }

    const displayStart = start + 1;
    const displayEnd = Math.min(total, end);

    // \u6E32\u67D3\u5206\u9875\u6309\u94AE
    let pageButtonsHtml = '';
    const maxButtons = 5;
    let startPage = Math.max(1, this.currentPage - Math.floor(maxButtons / 2));
    let endPage = Math.min(totalPages, startPage + maxButtons - 1);
    if (endPage - startPage + 1 < maxButtons) {
      startPage = Math.max(1, endPage - maxButtons + 1);
    }

    for (let p = startPage; p <= endPage; p++) {
      pageButtonsHtml += '<button class="pagination-btn ' + (p === this.currentPage ? 'active' : '') + '" onclick="window.changeTablePage(\\'' + this.rowClass + '\\', ' + p + ')">' + p + '</button>';
    }

    const selectOptions = [5, 10, 20, 50, 100].map(s => {
      return '<option value="' + s + '" ' + (this.pageSize === s ? 'selected' : '') + '>' + s + ' \u6761/\u9875</option>';
    }).join('');

    this.paginationContainer.innerHTML = 
      '<div class="pagination-info">' +
        '<span>\u663E\u793A <strong>' + displayStart + '-' + displayEnd + '</strong> / \u5171 <strong>' + total + '</strong> \u6761</span>' +
        '<select class="pagination-select" onchange="window.changeTablePageSize(\\'' + this.rowClass + '\\', this.value)">' +
          selectOptions +
        '</select>' +
      '</div>' +
      '<div class="pagination-controls">' +
        '<button class="pagination-btn" onclick="window.changeTablePage(\\'' + this.rowClass + '\\', 1)" ' + (this.currentPage <= 1 ? 'disabled' : '') + ' title="\u9996\u9875">\u23EE\uFE0F</button>' +
        '<button class="pagination-btn" onclick="window.changeTablePage(\\'' + this.rowClass + '\\', ' + (this.currentPage - 1) + ')" ' + (this.currentPage <= 1 ? 'disabled' : '') + ' title="\u4E0A\u4E00\u9875">\u25C0</button>' +
        pageButtonsHtml +
        '<button class="pagination-btn" onclick="window.changeTablePage(\\'' + this.rowClass + '\\', ' + (this.currentPage + 1) + ')" ' + (this.currentPage >= totalPages ? 'disabled' : '') + ' title="\u4E0B\u4E00\u9875">\u25B6</button>' +
        '<button class="pagination-btn" onclick="window.changeTablePage(\\'' + this.rowClass + '\\', ' + totalPages + ')" ' + (this.currentPage >= totalPages ? 'disabled' : '') + ' title="\u672B\u9875">\u23ED\uFE0F</button>' +
      '</div>';
  }
}

window._paginators = {};
window.changeTablePage = function(rowClass, page) {
  if (window._paginators[rowClass]) {
    window._paginators[rowClass].setPage(page);
  }
};
window.changeTablePageSize = function(rowClass, size) {
  if (window._paginators[rowClass]) {
    window._paginators[rowClass].setPageSize(size);
  }
};

// ==========================================
// \u{1F50D} \u65E5\u5FD7\u8868\u683C\u591A\u6761\u4EF6\u8FC7\u6EE4\u903B\u8F91
// ==========================================
function applyLogsFilter() {
  const keywordInput = document.getElementById('logs-filter-keyword');
  const clearBtn = document.getElementById('logs-keyword-clear');
  const statusSelect = document.getElementById('logs-filter-status');
  const typeSelect = document.getElementById('logs-filter-type');
  const ipTypeSelect = document.getElementById('logs-filter-ip-type');
  const statsEl = document.getElementById('logs-filter-stats');

  const keyword = (keywordInput ? keywordInput.value.trim().toLowerCase() : '');
  if (clearBtn) {
    clearBtn.style.display = keyword ? 'block' : 'none';
  }

  const status = statusSelect ? statusSelect.value : '';
  const typeVal = typeSelect ? typeSelect.value : '';
  const ipTypeVal = ipTypeSelect ? ipTypeSelect.value : '';

  const paginator = window._paginators ? window._paginators['logs-table-row'] : null;

  const filterFn = function(row) {
    const ip = (row.dataset.ip || '').toLowerCase();
    const location = (row.dataset.location || '').toLowerCase();
    const rowStatus = String(row.dataset.status || '');
    const path = (row.dataset.path || '').toLowerCase();
    const rowType = (row.dataset.type || '').toLowerCase();
    const ua = (row.dataset.ua || '').toLowerCase();
    const isWhite = row.dataset.whitelisted === '1';
    const isBlock = row.dataset.blocked === '1';

    // 1. \u72B6\u6001\u7801\u8FC7\u6EE4
    if (status && rowStatus !== status) {
      return false;
    }

    // 2. IP \u7C7B\u522B\u8FC7\u6EE4
    if (ipTypeVal === 'whitelist' && !isWhite) return false;
    if (ipTypeVal === 'blocked' && !isBlock) return false;
    if (ipTypeVal === 'normal' && (isWhite || isBlock)) return false;

    // 3. \u8BF7\u6C42\u7C7B\u578B\u8FC7\u6EE4
    if (typeVal) {
      if (typeVal === 'sub') {
        if (!rowType.includes('\u8BA2\u9605') && !path.includes('/sub')) return false;
      } else if (typeVal === 'ban') {
        if (!rowType.includes('\u62E6\u622A') && !rowType.includes('\u5C01\u7981') && rowStatus !== '403') return false;
      } else if (typeVal === 'login_fail') {
        if (!rowType.includes('\u5BC6\u7801') && !rowType.includes('\u9A8C\u8BC1\u7801') && !rowType.includes('\u767B\u5F55')) return false;
      } else if (typeVal === 'probe') {
        if (!rowType.includes('\u63A2\u6D4B') && !rowType.includes('\u871C\u7F50') && !rowType.includes('waf')) return false;
      } else if (typeVal === 'not_found') {
        if (!rowType.includes('\u4E0D\u5B58\u5728') && rowStatus !== '404') return false;
      }
    }

    // 4. \u5173\u952E\u8BCD\u6A21\u7CCA\u68C0\u7D22 (\u5339\u914D IP\u3001\u5730\u7406\u4F4D\u7F6E\u3001\u8DEF\u5F84\u3001\u7C7B\u578B\u8BF4\u660E\u3001User-Agent\u3001\u72B6\u6001)
    if (keyword) {
      const matchIp = ip.includes(keyword);
      const matchLoc = location.includes(keyword);
      const matchPath = path.includes(keyword);
      const matchType = rowType.includes(keyword);
      const matchUa = ua.includes(keyword);
      const matchStatus = rowStatus.includes(keyword);
      if (!matchIp && !matchLoc && !matchPath && !matchType && !matchUa && !matchStatus) {
        return false;
      }
    }

    return true;
  };

  if (paginator) {
    paginator.setFilter(filterFn);
    const allCount = paginator.getAllRows().length;
    const matchedCount = paginator.getRows().length;
    if (statsEl) {
      if (keyword || status || typeVal || ipTypeVal) {
        statsEl.innerHTML = '\u5DF2\u7B5B\u9009\u51FA <strong>' + matchedCount + '</strong> / \u5171 <strong>' + allCount + '</strong> \u6761\u8BB0\u5F55';
      } else {
        statsEl.innerHTML = '\u663E\u793A <strong>' + matchedCount + '</strong> / \u5171 <strong>' + allCount + '</strong> \u6761\u8BB0\u5F55';
      }
    }
  }
}

function clearLogsKeyword() {
  const kw = document.getElementById('logs-filter-keyword');
  if (kw) kw.value = '';
  applyLogsFilter();
}

function resetLogsFilter() {
  const kw = document.getElementById('logs-filter-keyword');
  const st = document.getElementById('logs-filter-status');
  const tp = document.getElementById('logs-filter-type');
  const ipt = document.getElementById('logs-filter-ip-type');
  if (kw) kw.value = '';
  if (st) st.value = '';
  if (tp) tp.value = '';
  if (ipt) ipt.value = '';
  applyLogsFilter();
}

// ==========================================
// \u23F1\uFE0F \u4F1A\u8BDD\u6709\u6548\u671F (10\u5206\u949F) \u4E0E\u6D3B\u8DC3\u81EA\u52A8\u7EED\u671F\u673A\u5236
// ==========================================
let sessionRemainingSeconds = 10 * 60; // 10 \u5206\u949F = 600 \u79D2
let sessionCountdownInterval = null;

function updateSessionCountdownDisplay() {
  const textEl = document.getElementById('session-countdown-text');
  const badgeEl = document.getElementById('session-countdown-badge');
  if (!textEl) return;

  if (sessionRemainingSeconds <= 0) {
    textEl.innerText = '\u5DF2\u8D85\u65F6';
    if (badgeEl) {
      badgeEl.style.color = '#dc2626';
      badgeEl.style.background = 'rgba(220, 38, 38, 0.1)';
      badgeEl.style.borderColor = 'rgba(220, 38, 38, 0.25)';
    }
    clearInterval(sessionCountdownInterval);
    showToast('\u767B\u5F55\u4F1A\u8BDD\u5DF2\u8D85\u65F6 (10\u5206\u949F\u65E0\u64CD\u4F5C)\uFF0C\u6B63\u5728\u8FD4\u56DE\u767B\u5F55\u9875...', 'error', 3000);
    setTimeout(() => {
      location.href = '/login';
    }, 1500);
    return;
  }

  const mins = Math.floor(sessionRemainingSeconds / 60);
  const secs = sessionRemainingSeconds % 60;
  textEl.innerText = (mins < 10 ? '0' : '') + mins + ':' + (secs < 10 ? '0' : '') + secs;

  if (sessionRemainingSeconds <= 120) {
    // \u5269\u4F59\u6700\u540E 2 \u5206\u949F\u6807\u9EC4\u63D0\u9192
    if (badgeEl) {
      badgeEl.style.color = '#d97706';
      badgeEl.style.background = 'rgba(217, 119, 6, 0.1)';
      badgeEl.style.borderColor = 'rgba(217, 119, 6, 0.25)';
    }
  } else {
    if (badgeEl) {
      badgeEl.style.color = '#0284c7';
      badgeEl.style.background = 'rgba(2, 132, 199, 0.1)';
      badgeEl.style.borderColor = 'rgba(2, 132, 199, 0.25)';
    }
  }
}

// \u4E1A\u52A1\u64CD\u4F5C\u54CD\u5E94\u540E\u81EA\u52A8\u91CD\u7F6E 10 \u5206\u949F\u5012\u8BA1\u65F6
function resetSessionCountdown() {
  sessionRemainingSeconds = 10 * 60;
  updateSessionCountdownDisplay();
}

function initSessionActivityTracker() {
  updateSessionCountdownDisplay();
  
  if (sessionCountdownInterval) clearInterval(sessionCountdownInterval);
  sessionCountdownInterval = setInterval(() => {
    sessionRemainingSeconds--;
    updateSessionCountdownDisplay();
  }, 1000);
}

function initAllTablePaginators() {
  window._paginators['plain-table-row'] = new TablePaginator('plain-table-body', 'plain-table-row', 'plain-table-pagination', 10, 'plain');
  window._paginators['cf-table-row'] = new TablePaginator('cf-table-body', 'cf-table-row', 'cf-table-pagination', 10, 'cf');
  window._paginators['logs-table-row'] = new TablePaginator('logs-table-body', 'logs-table-row', 'logs-table-pagination', 10, 'logs');
  window._paginators['whitelist-table-row'] = new TablePaginator('whitelist-table-body', 'whitelist-table-row', 'whitelist-table-pagination', 10, 'whitelist');
  window._paginators['blacklist-table-row'] = new TablePaginator('blacklist-table-body', 'blacklist-table-row', 'blacklist-table-pagination', 10, 'blacklist');
}

// \u9875\u9762\u52A0\u8F7D\u5B8C\u6210\u540E\u7ACB\u5373\u521D\u59CB\u5316\u6240\u6709\u8868\u683C\u5206\u9875\u5668\u4E0E\u4F1A\u8BDD\u4FDD\u6D3B\u673A\u5236
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    initAllTablePaginators();
    initSessionActivityTracker();
  });
} else {
  initAllTablePaginators();
  initSessionActivityTracker();
}

// \u9000\u51FA\u767B\u5F55\u4E8C\u6B21\u786E\u8BA4\u5F39\u6846
async function handleLogout() {
  const confirmed = await showConfirmDialog({
    title: '\u9000\u51FA\u767B\u5F55',
    message: '\u786E\u5B9A\u8981\u9000\u51FA\u8BA2\u9605\u63A7\u5236\u53F0\u5417\uFF1F\u9000\u51FA\u540E\u9700\u91CD\u65B0\u8F93\u5165\u7BA1\u7406\u5458\u5BC6\u7801\u624D\u80FD\u767B\u5F55\u3002',
    icon: '\u{1F6AA}',
    confirmText: '\u786E\u8BA4\u9000\u51FA',
    confirmType: 'danger'
  });
  if (confirmed) {
    window.location.href = '/logout';
  }
}
`;function Tt(e){return e==null?"":String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Re(e,t,o){return`
    <!-- \u89C6\u56FE 1: \u666E\u901A\u8BA2\u9605\u7BA1\u7406 -->
    <section class="tab-content active" id="tab-custom-sub">
      <div class="section-card">
        <div class="section-header">
          <h2 class="section-title">\u{1F4E6} \u666E\u901A\u8BA2\u9605\u5217\u8868</h2>
          <button class="btn-action btn-success" onclick="openAddGroupModal()">+ \u6DFB\u52A0\u65B0\u8BA2\u9605</button>
        </div>
        <p class="section-desc">\u6BCF\u4E2A\u8BA2\u9605\u5747\u5206\u914D\u72EC\u7ACB\u7684\u4E13\u5C5E\u8BA2\u9605\u76F4\u8FDE\u77ED\u94FE\u63A5\uFF08\u652F\u6301\u5355\u6B21\u6216\u9650\u5236\u6B21\u6570\u8BBF\u95EE\uFF09\uFF0C\u8FBE\u5230\u6B21\u6570\u4E0A\u9650\u540E\u81EA\u52A8\u7269\u7406\u9500\u6BC1\u3002</p>

        <!-- \u6279\u91CF\u64CD\u4F5C\u5DE5\u5177\u680F -->
        <div class="batch-toolbar" id="plain-batch-toolbar">
          <div class="batch-toolbar-info">
            <span>\u2611\uFE0F \u5DF2\u9009\u4E2D <strong id="plain-selected-count">0</strong> \u4E2A\u8BA2\u9605</span>
          </div>
          <div class="batch-toolbar-actions">
            <button type="button" class="btn-action btn-secondary" style="height: 32px; font-size: 12px; padding: 0 10px;" onclick="clearBatchSelection('plain')">\u53D6\u6D88\u9009\u62E9</button>
            <button type="button" class="btn-action btn-danger" style="height: 32px; font-size: 12px; padding: 0 12px;" onclick="batchDeletePlainGroups()">\u{1F5D1}\uFE0F \u6279\u91CF\u5220\u9664\u9009\u4E2D</button>
          </div>
        </div>

        <!-- \u666E\u901A\u8BA2\u9605\u5217\u8868\u8868\u683C -->
        <div class="table-container">
          <table class="data-table">
            <thead>
              <tr>
                <th class="checkbox-cell">
                  <input type="checkbox" class="table-checkbox" id="plain-check-all" onchange="toggleAllCheckboxes('plain', this.checked)" title="\u5168\u9009 / \u53CD\u9009\u5F53\u524D\u9875" />
                </th>
                <th style="min-width: 260px;">\u72EC\u7ACB\u76F4\u8FDE\u8BA2\u9605\u94FE\u63A5</th>
                <th style="width: 170px; white-space: nowrap;">\u8BBF\u95EE\u9650\u5236 (\u5DF2\u8BBF\u95EE / \u4E0A\u9650)</th>
                <th style="min-width: 140px; white-space: nowrap;">\u8BA2\u9605\u5907\u6CE8 / \u540D\u79F0</th>
                <th style="width: 180px; text-align: right; white-space: nowrap;">\u64CD\u4F5C</th>
              </tr>
            </thead>
            <tbody id="plain-table-body">
              ${o.length===0?`
                <tr>
                  <td colspan="5" style="text-align: center; color: var(--text-muted); padding: 36px;">
                    \u6682\u65E0\u666E\u901A\u8BA2\u9605\uFF0C\u70B9\u51FB\u53F3\u4E0A\u89D2 \u201C+ \u6DFB\u52A0\u65B0\u8BA2\u9605\u201D \u5F00\u59CB\u521B\u5EFA
                  </td>
                </tr>
              `:o.map((n,a)=>{let s=`${e}/${n.id}${t?`?token=${encodeURIComponent(t)}`:""}`,i=n.maxViews!==void 0&&n.maxViews!==null&&n.maxViews>0?n.maxViews:0,c=n.views||0,d=Tt(n.name||"\u672A\u547D\u540D\u8BA2\u9605"),u=Tt(n.id),h=n.nodes?n.nodes.split(`
`).map(p=>p.trim()).filter(Boolean).length:0;return`
                  <tr class="plain-table-row" data-index="${a}" data-id="${u}">
                    <td class="checkbox-cell">
                      <input type="checkbox" class="table-checkbox plain-row-checkbox" value="${u}" onchange="updateBatchSelection('plain')" />
                    </td>
                    <td>
                      <div class="copy-box" style="gap: 6px;">
                        <input type="text" class="copy-input" id="plain-link-${a}" value="${Tt(s)}" readonly style="padding: 6px 10px; font-size: 12px; width: 100%; min-width: 160px;" />
                        <button class="btn-action" style="height: 32px; padding: 0 10px; font-size: 12px; flex-shrink: 0;" onclick="copyText('plain-link-${a}')">\u{1F4CB} \u590D\u5236</button>
                      </div>
                    </td>
                    <td style="white-space: nowrap;">
                      ${i>0?`
                        <span class="node-count-badge badge-limit">
                          \u{1F525} ${c} / ${i} \u6B21
                        </span>
                      `:`
                        <span class="node-count-badge badge-unlimited">
                          \u267E\uFE0F \u65E0\u9650\u5236 (${c} \u6B21)
                        </span>
                      `}
                    </td>
                    <td style="font-weight: 600; color: var(--text-title); font-size: 14px;" title="${d}">
                      <div style="display: flex; align-items: center; gap: 6px; flex-wrap: wrap;">
                        <span>${d}</span>
                        ${h>0?`
                          <span class="node-count-badge" style="background: #eef2ff; color: #4338ca; font-size: 11px;">
                            \u{1F4E6} ${h} \u4E2A\u8282\u70B9
                          </span>
                        `:`
                          <span class="node-count-badge" style="background: #fee2e2; color: #b91c1c; font-size: 11px;">
                            \u26A0\uFE0F 0 \u4E2A\u8282\u70B9
                          </span>
                        `}
                        ${n.allowedCountries&&n.allowedCountries.length>0?`
                          <span class="node-count-badge" style="background: #e0f2fe; color: #0369a1; font-size: 11px;" title="\u4EC5\u5F00\u653E\u6307\u5B9A\u56FD\u5BB6: ${Tt(n.allowedCountries.join(", "))}">
                            \u{1F30D} ${Tt(n.allowedCountries.join(", "))}
                          </span>
                        `:""}
                      </div>
                    </td>
                    <td style="text-align: right; white-space: nowrap;">
                      <div class="table-actions">
                        <button class="btn-action btn-secondary" style="height: 32px; padding: 0 12px; font-size: 12px;" onclick="openEditGroupModal('${u}')">\u270F\uFE0F \u7F16\u8F91</button>
                        <button class="btn-action btn-danger" style="height: 32px; padding: 0 12px; font-size: 12px;" onclick="deleteGroup('${u}')">\u{1F5D1}\uFE0F \u5220\u9664</button>
                      </div>
                    </td>
                  </tr>
                `}).join("")}
            </tbody>
          </table>
          <div class="table-pagination" id="plain-table-pagination" style="display: none;"></div>
        </div>
      </div>
    </section>

    <!-- \u6DFB\u52A0/\u7F16\u8F91\u666E\u901A\u8BA2\u9605\u62BD\u5C49 (\u4ECE\u53F3\u4FA7\u6ED1\u51FA) -->
    <div class="drawer-overlay" id="group-modal">
      <div class="drawer-content">
        <div class="drawer-header">
          <h3 id="modal-group-title">\u6DFB\u52A0\u65B0\u666E\u901A\u8BA2\u9605</h3>
          <button class="drawer-close" onclick="closeGroupModal()">&times;</button>
        </div>
        <form onsubmit="submitGroupForm(event)" novalidate style="display: flex; flex-direction: column; flex: 1; height: calc(100% - 65px);">
          <input type="hidden" id="form-group-id" />
          <div class="drawer-body">
            <div class="form-field">
              <label>\u8BA2\u9605\u540D\u79F0 / \u5907\u6CE8 (\u6700\u591A30\u5B57):</label>
              <input type="text" id="form-group-name" class="form-input" placeholder="\u4F8B\u5982: \u9999\u6E2F\u81EA\u5EFA\u4E13\u7EBF / \u65E5\u672C\u5907\u7528\u8282\u70B9" maxlength="30" required />
            </div>
            <div class="form-field">
              <label>\u6700\u5927\u8BBF\u95EE\u6B21\u6570\u9650\u5236 (1~999 \u6B21\uFF0C\u8FBE\u5230\u6B21\u6570\u540E\u81EA\u52A8\u7269\u7406\u9500\u6BC1\u8BE5\u8BA2\u9605\uFF0C0 \u6216\u7559\u7A7A\u8868\u793A\u4E0D\u9650\u5236):</label>
              <input type="number" id="form-group-max-views" class="form-input" min="0" max="999" placeholder="0 (\u4E0D\u9650\u5236) \u6216\u8F93\u5165 1 ~ 999" />
            </div>
            <div class="form-field">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
                <label style="margin-bottom: 0;">\u5F00\u653E\u56FD\u5BB6/\u5730\u533A IP (\u53EF\u9009\uFF0C\u7559\u7A7A\u5219\u7EE7\u627F\u5168\u5C40\u914D\u7F6E):</label>
                <div style="display: flex; gap: 4px; flex-wrap: wrap;">
                  <button type="button" class="btn-action btn-secondary" style="height: 22px; font-size: 10px; padding: 0 6px;" onclick="addCountryToInput('form-group-allowed-countries', 'CN')">+CN</button>
                  <button type="button" class="btn-action btn-secondary" style="height: 22px; font-size: 10px; padding: 0 6px;" onclick="addCountryToInput('form-group-allowed-countries', 'HK')">+HK</button>
                  <button type="button" class="btn-action btn-secondary" style="height: 22px; font-size: 10px; padding: 0 6px;" onclick="addCountryToInput('form-group-allowed-countries', 'MO')">+MO</button>
                  <button type="button" class="btn-action btn-secondary" style="height: 22px; font-size: 10px; padding: 0 6px;" onclick="addCountryToInput('form-group-allowed-countries', 'TW')">+TW</button>
                  <button type="button" class="btn-action btn-secondary" style="height: 22px; font-size: 10px; padding: 0 6px;" onclick="addCountryToInput('form-group-allowed-countries', 'JP')">+JP</button>
                  <button type="button" class="btn-action btn-secondary" style="height: 22px; font-size: 10px; padding: 0 6px;" onclick="addCountryToInput('form-group-allowed-countries', 'SG')">+SG</button>
                  <button type="button" class="btn-action btn-secondary" style="height: 22px; font-size: 10px; padding: 0 6px;" onclick="addCountryToInput('form-group-allowed-countries', 'US')">+US</button>
                  <button type="button" class="btn-action btn-danger" style="height: 22px; font-size: 10px; padding: 0 6px;" onclick="clearInput('form-group-allowed-countries')">\u6E05\u7A7A</button>
                </div>
              </div>
              <input type="text" id="form-group-allowed-countries" class="form-input" placeholder="\u4F8B\u5982: CN, HK, JP (\u7559\u7A7A\u7EE7\u627F\u5168\u5C40\u5B89\u5168\u914D\u7F6E)" />
              <div style="font-size: 11px; color: var(--text-muted); margin-top: 4px;">
                <span>\u{1F4A1} \u5141\u8BB8\u8BBF\u95EE\u6B64\u8BA2\u9605\u7684 IP \u5730\u533A\u4EE3\u7801\uFF0C\u591A\u4E2A\u4EE5\u9017\u53F7\u5206\u9694\uFF1B\u7559\u7A7A\u5219\u4F7F\u7528\u5168\u5C40\u8BA2\u9605\u5B89\u5168\u914D\u7F6E</span>
              </div>
            </div>
            <div class="form-field">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                <label style="margin-bottom: 0;">\u8282\u70B9\u5217\u8868\uFF08\u4E00\u884C\u4E00\u4E2A\uFF0C\u652F\u6301\u591A\u534F\u8BAE\u6279\u91CF\u7C98\u8D34\uFF09:</label>
                <div style="display: flex; gap: 6px;">
                  <button type="button" class="btn-action btn-secondary" style="height: 26px; font-size: 11px; padding: 0 8px;" onclick="pasteClipboard('form-group-nodes')">\u{1F4CB} \u7C98\u8D34</button>
                  <button type="button" class="btn-action btn-danger" style="height: 26px; font-size: 11px; padding: 0 8px;" onclick="clearInput('form-group-nodes')">\u6E05\u7A7A</button>
                </div>
              </div>
              <textarea class="form-textarea" style="min-height: 240px; margin-bottom: 6px;" id="form-group-nodes" placeholder="\u5728\u6B64\u7C98\u8D34\u8BE5\u8BA2\u9605\u7684\u8282\u70B9\u94FE\u63A5...&#10;vless://...&#10;vmess://...&#10;ss://...&#10;trojan://..." oninput="updateNodeStats()" required></textarea>
              <div style="display: flex; justify-content: space-between; align-items: center; font-size: 12px; color: var(--text-muted); padding: 0 2px;">
                <span>\u{1F4A1} \u652F\u6301\u591A\u884C\u6279\u91CF\u7C98\u8D34</span>
                <span id="node-stats-info" style="color: var(--code-color); font-family: monospace; font-weight: 600;">0 \u4E2A\u5B57\u7B26 | 0 \u884C</span>
              </div>
            </div>
          </div>
          <div class="drawer-footer">
            <button type="button" class="btn-action btn-secondary" onclick="closeGroupModal()">\u53D6\u6D88</button>
            <button type="submit" class="btn-action btn-success">\u{1F4BE} \u4FDD\u5B58\u8BA2\u9605</button>
          </div>
        </form>
      </div>
    </div>
  `}function Ct(e){return e==null?"":String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function _e(e,t,o,n){return`
    <!-- \u89C6\u56FE 2: CF \u4F18\u9009\u8BA2\u9605\u7BA1\u7406 -->
    <section class="tab-content" id="tab-cf-sub">
      <div class="section-card">
        <div class="section-header">
          <h2 class="section-title">\u26A1 CF \u4F18\u9009\u8BA2\u9605\u5217\u8868</h2>
          <button class="btn-action btn-success" onclick="openAddCfGroupModal()">+ \u6DFB\u52A0\u4F18\u9009\u8BA2\u9605</button>
        </div>
        <p class="section-desc">\u652F\u6301\u521B\u5EFA\u591A\u4E2A\u4E0D\u540C\u7528\u9014\u7684 CF \u4F18\u9009\u8BA2\u9605\uFF0C\u6BCF\u4E2A\u8BA2\u9605\u53EF\u72EC\u7ACB\u6307\u5B9A\u57FA\u7840 VLESS \u6A21\u677F\u8282\u70B9\u3001\u5173\u8054\u4F18\u9009\u63A5\u53E3\u6E90\u53CA\u8BBF\u95EE\u6B21\u6570\u9650\u5236\u3002</p>

        <!-- \u6279\u91CF\u64CD\u4F5C\u5DE5\u5177\u680F -->
        <div class="batch-toolbar" id="cf-batch-toolbar">
          <div class="batch-toolbar-info">
            <span>\u2611\uFE0F \u5DF2\u9009\u4E2D <strong id="cf-selected-count">0</strong> \u4E2A\u4F18\u9009\u8BA2\u9605</span>
          </div>
          <div class="batch-toolbar-actions">
            <button type="button" class="btn-action btn-secondary" style="height: 32px; font-size: 12px; padding: 0 10px;" onclick="clearBatchSelection('cf')">\u53D6\u6D88\u9009\u62E9</button>
            <button type="button" class="btn-action btn-danger" style="height: 32px; font-size: 12px; padding: 0 12px;" onclick="batchDeleteCfGroups()">\u{1F5D1}\uFE0F \u6279\u91CF\u5220\u9664\u9009\u4E2D</button>
          </div>
        </div>

        <!-- CF \u4F18\u9009\u8BA2\u9605\u8868\u683C -->
        <div class="table-container">
          <table class="data-table">
            <thead>
              <tr>
                <th class="checkbox-cell">
                  <input type="checkbox" class="table-checkbox" id="cf-check-all" onchange="toggleAllCheckboxes('cf', this.checked)" title="\u5168\u9009 / \u53CD\u9009\u5F53\u524D\u9875" />
                </th>
                <th style="min-width: 260px;">\u72EC\u7ACB\u76F4\u8FDE\u8BA2\u9605\u94FE\u63A5</th>
                <th style="width: 170px; white-space: nowrap;">\u8BBF\u95EE\u9650\u5236 (\u5DF2\u8BBF\u95EE / \u4E0A\u9650)</th>
                <th style="min-width: 140px; white-space: nowrap;">\u8BA2\u9605\u5907\u6CE8 / \u540D\u79F0</th>
                <th style="width: 240px; text-align: right; white-space: nowrap;">\u64CD\u4F5C</th>
              </tr>
            </thead>
            <tbody id="cf-table-body">
              ${o.length===0?`
                <tr>
                  <td colspan="5" style="text-align: center; color: var(--text-muted); padding: 36px;">
                    \u6682\u65E0\u72EC\u7ACB CF \u4F18\u9009\u8BA2\u9605\uFF0C\u70B9\u51FB\u53F3\u4E0A\u89D2 \u201C+ \u6DFB\u52A0\u4F18\u9009\u8BA2\u9605\u201D \u521B\u5EFA\u4E2A\u6027\u5316\u4F18\u9009\u8BA2\u9605\u7EC4
                  </td>
                </tr>
              `:o.map((a,s)=>{let i=`${e}/${a.id}${t?`?token=${encodeURIComponent(t)}`:""}`,c=a.maxViews!==void 0&&a.maxViews!==null&&a.maxViews>0?a.maxViews:0,d=a.views||0,u=Ct(a.name||"\u672A\u547D\u540D\u4F18\u9009\u8BA2\u9605"),h=Ct(a.id),p=a.fixedHosts?a.fixedHosts.split(`
`).map(g=>g.trim()).filter(g=>g&&!g.startsWith("#")&&!g.startsWith("//")&&!g.startsWith(";")).length:0,m=a.useApiSources!==!1,b=Array.isArray(a.sources)?a.sources.length:0;return`
                  <tr class="cf-table-row" data-index="${s}" data-id="${h}">
                    <td class="checkbox-cell">
                      <input type="checkbox" class="table-checkbox cf-row-checkbox" value="${h}" onchange="updateBatchSelection('cf')" />
                    </td>
                    <td>
                      <div class="copy-box" style="gap: 6px;">
                        <input type="text" class="copy-input" id="cf-link-${s}" value="${Ct(i)}" readonly style="padding: 6px 10px; font-size: 12px; width: 100%; min-width: 160px;" />
                        <button class="btn-action" style="height: 32px; padding: 0 10px; font-size: 12px; flex-shrink: 0;" onclick="copyText('cf-link-${s}')">\u{1F4CB} \u590D\u5236</button>
                      </div>
                    </td>
                    <td style="white-space: nowrap;">
                      ${c>0?`
                        <span class="node-count-badge badge-limit">
                          \u{1F525} ${d} / ${c} \u6B21
                        </span>
                      `:`
                        <span class="node-count-badge badge-unlimited">
                          \u267E\uFE0F \u65E0\u9650\u5236 (${d} \u6B21)
                        </span>
                      `}
                    </td>
                    <td style="font-weight: 600; color: var(--text-title); font-size: 14px;" title="${u}">
                      <div style="display: flex; align-items: center; gap: 6px; flex-wrap: wrap;">
                        <span>${u}</span>
                        ${p>0?`
                          <span class="node-count-badge" style="background: #fef3c7; color: #b45309; font-size: 11px;" title="\u5F53\u524D\u8BA2\u9605\u7EC4\u5DF2\u56FA\u5B9A ${p} \u884C IP/\u57DF\u540D">
                            \u{1F4CC} ${p} \u4E2A\u56FA\u5B9A
                          </span>
                        `:""}
                        ${m?b>0?`
                          <span class="node-count-badge" style="background: #eef2ff; color: #4338ca; font-size: 11px;" title="\u8BE5\u8BA2\u9605\u5DF2\u72EC\u7ACB\u914D\u7F6E ${b} \u4E2A\u4F18\u9009\u63A5\u53E3\u6E90">
                            \u{1F4E1} ${b} \u4E2A\u72EC\u7ACB\u6E90
                          </span>
                        `:"":`
                          <span class="node-count-badge" style="background: #f3e8ff; color: #7e22ce; font-size: 11px;" title="\u4EC5\u4F7F\u7528\u56FA\u5B9A IP/\u57DF\u540D\uFF0C\u4E0D\u8BF7\u6C42\u5916\u90E8 API \u63A5\u53E3">
                            \u{1F3AF} \u4EC5\u56FA\u5B9A
                          </span>
                        `}
                        ${a.allowedCountries&&a.allowedCountries.length>0?`
                          <span class="node-count-badge" style="background: #e0f2fe; color: #0369a1; font-size: 11px;" title="\u4EC5\u5F00\u653E\u6307\u5B9A\u56FD\u5BB6: ${Ct(a.allowedCountries.join(", "))}">
                            \u{1F30D} ${Ct(a.allowedCountries.join(", "))}
                          </span>
                        `:""}
                      </div>
                    </td>
                    <td style="text-align: right; white-space: nowrap;">
                      <div class="table-actions">
                        <button class="btn-action btn-purple" style="height: 32px; padding: 0 10px; font-size: 12px;" onclick="testCfGroup('${h}')">\u{1F9EA} \u6D4B\u8BD5</button>
                        <button class="btn-action btn-secondary" style="height: 32px; padding: 0 12px; font-size: 12px;" onclick="openEditCfGroupModal('${h}')">\u270F\uFE0F \u7F16\u8F91</button>
                        <button class="btn-action btn-danger" style="height: 32px; padding: 0 12px; font-size: 12px;" onclick="deleteCfGroup('${h}')">\u{1F5D1}\uFE0F \u5220\u9664</button>
                      </div>
                    </td>
                  </tr>
                `}).join("")}
            </tbody>
          </table>
          <div class="table-pagination" id="cf-table-pagination" style="display: none;"></div>
        </div>
      </div>
    </section>

    <!-- \u6DFB\u52A0/\u7F16\u8F91 CF \u4F18\u9009\u8BA2\u9605\u62BD\u5C49 (\u4ECE\u53F3\u4FA7\u6ED1\u51FA) -->
    <div class="drawer-overlay" id="cf-group-modal">
      <div class="drawer-content">
        <div class="drawer-header">
          <h3 id="modal-cf-group-title">\u6DFB\u52A0\u65B0 CF \u4F18\u9009\u8BA2\u9605</h3>
          <button class="drawer-close" onclick="closeCfGroupModal()">&times;</button>
        </div>
        <form onsubmit="submitCfGroupForm(event)" novalidate style="display: flex; flex-direction: column; flex: 1; height: calc(100% - 65px);">
          <input type="hidden" id="form-cf-group-id" />
          <div class="drawer-body">
            <div class="form-field">
              <label>\u8BA2\u9605\u540D\u79F0 / \u5907\u6CE8 (\u6700\u591A30\u5B57):</label>
              <input type="text" id="form-cf-group-name" class="form-input" placeholder="\u4F8B\u5982: \u6781\u901F 4K \u4F18\u9009\u4E13\u7EBF / \u79FB\u52A8\u4E13\u4EAB\u4F18\u9009" maxlength="30" required />
            </div>
            <div class="form-field">
              <label>\u6700\u5927\u8BBF\u95EE\u6B21\u6570\u9650\u5236 (1~999 \u6B21\uFF0C\u8FBE\u5230\u6B21\u6570\u540E\u81EA\u52A8\u7269\u7406\u9500\u6BC1\u8BE5\u8BA2\u9605\uFF0C0 \u6216\u7559\u7A7A\u8868\u793A\u4E0D\u9650\u5236):</label>
              <input type="number" id="form-cf-group-max-views" class="form-input" min="0" max="999" placeholder="0 (\u4E0D\u9650\u5236) \u6216\u8F93\u5165 1 ~ 999" />
            </div>
            <div class="form-field">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
                <label style="margin-bottom: 0;">\u5F00\u653E\u56FD\u5BB6/\u5730\u533A IP (\u53EF\u9009\uFF0C\u7559\u7A7A\u5219\u7EE7\u627F\u5168\u5C40\u914D\u7F6E):</label>
                <div style="display: flex; gap: 4px; flex-wrap: wrap;">
                  <button type="button" class="btn-action btn-secondary" style="height: 22px; font-size: 10px; padding: 0 6px;" onclick="addCountryToInput('form-cf-group-allowed-countries', 'CN')">+CN</button>
                  <button type="button" class="btn-action btn-secondary" style="height: 22px; font-size: 10px; padding: 0 6px;" onclick="addCountryToInput('form-cf-group-allowed-countries', 'HK')">+HK</button>
                  <button type="button" class="btn-action btn-secondary" style="height: 22px; font-size: 10px; padding: 0 6px;" onclick="addCountryToInput('form-cf-group-allowed-countries', 'MO')">+MO</button>
                  <button type="button" class="btn-action btn-secondary" style="height: 22px; font-size: 10px; padding: 0 6px;" onclick="addCountryToInput('form-cf-group-allowed-countries', 'TW')">+TW</button>
                  <button type="button" class="btn-action btn-secondary" style="height: 22px; font-size: 10px; padding: 0 6px;" onclick="addCountryToInput('form-cf-group-allowed-countries', 'JP')">+JP</button>
                  <button type="button" class="btn-action btn-secondary" style="height: 22px; font-size: 10px; padding: 0 6px;" onclick="addCountryToInput('form-cf-group-allowed-countries', 'SG')">+SG</button>
                  <button type="button" class="btn-action btn-secondary" style="height: 22px; font-size: 10px; padding: 0 6px;" onclick="addCountryToInput('form-cf-group-allowed-countries', 'US')">+US</button>
                  <button type="button" class="btn-action btn-danger" style="height: 22px; font-size: 10px; padding: 0 6px;" onclick="clearInput('form-cf-group-allowed-countries')">\u6E05\u7A7A</button>
                </div>
              </div>
              <input type="text" id="form-cf-group-allowed-countries" class="form-input" placeholder="\u4F8B\u5982: CN, HK, JP (\u7559\u7A7A\u7EE7\u627F\u5168\u5C40\u5B89\u5168\u914D\u7F6E)" />
              <div style="font-size: 11px; color: var(--text-muted); margin-top: 4px;">
                <span>\u{1F4A1} \u5141\u8BB8\u8BBF\u95EE\u6B64\u8BA2\u9605\u7684 IP \u5730\u533A\u4EE3\u7801\uFF0C\u591A\u4E2A\u4EE5\u9017\u53F7\u5206\u9694\uFF1B\u7559\u7A7A\u5219\u4F7F\u7528\u5168\u5C40\u8BA2\u9605\u5B89\u5168\u914D\u7F6E</span>
              </div>
            </div>
            <div class="form-field">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                <label style="margin-bottom: 0;">\u57FA\u7840 VLESS \u6A21\u677F\u8282\u70B9 (\u652F\u6301\u6807\u51C6\u683C\u5F0F\u4E0E Base64/\u5C0F\u706B\u7BAD\u7B49\u5BA2\u6237\u7AEF\u683C\u5F0F):</label>
                <div style="display: flex; gap: 6px;">
                  <button type="button" class="btn-action btn-secondary" style="height: 26px; font-size: 11px; padding: 0 8px;" onclick="pasteClipboard('form-cf-group-base')">\u{1F4CB} \u7C98\u8D34</button>
                  <button type="button" class="btn-action btn-danger" style="height: 26px; font-size: 11px; padding: 0 8px;" onclick="clearInput('form-cf-group-base')">\u6E05\u7A7A</button>
                </div>
              </div>
              <textarea class="form-textarea" style="min-height: 110px; margin-bottom: 6px;" id="form-cf-group-base" placeholder="\u5728\u6B64\u7C98\u8D34\u8BE5\u4F18\u9009\u8BA2\u9605\u4E13\u7528\u7684\u57FA\u7840 vless:// \u8282\u70B9\u94FE\u63A5...\uFF08\u652F\u6301\u6807\u51C6\u683C\u5F0F\u53CA Base64 \u683C\u5F0F\uFF0C\u7559\u7A7A\u5219\u4F7F\u7528\u5168\u5C40\u57FA\u7840\u8282\u70B9\uFF09"></textarea>
              <div style="font-size: 12px; color: var(--text-muted); padding: 0 2px;">
                <span>\u{1F4A1} \u4F18\u9009 IP \u5C06\u81EA\u52A8\u63D0\u53D6\u5E76\u66FF\u6362\u6A21\u677F\u8282\u70B9\u7684\u670D\u52A1\u5668\u5730\u5740\u4E0E\u7AEF\u53E3\uFF0C\u4FDD\u7559\u5168\u90E8\u4F20\u8F93\u4E0E\u4F2A\u88C5\u53C2\u6570</span>
              </div>
            </div>

            <!-- \u56FA\u5B9A\u4F18\u9009 IP / \u57DF\u540D (\u5F53\u524D\u5206\u7EC4\u4E13\u5C5E) -->
            <div class="form-field">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                <label style="margin-bottom: 0;">\u56FA\u5B9A\u4F18\u9009 IP / \u57DF\u540D (\u5F53\u524D\u5206\u7EC4\u4E13\u5C5E\uFF0C\u53EF\u9009):</label>
                <div style="display: flex; gap: 6px;">
                  <button type="button" class="btn-action btn-secondary" style="height: 26px; font-size: 11px; padding: 0 8px;" onclick="pasteClipboard('form-cf-group-fixed-hosts')">\u{1F4CB} \u7C98\u8D34</button>
                  <button type="button" class="btn-action btn-danger" style="height: 26px; font-size: 11px; padding: 0 8px;" onclick="clearInput('form-cf-group-fixed-hosts')">\u6E05\u7A7A</button>
                </div>
              </div>
              <textarea id="form-cf-group-fixed-hosts" class="form-textarea" style="min-height: 120px; margin-bottom: 6px; font-family: monospace; font-size: 12px; line-height: 1.6;" placeholder="\u4E00\u884C\u4E00\u4E2A\u5DF2\u77E5\u7684\u4F18\u9009 IP \u6216\u57DF\u540D\uFF0C\u652F\u6301\u7AEF\u53E3\u4E0E\u5907\u6CE8\uFF1A&#10;104.16.132.229&#10;1.0.0.1:8443#\u9999\u6E2F\u4F18\u9009&#10;[2606:4700::1]:443#IPv6\u8282\u70B9&#10;cf.example.com#\u4F18\u9009\u57DF\u540D&#10;cdn.example.com:2053#\u79FB\u52A8\u4E13\u7EBF&#10;173.245.48.0/20" oninput="updateCfFixedHostsStats()"></textarea>
              <div style="display: flex; justify-content: space-between; align-items: center; font-size: 12px; color: var(--text-muted); padding: 0 2px; gap: 8px;">
                <span>\u{1F4A1} \u652F\u6301 IPv4\u3001IPv6\u3001CIDR \u53CA\u57DF\u540D\uFF08\u652F\u6301 <code>:\u7AEF\u53E3</code> \u4E0E <code>#\u5907\u6CE8</code>\uFF09\uFF0C\u56FA\u5B9A\u540E\u4F18\u5148\u751F\u6210\u8282\u70B9</span>
                <span id="cf-fixed-hosts-stats" style="color: var(--code-color); font-family: monospace; font-weight: 600; white-space: nowrap;">0 \u4E2A\u5B57\u7B26 | 0 \u884C</span>
              </div>
            </div>

            <!-- \u4F18\u9009 IP \u63A5\u53E3\u6E90\u914D\u7F6E (\u591A\u884C\u6587\u672C\u57DF\u6279\u91CF\u914D\u7F6E) -->
            <div class="form-field">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; flex-wrap: wrap; gap: 6px;">
                <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
                  <label style="margin-bottom: 0;">\u4F18\u9009 IP \u63A5\u53E3\u6E90\u914D\u7F6E (\u5F53\u524D\u5206\u7EC4\u72EC\u7ACB\u914D\u7F6E):</label>
                  <label style="display: inline-flex; align-items: center; gap: 5px; margin-bottom: 0; font-size: 12px; font-weight: 600; color: var(--text-title); cursor: pointer;">
                    <input type="checkbox" id="form-cf-group-use-api" checked onchange="toggleCfApiSourcesState()" style="width: 15px; height: 15px; cursor: pointer;" />
                    <span>\u542F\u7528 API \u63A5\u53E3\u6E90\u62C9\u53D6</span>
                  </label>
                </div>
                <div style="display: flex; gap: 6px;">
                  <button type="button" class="btn-action btn-secondary" style="height: 26px; font-size: 11px; padding: 0 8px;" onclick="pasteClipboard('global-sources-text')">\u{1F4CB} \u7C98\u8D34</button>
                  <button type="button" class="btn-action btn-danger" style="height: 26px; font-size: 11px; padding: 0 8px;" onclick="clearInput('global-sources-text')">\u6E05\u7A7A</button>
                </div>
              </div>
              <textarea id="global-sources-text" class="form-textarea" style="min-height: 140px; font-family: monospace; font-size: 12px; line-height: 1.6;" placeholder="CF-IPv4,https://www.cloudflare.com/ips-v4/&#10;CF-IPv6,https://www.cloudflare.com/ips-v6/&#10;CF\u5B98\u65B9,https://api.cloudflare.com/client/v4/ips&#10;\u4F18\u8D28\u53CD\u4EE3,https://ipdb.api.030101.xyz/?type=bestproxy&country=true&#10;CFv4\u53CD\u4EE3,https://ipdb.api.030101.xyz/?type=cfv4;proxy&#10;Wetest\u4F18\u9009,https://www.wetest.vip/api/cf2dns/get_cloudflare_ip?key=o1zrmHAF&type=v4">${n.map(a=>a.content?a.name?`${a.name},${a.content}`:a.content:a.name&&!a.name.startsWith("\u6E90-")&&!a.name.startsWith("\u4F18\u9009\u6E90")?`${a.name},${a.url}`:a.url).join(`
`)}</textarea>
              <div id="cf-api-sources-hint" style="font-size: 12px; color: var(--text-muted); padding: 0 2px;">
                <span>\u{1F4A1} \u4E00\u884C\u4E00\u4E2A\u63A5\u53E3\u6E90\uFF08\u683C\u5F0F\uFF1A<code>\u540D\u79F0,URL</code> \u6216\u5355\u7EAF <code>URL</code>\uFF0C\u4E5F\u652F\u6301\u76F4\u63A5\u586B\u5199 IP/\u57DF\u540D\uFF09\u3002\u5982\u53EA\u9700\u4E0A\u65B9\u56FA\u5B9A IP/\u57DF\u540D\uFF0C\u53EF\u53D6\u6D88\u52FE\u9009\u201C\u542F\u7528 API \u63A5\u53E3\u6E90\u62C9\u53D6\u201D</span>
              </div>
            </div>
          </div>
          <div class="drawer-footer">
            <button type="button" class="btn-action btn-purple" id="btn-test-modal-nodes" onclick="testModalCfNodes()">\u{1F9EA} \u6D4B\u8BD5\u751F\u6210\u8282\u70B9</button>
            <button type="button" class="btn-action btn-secondary" onclick="closeCfGroupModal()">\u53D6\u6D88</button>
            <button type="submit" class="btn-action btn-success">\u{1F4BE} \u4FDD\u5B58\u4F18\u9009\u8BA2\u9605</button>
          </div>
        </form>
      </div>
    </div>
  `}function pt(e){return e==null?"":String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Oe(e=[],t=[],o=[]){return`
    <!-- \u89C6\u56FE 3: \u8BBF\u95EE\u65E5\u5FD7\u4E0E IP \u62E6\u622A\u7BA1\u7406 -->
    <section class="tab-content" id="tab-access-logs">

      <!-- \u4E0B\u90E8\uFF1A\u5B9E\u65F6\u8BBF\u95EE\u65E5\u5FD7\u8BB0\u5F55\u8868\u683C\u5361\u7247 -->
      <div class="section-card">
        <div class="section-header">
          <div style="display: flex; align-items: center; gap: 10px;">
            <h2 class="section-title">\u{1F4CA} \u5BA2\u6237\u7AEF\u8BA2\u9605\u8BBF\u95EE\u5B9E\u65F6\u65E5\u5FD7</h2>
            <span class="node-count-badge">\u6700\u8FD1 ${e.length} \u6761\u8BB0\u5F55</span>
          </div>
          <div style="display: flex; gap: 8px;">
            <button class="btn-action btn-secondary" onclick="refreshLogs()">\u{1F504} \u5237\u65B0\u65E5\u5FD7</button>
            <button class="btn-action btn-danger" onclick="clearAllLogs()">\u{1F5D1}\uFE0F \u6E05\u7A7A\u6240\u6709\u65E5\u5FD7</button>
          </div>
        </div>
        <p class="section-desc">\u81EA\u52A8\u8BB0\u5F55\u5BA2\u6237\u7AEF\u62C9\u53D6\u8BA2\u9605\u3001\u8BBF\u95EE\u77ED\u94FE\u63A5\u53CA\u7BA1\u7406\u64CD\u4F5C\u7684\u5B9E\u65F6\u65E5\u5FD7\uFF08\u5305\u542B\u5BA2\u6237\u7AEF\u771F\u5B9E IP\u3001\u5730\u7406\u4F4D\u7F6E\u3001\u8BBF\u95EE\u65F6\u95F4\u3001\u8BF7\u6C42\u8DEF\u5F84\u3001\u72B6\u6001\u7801\u4E0E\u5BA2\u6237\u7AEF User-Agent\uFF09\u3002</p>

        <!-- \u65E5\u5FD7\u591A\u6761\u4EF6\u7B5B\u9009\u5DE5\u5177\u680F -->
        <div class="logs-filter-toolbar">
          <div class="logs-filter-group">
            <div class="filter-input-wrap">
              <span class="filter-icon">\u{1F50D}</span>
              <input type="text" id="logs-filter-keyword" class="filter-input" placeholder="\u641C\u7D22 IP / \u8DEF\u5F84 / \u7C7B\u578B / UA..." oninput="applyLogsFilter()" />
              <button type="button" class="filter-clear-btn" id="logs-keyword-clear" onclick="clearLogsKeyword()" style="display:none;" title="\u6E05\u7A7A\u641C\u7D22">\u2715</button>
            </div>

            <select id="logs-filter-status" class="filter-select" onchange="applyLogsFilter()">
              <option value="">\u5168\u90E8\u72B6\u6001 (HTTP)</option>
              <option value="200">200 \u6B63\u5E38 (OK)</option>
              <option value="403">403 \u62E6\u622A (Forbidden)</option>
              <option value="401">401 \u9274\u6743 (Unauthorized)</option>
              <option value="404">404 \u4E0D\u5B58\u5728 (Not Found)</option>
              <option value="429">429 \u9650\u6D41 (Too Many)</option>
            </select>

            <select id="logs-filter-type" class="filter-select" onchange="applyLogsFilter()">
              <option value="">\u5168\u90E8\u8BF7\u6C42\u7C7B\u578B</option>
              <option value="sub">\u26A1 \u8BA2\u9605\u8BF7\u6C42</option>
              <option value="ban">\u{1F6AB} IP\u62E6\u622A / \u5C01\u7981</option>
              <option value="login_fail">\u26A0\uFE0F \u5BC6\u7801/\u9A8C\u8BC1\u7801\u9519\u8BEF</option>
              <option value="probe">\u{1F6E1}\uFE0F \u6F0F\u6D1E\u63A2\u6D4B / \u871C\u7F50</option>
              <option value="not_found">\u26A0\uFE0F \u63A2\u6D4B\u4E0D\u5B58\u5728\u8DEF\u5F84</option>
            </select>

            <select id="logs-filter-ip-type" class="filter-select" onchange="applyLogsFilter()">
              <option value="">\u5168\u90E8 IP \u7C7B\u522B</option>
              <option value="whitelist">\u2B50 \u4EC5\u767D\u540D\u5355 IP</option>
              <option value="blocked">\u{1F6AB} \u4EC5\u5DF2\u5C4F\u853D IP</option>
              <option value="normal">\u{1F310} \u4EC5\u666E\u901A\u8BBF\u5BA2 IP</option>
            </select>

            <button type="button" class="btn-action btn-secondary filter-reset-btn" onclick="resetLogsFilter()" title="\u91CD\u7F6E\u6240\u6709\u7B5B\u9009\u6761\u4EF6">
              \u21BA \u91CD\u7F6E
            </button>
          </div>

          <div class="logs-filter-summary">
            <span id="logs-filter-stats">\u663E\u793A <strong>${e.length}</strong> / \u5171 <strong>${e.length}</strong> \u6761\u8BB0\u5F55</span>
          </div>
        </div>

        <!-- \u6279\u91CF\u64CD\u4F5C\u5DE5\u5177\u680F -->
        <div class="batch-toolbar" id="logs-batch-toolbar">
          <div class="batch-toolbar-info">
            <span>\u2611\uFE0F \u5DF2\u9009\u4E2D <strong id="logs-selected-count">0</strong> \u6761\u65E5\u5FD7</span>
          </div>
          <div class="batch-toolbar-actions">
            <button type="button" class="btn-action btn-secondary" style="height: 32px; font-size: 12px; padding: 0 10px;" onclick="clearBatchSelection('logs')">\u53D6\u6D88\u9009\u62E9</button>
            <button type="button" class="btn-action btn-danger" style="height: 32px; font-size: 12px; padding: 0 12px;" onclick="batchDeleteLogs()">\u{1F5D1}\uFE0F \u6279\u91CF\u5220\u9664\u9009\u4E2D</button>
          </div>
        </div>

        <!-- \u65E5\u5FD7\u8868\u683C -->
        <div class="table-container">
          <table class="data-table">
            <thead>
              <tr>
                <th class="checkbox-cell">
                  <input type="checkbox" class="table-checkbox" id="logs-check-all" onchange="toggleAllCheckboxes('logs', this.checked)" title="\u5168\u9009 / \u53CD\u9009\u5F53\u524D\u9875" />
                </th>
                <th style="width: 160px;">\u8BBF\u95EE\u65F6\u95F4</th>
                <th style="width: 200px;">\u5BA2\u6237\u7AEF IP / \u5730\u7406\u4F4D\u7F6E</th>
                <th style="width: 100px;">\u72B6\u6001</th>
                <th style="min-width: 180px;">\u8BF7\u6C42\u8DEF\u5F84 / \u7C7B\u578B</th>
                <th style="min-width: 220px;">\u5BA2\u6237\u7AEF User-Agent</th>
                <th style="width: 180px; text-align: right;">\u5FEB\u901F\u64CD\u4F5C</th>
              </tr>
            </thead>
            <tbody id="logs-table-body">
              ${e.length===0?`
                <tr>
                  <td colspan="7" style="text-align: center; color: var(--text-muted); padding: 36px;">
                    \u6682\u65E0\u8BBF\u95EE\u65E5\u5FD7\u8BB0\u5F55\uFF0C\u5BA2\u6237\u7AEF\u53D1\u8D77\u8BA2\u9605\u62C9\u53D6\u6216\u8BBF\u95EE\u540E\u5C06\u5728\u6B64\u5B9E\u65F6\u663E\u793A
                  </td>
                </tr>
              `:e.map((n,a)=>{let s=o.includes(n.ip),i=t.includes(n.ip),c=n.status===200?'<span class="node-count-badge badge-success">200 OK</span>':n.status===403?'<span class="node-count-badge badge-danger">403 \u62E6\u622A</span>':n.status===401?'<span class="node-count-badge badge-warning">401 \u9274\u6743</span>':`<span class="node-count-badge">${pt(String(n.status||200))}</span>`,d=pt(n.ip||"\u672A\u77E5 IP"),u=pt(n.location||"\u5168\u7403 / \u672C\u5730"),h=pt(n.time||"-"),p=pt(n.path||"/"),m=pt(n.type||"\u8BA2\u9605\u8BF7\u6C42"),b=pt(n.ua||"-");return`
                  <tr class="logs-table-row" data-index="${a}"
                      data-ip="${d}"
                      data-location="${u}"
                      data-status="${n.status||200}"
                      data-path="${p}"
                      data-type="${m}"
                      data-ua="${b}"
                      data-whitelisted="${s?"1":"0"}"
                      data-blocked="${i?"1":"0"}">
                    <td class="checkbox-cell">
                      <input type="checkbox" class="table-checkbox logs-row-checkbox" value="${a}" onchange="updateBatchSelection('logs')" />
                    </td>
                    <td style="white-space: nowrap; font-size: 12px; color: var(--text-muted);">${h}</td>
                    <td>
                      <div style="display: flex; flex-direction: column; gap: 2px;">
                        <div style="display: flex; align-items: center; gap: 6px; white-space: nowrap;">
                          <span style="font-family: monospace; font-weight: 600; color: var(--text-title);">${d}</span>
                          ${s?'<span style="font-size: 10px; color: #059669; background: #ecfdf5; padding: 1px 5px; border-radius: 4px; border: 1px solid #a7f3d0; white-space: nowrap; flex-shrink: 0;">\u767D\u540D\u5355</span>':""}
                        </div>
                        <span style="font-size: 11px; color: var(--text-muted); white-space: nowrap;">${u}</span>
                      </div>
                    </td>
                    <td>${c}</td>
                    <td>
                      <div style="display: flex; flex-direction: column; gap: 2px;">
                        <span style="font-family: monospace; font-size: 12px; color: var(--code-color); font-weight: 600;">${p}</span>
                        <span style="font-size: 11px; color: var(--text-muted);">${m}</span>
                      </div>
                    </td>
                    <td style="font-size: 12px; color: var(--text-muted); max-width: 280px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" title="${b}">${b}</td>
                    <td style="text-align: right; white-space: nowrap;">
                      <div style="display: inline-flex; gap: 6px; justify-content: flex-end;">
                        ${s?`
                          <button class="btn-action btn-secondary" style="height: 28px; font-size: 11px; padding: 0 8px;" data-ip="${d}" onclick="removeWhitelistIP(this.dataset.ip)">\u79FB\u9664\u767D\u540D\u5355</button>
                        `:`
                          <button class="btn-action btn-success" style="height: 28px; font-size: 11px; padding: 0 8px;" data-ip="${d}" onclick="addWhitelistIP(this.dataset.ip)">\u2B50 \u767D\u540D\u5355</button>
                        `}
                        ${i?`
                          <button class="btn-action btn-secondary" style="height: 28px; font-size: 11px; padding: 0 8px;" data-ip="${d}" onclick="unblockIP(this.dataset.ip)">\u{1F7E2} \u89E3\u5C01</button>
                        `:`
                          <button class="btn-action btn-danger" style="height: 28px; font-size: 11px; padding: 0 8px;" data-ip="${d}" onclick="blockIP(this.dataset.ip)">\u{1F6AB} \u5C4F\u853D</button>
                        `}
                      </div>
                    </td>
                  </tr>
                `}).join("")}
              <tr id="logs-table-empty-filter-row" style="display: none;">
                <td colspan="7" style="text-align: center; color: var(--text-muted); padding: 36px;">
                  \u{1F50D} \u6CA1\u6709\u627E\u5230\u7B26\u5408\u5F53\u524D\u7B5B\u9009\u6761\u4EF6\u7684\u65E5\u5FD7\u8BB0\u5F55\uFF0C\u60A8\u53EF\u4EE5\u5C1D\u8BD5\u8C03\u6574\u6216<a href="javascript:void(0)" onclick="resetLogsFilter()" style="color: #0284c7; text-decoration: underline; margin-left: 4px;">\u91CD\u7F6E\u7B5B\u9009\u6761\u4EF6</a>
                </td>
              </tr>
            </tbody>
          </table>
          <div class="table-pagination" id="logs-table-pagination" style="display: none;"></div>
        </div>
      </div>
    </section>
  `}function ro(e){return e==null?"":String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function co(e){return e?e.includes("/")?"CIDR \u7F51\u6BB5":e.includes(":")?"IPv6 \u5355\u673A":"IPv4 \u5355\u673A":"\u672A\u77E5"}function Me(e=[]){let t=e.length;return`
    <!-- \u89C6\u56FE: \u72EC\u7ACB IP \u767D\u540D\u5355\u7BA1\u7406 -->
    <section class="tab-content" id="tab-ip-whitelist">
      <div class="section-card">
        <div class="section-header">
          <div class="section-title-group">
            <h2 class="section-title">\u2728 IP \u8BBF\u95EE\u767D\u540D\u5355\u7BA1\u7406</h2>
            <span class="node-count-badge badge-success">\u6C38\u4E45\u8C41\u514D\u62E6\u622A</span>
            <span class="node-count-badge" id="whitelist-total-badge">\u5171 ${t} \u4E2A\u653E\u884C\u9879</span>
          </div>
          <div style="display: flex; gap: 8px;">
            <button type="button" class="btn-action btn-danger" onclick="clearAllWhitelistIPs()">\u{1F5D1}\uFE0F \u6E05\u7A7A\u6240\u6709\u767D\u540D\u5355</button>
          </div>
        </div>
        <p class="section-desc">
          \u767D\u540D\u5355\u5185\u7684 IP / CIDR \u7F51\u6BB5\u62E5\u6709\u6700\u9AD8\u901A\u884C\u6743\u9650\uFF1A\u5B8C\u5168\u8C41\u514D\u9ED1\u540D\u5355\u62E6\u622A\u3001\u8C41\u514D 404 \u63A2\u6D4B\u62E6\u622A\uFF0C\u4E14\u767B\u5F55\u540E\u53F0\u514D\u9664\u5BC6\u7801\u9632\u7206\u7834\u5C01\u7981\u3002\u652F\u6301 IPv4\uFF08\u5982 <code>1.1.1.1</code>\uFF09\u3001IPv6 \u53CA CIDR \u7F51\u6BB5\uFF08\u5982 <code>192.168.1.0/24</code>\uFF09\u3002
        </p>

        <!-- \u5FEB\u901F\u5355\u6761\u6DFB\u52A0\u5DE5\u5177\u680F -->
        <div class="quick-add-bar">
          <div class="quick-add-wrap">
            <span class="quick-add-icon">\u2728</span>
            <input type="text" id="input-quick-add-whitelist" class="form-input" 
                   placeholder="\u8F93\u5165\u5355\u4E2A\u6216\u591A\u4E2A IP / CIDR \u7F51\u6BB5\uFF08\u5982\uFF1A1.1.1.1\u3001192.168.1.0/24\uFF0C\u652F\u6301\u4EE5\u9017\u53F7\u6216\u7A7A\u683C\u5206\u9694\uFF09\uFF0C\u6309\u56DE\u8F66\u6DFB\u52A0..."
                   onkeydown="if(event.key === 'Enter') quickAddWhitelistIP()" />
          </div>
          <button type="button" class="btn-action btn-success" style="height: 38px; padding: 0 18px;" onclick="quickAddWhitelistIP()">
            \u2795 \u6DFB\u52A0\u5230\u767D\u540D\u5355
          </button>
        </div>

        <!-- \u641C\u7D22\u4E0E\u7B5B\u9009\u5DE5\u5177\u680F -->
        <div class="logs-filter-toolbar" style="margin-top: 14px;">
          <div class="logs-filter-group" style="flex: 1;">
            <div class="filter-input-wrap" style="flex: 1; max-width: 360px;">
              <span class="filter-icon">\u{1F50D}</span>
              <input type="text" id="filter-whitelist-keyword" class="filter-input" 
                     placeholder="\u641C\u7D22\u767D\u540D\u5355 IP \u6216\u7F51\u6BB5..." oninput="applyWhitelistFilter()" />
              <button type="button" class="filter-clear-btn" id="whitelist-keyword-clear" 
                      onclick="clearWhitelistKeyword()" style="display:none;" title="\u6E05\u7A7A\u641C\u7D22">\u2715</button>
            </div>
            <button type="button" class="btn-action btn-secondary filter-reset-btn" onclick="clearWhitelistKeyword()">
              \u21BA \u91CD\u7F6E
            </button>
          </div>
          <div class="logs-filter-summary">
            <span id="whitelist-filter-stats">\u663E\u793A <strong>${t}</strong> / \u5171 <strong>${t}</strong> \u4E2A IP</span>
          </div>
        </div>

        <!-- \u6279\u91CF\u64CD\u4F5C\u5DE5\u5177\u680F -->
        <div class="batch-toolbar" id="whitelist-batch-toolbar">
          <div class="batch-toolbar-info">
            <span>\u2611\uFE0F \u5DF2\u9009\u4E2D <strong id="whitelist-selected-count">0</strong> \u4E2A\u767D\u540D\u5355 IP</span>
          </div>
          <div class="batch-toolbar-actions">
            <button type="button" class="btn-action btn-secondary" style="height: 32px; font-size: 12px; padding: 0 10px;" onclick="clearBatchSelection('whitelist')">\u53D6\u6D88\u9009\u62E9</button>
            <button type="button" class="btn-action btn-danger" style="height: 32px; font-size: 12px; padding: 0 12px;" onclick="batchDeleteWhitelistIPs()">\u{1F5D1}\uFE0F \u6279\u91CF\u79FB\u9664\u9009\u4E2D</button>
          </div>
        </div>

        <!-- \u53EF\u89C6\u5316\u767D\u540D\u5355\u6570\u636E\u8868\u683C -->
        <div class="table-container">
          <table class="data-table">
            <thead>
              <tr>
                <th class="checkbox-cell">
                  <input type="checkbox" class="table-checkbox" id="whitelist-check-all" onchange="toggleAllCheckboxes('whitelist', this.checked)" title="\u5168\u9009 / \u53CD\u9009\u5F53\u524D\u9875" />
                </th>
                <th style="width: 70px;">\u5E8F\u53F7</th>
                <th style="min-width: 240px;">IP / CIDR \u7F51\u6BB5\u5730\u5740</th>
                <th style="width: 140px;">\u7C7B\u522B</th>
                <th style="width: 150px;">\u6743\u9650\u72B6\u6001</th>
                <th style="width: 220px; text-align: right;">\u64CD\u4F5C</th>
              </tr>
            </thead>
            <tbody id="whitelist-table-body">
              ${t===0?`
                <tr>
                  <td colspan="6" style="text-align: center; color: var(--text-muted); padding: 48px 16px;">
                    <div style="font-size: 32px; margin-bottom: 8px;">\u2728</div>
                    <div style="font-size: 14px; font-weight: 600; margin-bottom: 4px;">\u5F53\u524D\u767D\u540D\u5355\u5217\u8868\u4E3A\u7A7A</div>
                    <div style="font-size: 12px;">\u4F60\u53EF\u4EE5\u4F7F\u7528\u4E0A\u65B9\u7684\u8F93\u5165\u6846\u8F93\u5165 IP \u6216 CIDR \u7F51\u6BB5\u5FEB\u901F\u6DFB\u52A0\u5230\u767D\u540D\u5355</div>
                  </td>
                </tr>
              `:e.map((o,n)=>{let a=ro(o),s=co(o);return`
                  <tr class="whitelist-table-row" data-index="${n}" data-ip="${a}">
                    <td class="checkbox-cell">
                      <input type="checkbox" class="table-checkbox whitelist-row-checkbox" value="${a}" onchange="updateBatchSelection('whitelist')" />
                    </td>
                    <td style="color: var(--text-muted); font-size: 12px; font-family: monospace;">#${n+1}</td>
                    <td>
                      <span style="font-family: monospace; font-size: 13px; font-weight: 700; color: var(--text-title);">${a}</span>
                    </td>
                    <td>
                      <span class="node-count-badge" style="font-size: 11px;">${s}</span>
                    </td>
                    <td>
                      <span class="node-count-badge badge-success" style="font-size: 11px;">\u2B50 \u6C38\u4E45\u653E\u884C</span>
                    </td>
                    <td style="text-align: right; white-space: nowrap;">
                      <div style="display: inline-flex; gap: 6px; justify-content: flex-end;">
                        <button type="button" class="btn-action btn-secondary" style="height: 28px; font-size: 11px; padding: 0 8px;" onclick="copyStringToClipboard('${a}', '\u5DF2\u590D\u5236 IP: ${a}')">\u{1F4CB} \u590D\u5236</button>
                        <button type="button" class="btn-action btn-purple" style="height: 28px; font-size: 11px; padding: 0 8px;" onclick="moveWhitelistToBlacklist('${a}')">\u{1F6AB} \u79FB\u5165\u9ED1\u540D\u5355</button>
                        <button type="button" class="btn-action btn-danger" style="height: 28px; font-size: 11px; padding: 0 8px;" onclick="removeWhitelistIP('${a}')">\u{1F5D1}\uFE0F \u79FB\u9664</button>
                      </div>
                    </td>
                  </tr>
                `}).join("")}
              <tr id="whitelist-table-empty-filter-row" style="display: none;">
                <td colspan="6" style="text-align: center; color: var(--text-muted); padding: 36px;">
                  \u{1F50D} \u6CA1\u6709\u627E\u5230\u5339\u914D\u7684\u767D\u540D\u5355 IP\uFF0C\u60A8\u53EF\u4EE5\u5C1D\u8BD5\u8C03\u6574\u6216<a href="javascript:void(0)" onclick="clearWhitelistKeyword()" style="color: #0284c7; text-decoration: underline; margin-left: 4px;">\u6E05\u7A7A\u641C\u7D22\u6761\u4EF6</a>
                </td>
              </tr>
            </tbody>
          </table>
          <div class="table-pagination" id="whitelist-table-pagination" style="display: none;"></div>
        </div>
      </div>
    </section>
  `}function lo(e){return e==null?"":String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function po(e){return e?e.includes("/")?"CIDR \u7F51\u6BB5":e.includes(":")?"IPv6 \u5355\u673A":"IPv4 \u5355\u673A":"\u672A\u77E5"}function Ve(e=[]){let t=e.length;return`
    <!-- \u89C6\u56FE: \u72EC\u7ACB IP \u9ED1\u540D\u5355\u7BA1\u7406 -->
    <section class="tab-content" id="tab-ip-blacklist">
      <div class="section-card">
        <div class="section-header">
          <div class="section-title-group">
            <h2 class="section-title">\u{1F6E1}\uFE0F IP \u8BBF\u95EE\u9ED1\u540D\u5355 / \u5C4F\u853D\u7BA1\u7406</h2>
            <span class="node-count-badge badge-danger">403 \u5F3A\u5236\u963B\u65AD</span>
            <span class="node-count-badge" id="blacklist-total-badge">\u5171 ${t} \u4E2A\u5C4F\u853D\u9879</span>
          </div>
          <div style="display: flex; gap: 8px;">
            <button type="button" class="btn-action btn-danger" onclick="clearAllBlockedIPs()">\u{1F5D1}\uFE0F \u6E05\u7A7A\u6240\u6709\u9ED1\u540D\u5355</button>
          </div>
        </div>
        <p class="section-desc">
          \u88AB\u5217\u5165\u9ED1\u540D\u5355\u7684 IP / CIDR \u7F51\u6BB5\u8BBF\u95EE\u4EFB\u4F55\u8BA2\u9605\u94FE\u63A5\u3001\u77ED\u94FE\u63A5\u6216\u7BA1\u7406\u9875\u9762\u65F6\uFF0C\u8FB9\u7F18\u5C42\u5C06\u76F4\u63A5\u963B\u65AD\u5E76\u8FD4\u56DE <code>403 Forbidden</code>\u3002\u652F\u6301 IPv4\u3001IPv6 \u53CA CIDR \u7F51\u6BB5\uFF08\u5982 <code>10.0.0.0/8</code>\uFF09\u3002
        </p>

        <!-- \u5FEB\u901F\u5355\u6761\u6DFB\u52A0\u5DE5\u5177\u680F -->
        <div class="quick-add-bar">
          <div class="quick-add-wrap">
            <span class="quick-add-icon">\u{1F6AB}</span>
            <input type="text" id="input-quick-add-blacklist" class="form-input" 
                   placeholder="\u8F93\u5165\u5355\u4E2A\u6216\u591A\u4E2A IP / CIDR \u7F51\u6BB5\uFF08\u5982\uFF1A1.2.3.4\u300110.0.0.0/8\uFF0C\u652F\u6301\u4EE5\u9017\u53F7\u6216\u7A7A\u683C\u5206\u9694\uFF09\uFF0C\u6309\u56DE\u8F66\u5C4F\u853D..."
                   onkeydown="if(event.key === 'Enter') quickAddBlockedIP()" />
          </div>
          <button type="button" class="btn-action btn-purple" style="height: 38px; padding: 0 18px;" onclick="quickAddBlockedIP()">
            \u{1F6AB} \u5C4F\u853D\u8BE5 IP
          </button>
        </div>

        <!-- \u641C\u7D22\u4E0E\u7B5B\u9009\u5DE5\u5177\u680F -->
        <div class="logs-filter-toolbar" style="margin-top: 14px;">
          <div class="logs-filter-group" style="flex: 1;">
            <div class="filter-input-wrap" style="flex: 1; max-width: 360px;">
              <span class="filter-icon">\u{1F50D}</span>
              <input type="text" id="filter-blacklist-keyword" class="filter-input" 
                     placeholder="\u641C\u7D22\u9ED1\u540D\u5355 IP \u6216\u7F51\u6BB5..." oninput="applyBlacklistFilter()" />
              <button type="button" class="filter-clear-btn" id="blacklist-keyword-clear" 
                      onclick="clearBlacklistKeyword()" style="display:none;" title="\u6E05\u7A7A\u641C\u7D22">\u2715</button>
            </div>
            <button type="button" class="btn-action btn-secondary filter-reset-btn" onclick="clearBlacklistKeyword()">
              \u21BA \u91CD\u7F6E
            </button>
          </div>
          <div class="logs-filter-summary">
            <span id="blacklist-filter-stats">\u663E\u793A <strong>${t}</strong> / \u5171 <strong>${t}</strong> \u4E2A IP</span>
          </div>
        </div>

        <!-- \u6279\u91CF\u64CD\u4F5C\u5DE5\u5177\u680F -->
        <div class="batch-toolbar" id="blacklist-batch-toolbar">
          <div class="batch-toolbar-info">
            <span>\u2611\uFE0F \u5DF2\u9009\u4E2D <strong id="blacklist-selected-count">0</strong> \u4E2A\u9ED1\u540D\u5355 IP</span>
          </div>
          <div class="batch-toolbar-actions">
            <button type="button" class="btn-action btn-secondary" style="height: 32px; font-size: 12px; padding: 0 10px;" onclick="clearBatchSelection('blacklist')">\u53D6\u6D88\u9009\u62E9</button>
            <button type="button" class="btn-action btn-primary" style="height: 32px; font-size: 12px; padding: 0 12px;" onclick="batchDeleteBlockedIPs()">\u{1F7E2} \u6279\u91CF\u89E3\u9664\u5C4F\u853D</button>
          </div>
        </div>

        <!-- \u53EF\u89C6\u5316\u9ED1\u540D\u5355\u6570\u636E\u8868\u683C -->
        <div class="table-container">
          <table class="data-table">
            <thead>
              <tr>
                <th class="checkbox-cell">
                  <input type="checkbox" class="table-checkbox" id="blacklist-check-all" onchange="toggleAllCheckboxes('blacklist', this.checked)" title="\u5168\u9009 / \u53CD\u9009\u5F53\u524D\u9875" />
                </th>
                <th style="width: 70px;">\u5E8F\u53F7</th>
                <th style="min-width: 240px;">IP / CIDR \u7F51\u6BB5\u5730\u5740</th>
                <th style="width: 140px;">\u7C7B\u522B</th>
                <th style="width: 150px;">\u62E6\u622A\u72B6\u6001</th>
                <th style="width: 220px; text-align: right;">\u64CD\u4F5C</th>
              </tr>
            </thead>
            <tbody id="blacklist-table-body">
              ${t===0?`
                <tr>
                  <td colspan="6" style="text-align: center; color: var(--text-muted); padding: 48px 16px;">
                    <div style="font-size: 32px; margin-bottom: 8px;">\u{1F6E1}\uFE0F</div>
                    <div style="font-size: 14px; font-weight: 600; margin-bottom: 4px;">\u5F53\u524D\u9ED1\u540D\u5355\u5217\u8868\u4E3A\u7A7A</div>
                    <div style="font-size: 12px;">\u4F60\u53EF\u4EE5\u4F7F\u7528\u4E0A\u65B9\u7684\u8F93\u5165\u6846\u8F93\u5165 IP \u6216 CIDR \u7F51\u6BB5\u5FEB\u901F\u5C4F\u853D</div>
                  </td>
                </tr>
              `:e.map((o,n)=>{let a=lo(o),s=po(o);return`
                  <tr class="blacklist-table-row" data-index="${n}" data-ip="${a}">
                    <td class="checkbox-cell">
                      <input type="checkbox" class="table-checkbox blacklist-row-checkbox" value="${a}" onchange="updateBatchSelection('blacklist')" />
                    </td>
                    <td style="color: var(--text-muted); font-size: 12px; font-family: monospace;">#${n+1}</td>
                    <td>
                      <span style="font-family: monospace; font-size: 13px; font-weight: 700; color: #dc2626;">${a}</span>
                    </td>
                    <td>
                      <span class="node-count-badge" style="font-size: 11px;">${s}</span>
                    </td>
                    <td>
                      <span class="node-count-badge badge-danger" style="font-size: 11px;">\u{1F6AB} 403 \u963B\u65AD</span>
                    </td>
                    <td style="text-align: right; white-space: nowrap;">
                      <div style="display: inline-flex; gap: 6px; justify-content: flex-end;">
                        <button type="button" class="btn-action btn-secondary" style="height: 28px; font-size: 11px; padding: 0 8px;" onclick="copyStringToClipboard('${a}', '\u5DF2\u590D\u5236 IP: ${a}')">\u{1F4CB} \u590D\u5236</button>
                        <button type="button" class="btn-action btn-success" style="height: 28px; font-size: 11px; padding: 0 8px;" onclick="moveBlacklistToWhitelist('${a}')">\u2B50 \u79FB\u5165\u767D\u540D\u5355</button>
                        <button type="button" class="btn-action btn-primary" style="height: 28px; font-size: 11px; padding: 0 8px;" onclick="unblockIP('${a}')">\u{1F7E2} \u89E3\u5C01</button>
                      </div>
                    </td>
                  </tr>
                `}).join("")}
              <tr id="blacklist-table-empty-filter-row" style="display: none;">
                <td colspan="6" style="text-align: center; color: var(--text-muted); padding: 36px;">
                  \u{1F50D} \u6CA1\u6709\u627E\u5230\u5339\u914D\u7684\u9ED1\u540D\u5355 IP\uFF0C\u60A8\u53EF\u4EE5\u5C1D\u8BD5\u8C03\u6574\u6216<a href="javascript:void(0)" onclick="clearBlacklistKeyword()" style="color: #0284c7; text-decoration: underline; margin-left: 4px;">\u6E05\u7A7A\u641C\u7D22\u6761\u4EF6</a>
                </td>
              </tr>
            </tbody>
          </table>
          <div class="table-pagination" id="blacklist-table-pagination" style="display: none;"></div>
        </div>
      </div>
    </section>
  `}function St(e){return e==null?"":String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Ue(e,t=[],o=!0){let n=St(e||""),a=Array.isArray(t)?t.join(", "):"";return`
    <!-- \u89C6\u56FE: \u8BA2\u9605\u5B89\u5168\u914D\u7F6E (\u5168\u5C40) -->
    <section class="tab-content" id="tab-security-config">
      <div class="section-card">
        <div class="section-header">
          <div class="section-title-group">
            <h2 class="section-title">\u{1F511} \u8BA2\u9605\u5B89\u5168\u4E0E\u5168\u5C40\u8BBF\u95EE\u7B56\u7565</h2>
            <span class="badge-global-tip">\u5168\u7AD9\u751F\u6548</span>
          </div>
          <div class="section-header-actions">
            <button type="button" class="btn-action btn-purple" style="height: 34px; font-size: 12px; padding: 0 14px;" onclick="randomToken()">\u{1F3B2} \u968F\u673A\u751F\u6210 Token</button>
            <button type="button" class="btn-action btn-success" style="height: 34px; font-size: 12px; padding: 0 16px;" onclick="saveSecurityConfig()">\u{1F4BE} \u4FDD\u5B58\u5B89\u5168\u914D\u7F6E</button>
          </div>
        </div>
        <p class="section-desc">\u672C\u6A21\u5757\u4E3A\u5168\u5C40\u5B89\u5168\u57FA\u7EBF\u914D\u7F6E\uFF0C\u7528\u4E8E\u4FDD\u62A4\u5168\u7AD9\u6240\u6709\u8282\u70B9\u4E0E\u8BA2\u9605\u94FE\u63A5\u3002\u7CFB\u7EDF\u91C7\u7528\u9AD8\u5F3A\u5EA6\u9632\u76D7\u5237\u5B89\u5168\u4EE4\u724C\u4F5C\u4E3A\u9274\u6743\u51ED\u636E\uFF0C\u5E76\u63D0\u4F9B IP \u5F52\u5C5E\u5730\u767D\u540D\u5355\u53CA\u4EE3\u7406\u5BA2\u6237\u7AEF\u8FC7\u6EE4\u673A\u5236\uFF0C\u5F7B\u5E95\u675C\u7EDD\u626B\u63CF\u4E0E\u76D7\u5237\u3002</p>

        <!-- \u5168\u5C40\u751F\u6548\u63D0\u793A\u6761 -->
        <div class="global-notice-card" style="margin-bottom: 20px; padding: 12px 16px; border-radius: 8px; background: rgba(2, 132, 199, 0.08); border: 1px solid rgba(2, 132, 199, 0.22); display: flex; align-items: center; gap: 10px;">
          <span style="font-size: 20px; flex-shrink: 0;">\u{1F310}</span>
          <div style="font-size: 13px; line-height: 1.6; color: var(--text-title);">
            <strong>\u5168\u5C40\u4F5C\u7528\u57DF\u8BF4\u660E\uFF1A</strong>\u6B64\u5904\u8BBE\u7F6E\u7684<strong>\u5B89\u5168 Token\u3001\u56FD\u5BB6/\u5730\u533A IP \u767D\u540D\u5355</strong>\u53CA<strong>\u4EE3\u7406\u5BA2\u6237\u7AEF\u62E6\u622A\u8FC7\u6EE4</strong>\u5747\u4E3A\u5168\u7AD9\u5168\u5C40\u751F\u6548\uFF0C\u666E\u901A\u8BA2\u9605\u4E0E CF \u4F18\u9009\u8BA2\u9605\u5747\u7EDF\u4E00\u9075\u5FAA\u6B64\u5B89\u5168\u98CE\u63A7\u89C4\u5219\u3002
          </div>
        </div>

        <!-- \u54CD\u5E94\u5F0F\u6805\u683C (PC\u53CC\u680F\uFF0C\u5E73\u677F/\u624B\u673A\u81EA\u52A8\u5355\u680F\u94FA\u6EE1) -->
        <div class="settings-grid">
          <!-- \u5DE6\u680F: \u6838\u5FC3\u5B89\u5168\u4EE4\u724C -->
          <div style="background: var(--hover-bg); border: 1px solid var(--border-color); border-radius: 10px; padding: 18px;">
            <div style="font-size: 14px; font-weight: 600; color: var(--text-title); margin-bottom: 14px; display: flex; align-items: center; gap: 6px;">
              <span>\u{1F512}</span>
              <span>\u5168\u5C40\u8BA2\u9605\u9274\u6743\u51ED\u8BC1</span>
            </div>

            <div class="form-field">
              <label>\u5168\u5C40\u8BA2\u9605\u9274\u6743\u4EE4\u724C (TOKEN):</label>
              <div class="copy-box">
                <input type="text" class="copy-input" id="cfg-token" value="${n}" placeholder="12-33\u4F4D\u9AD8\u5F3A\u5EA6\u968F\u673A\u5B89\u5168\u4EE4\u724C (a-zA-Z0-9)" />
                <button type="button" class="btn-action btn-secondary" style="height: 38px;" onclick="randomToken()">\u{1F3B2} \u968F\u673A</button>
              </div>
              <p style="font-size: 11px; color: var(--text-muted); margin-top: 6px;">\u5168\u7AD9\u8BA2\u9605 URL \u7EDF\u4E00\u9274\u6743\u51ED\u8BC1\uFF08\u4F8B\u5982: /:groupId?token=...\uFF0C\u672A\u643A\u5E26\u6B63\u786E Token \u7684\u8BBF\u95EE\u8BF7\u6C42\u5C06\u88AB\u76F4\u63A5\u963B\u65AD\u62E6\u622A\uFF09\u3002</p>
            </div>
          </div>

          <!-- \u53F3\u680F: \u8BBF\u95EE\u98CE\u63A7\u4E0E\u5BA2\u6237\u7AEF\u8FC7\u6EE4 -->
          <div style="background: var(--hover-bg); border: 1px solid var(--border-color); border-radius: 10px; padding: 18px;">
            <div style="font-size: 14px; font-weight: 600; color: var(--text-title); margin-bottom: 14px; display: flex; align-items: center; gap: 6px;">
              <span>\u{1F6E1}\uFE0F</span>
              <span>\u8BBF\u95EE\u98CE\u63A7\u4E0E\u5BA2\u6237\u7AEF\u8FC7\u6EE4</span>
            </div>

            <div class="form-field" style="margin-bottom: 16px;">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px; flex-wrap: wrap; gap: 6px;">
                <label style="margin-bottom: 0;">\u{1F30D} \u5141\u8BB8\u8BBF\u95EE\u8BA2\u9605\u7684\u56FD\u5BB6/\u5730\u533A IP:</label>
                <div style="display: flex; gap: 6px; flex-wrap: wrap;">
                  <button type="button" class="btn-action btn-secondary" style="height: 26px; font-size: 11px; padding: 0 8px;" onclick="addCountryToInput('cfg-allowed-countries', 'CN')">+CN</button>
                  <button type="button" class="btn-action btn-secondary" style="height: 26px; font-size: 11px; padding: 0 8px;" onclick="addCountryToInput('cfg-allowed-countries', 'HK')">+HK</button>
                  <button type="button" class="btn-action btn-secondary" style="height: 26px; font-size: 11px; padding: 0 8px;" onclick="addCountryToInput('cfg-allowed-countries', 'MO')">+MO</button>
                  <button type="button" class="btn-action btn-secondary" style="height: 26px; font-size: 11px; padding: 0 8px;" onclick="addCountryToInput('cfg-allowed-countries', 'TW')">+TW</button>
                  <button type="button" class="btn-action btn-secondary" style="height: 26px; font-size: 11px; padding: 0 8px;" onclick="addCountryToInput('cfg-allowed-countries', 'JP')">+JP</button>
                  <button type="button" class="btn-action btn-secondary" style="height: 26px; font-size: 11px; padding: 0 8px;" onclick="addCountryToInput('cfg-allowed-countries', 'SG')">+SG</button>
                  <button type="button" class="btn-action btn-secondary" style="height: 26px; font-size: 11px; padding: 0 8px;" onclick="addCountryToInput('cfg-allowed-countries', 'US')">+US</button>
                  <button type="button" class="btn-action btn-danger" style="height: 26px; font-size: 11px; padding: 0 8px;" onclick="clearInput('cfg-allowed-countries')">\u6E05\u7A7A</button>
                </div>
              </div>
              <input type="text" id="cfg-allowed-countries" class="form-input" value="${St(a)}" placeholder="\u4F8B\u5982: CN, HK, TW, JP, SG (\u7559\u7A7A\u5219\u5BF9\u6240\u6709\u56FD\u5BB6/\u5730\u533A\u5F00\u653E)" />
              <p style="font-size: 11px; color: var(--text-muted); margin-top: 5px; line-height: 1.5;">
                \u57FA\u4E8E Cloudflare \u771F\u5B9E IP \u5730\u7406\u4F4D\u7F6E\u8BC6\u522B\u3002\u586B\u5199 ISO \u4E24\u5B57\u6BCD\u5927\u5199\u4EE3\u7801\uFF08\u591A\u4E2A\u4EE5\u9017\u53F7\u5206\u9694\uFF09\u3002\u7559\u7A7A\u8868\u793A\u5BF9\u6240\u6709\u56FD\u5BB6/\u5730\u533A IP \u5F00\u653E\u3002\u82E5\u67D0\u5206\u7EC4\u914D\u7F6E\u4E86\u4E13\u5C5E\u56FD\u5BB6\u767D\u540D\u5355\uFF0C\u5C06\u4F18\u5148\u91C7\u7528\u5206\u7EC4\u914D\u7F6E\u3002
              </p>
            </div>

            <div class="form-field" style="margin-top: 14px;">
              <label style="display: flex; align-items: center; gap: 8px; cursor: pointer; font-size: 13px; font-weight: 600; color: var(--text-label);">
                <input type="checkbox" id="cfg-proxy-client-only" ${o?"checked":""} style="width: 16px; height: 16px; cursor: pointer;" />
                <span>\u{1F6E1}\uFE0F \u4EC5\u5141\u8BB8\u4EE3\u7406\u5BA2\u6237\u7AEF\u8BBF\u95EE\u8BA2\u9605 (\u62E6\u622A\u6D4F\u89C8\u5668/\u722C\u866B)</span>
              </label>
              <p style="font-size: 11px; color: var(--text-muted); margin-top: 4px; margin-left: 24px; line-height: 1.5;">
                \u5F00\u542F\u540E\uFF0C\u4EC5\u5141\u8BB8\u4E3B\u6D41\u4EE3\u7406\u5BA2\u6237\u7AEF\uFF08\u5982 Clash\u3001Shadowrocket\u3001Quantumult X\u3001Sing-box\u3001Surge\u3001V2Ray \u7B49\uFF09\u62C9\u53D6\u8BA2\u9605\uFF0C\u76F4\u63A5\u963B\u65AD\u6D4F\u89C8\u5668\u76F4\u8FDE\u3001\u722C\u866B\u626B\u63CF\u6216\u975E\u6CD5\u63A2\u6D4B\u3002
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `}function Fe(e={}){let t=e&&(e.enabled===!0||e.enabled==="true"),o=St(e?.token||""),n=St(e?.chatId||""),a=St(e?.apiHost||"https://api.telegram.org");return`
    <!-- \u89C6\u56FE: TG \u8BA2\u9605\u901A\u77E5 (\u5168\u5C40) -->
    <section class="tab-content" id="tab-tg-config">
      <div class="section-card">
        <div class="section-header">
          <div class="section-title-group">
            <h2 class="section-title">\u2708\uFE0F Telegram \u673A\u5668\u4EBA\u8BA2\u9605\u901A\u77E5</h2>
            <span class="badge-global-tip">\u5168\u7AD9\u751F\u6548</span>
          </div>
          <div class="section-header-actions">
            <button type="button" class="btn-action btn-secondary" style="height: 34px; font-size: 12px; padding: 0 14px;" onclick="testTelegramNotify()">\u{1F9EA} \u6D4B\u8BD5\u63A8\u9001</button>
            <button type="button" class="btn-action btn-success" style="height: 34px; font-size: 12px; padding: 0 16px;" onclick="saveTgConfig()">\u{1F4BE} \u4FDD\u5B58\u901A\u77E5\u914D\u7F6E</button>
          </div>
        </div>
        <p class="section-desc">\u5168\u7AD9\u8BA2\u9605\u8BBF\u95EE\u5B9E\u65F6\u76D1\u63A7\u4E0E\u544A\u8B66\u3002\u5F53\u5BA2\u6237\u7AEF\u62C9\u53D6\u666E\u901A\u8BA2\u9605\u3001CF \u4F18\u9009\u8BA2\u9605\u6216\u5168\u5C40\u805A\u5408\u8BA2\u9605\u65F6\uFF0C\u7CFB\u7EDF\u5C06\u901A\u8FC7 Telegram Bot \u5F02\u6B65\u63A8\u9001\u8BBF\u95EE\u65E5\u5FD7\u8BE6\u60C5\uFF0C\u96F6\u5EF6\u8FDF\u4E0D\u5F71\u54CD\u5BA2\u6237\u7AEF\u4E0B\u53D1\u901F\u5EA6\u3002</p>

        <!-- \u5168\u5C40\u751F\u6548\u63D0\u793A\u6761 -->
        <div class="global-notice-card" style="margin-bottom: 20px; padding: 12px 16px; border-radius: 8px; background: rgba(2, 132, 199, 0.08); border: 1px solid rgba(2, 132, 199, 0.22); display: flex; align-items: center; gap: 10px;">
          <span style="font-size: 20px; flex-shrink: 0;">\u{1F310}</span>
          <div style="font-size: 13px; line-height: 1.6; color: var(--text-title);">
            <strong>\u5168\u5C40\u4F5C\u7528\u57DF\u8BF4\u660E\uFF1A</strong>\u6B64\u5904\u7684<strong>Telegram \u673A\u5668\u4EBA\u901A\u77E5</strong>\u4E3A\u5168\u7AD9\u5168\u5C40\u751F\u6548\u3002\u5F00\u542F\u540E\uFF0C\u5168\u7AD9\u6240\u6709\u8BA2\u9605\uFF08\u65E0\u8BBA\u666E\u901A\u8BA2\u9605\u8FD8\u662F CF \u4F18\u9009\u8BA2\u9605\uFF09\u7684\u8BBF\u95EE\u5747\u4F1A\u7EDF\u4E00\u901A\u8FC7\u8BE5 Telegram Bot \u53D1\u9001\u5B9E\u65F6\u901A\u77E5\u3002
          </div>
        </div>

        <!-- \u54CD\u5E94\u5F0F\u6805\u683C (PC\u53CC\u680F\uFF0C\u5E73\u677F/\u624B\u673A\u81EA\u52A8\u5355\u680F\u94FA\u6EE1) -->
        <div class="settings-grid">
          <!-- \u5DE6\u680F: Bot \u51ED\u8BC1\u4E0E\u63A8\u9001\u72B6\u6001 -->
          <div style="background: var(--hover-bg); border: 1px solid var(--border-color); border-radius: 10px; padding: 18px;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px;">
              <div style="font-size: 14px; font-weight: 600; color: var(--text-title); display: flex; align-items: center; gap: 6px;">
                <span>\u{1F916}</span>
                <span>Bot \u51ED\u8BC1\u4E0E\u63A8\u9001\u72B6\u6001</span>
              </div>
              <label style="display: inline-flex; align-items: center; gap: 6px; cursor: pointer; font-size: 13px; font-weight: 600; color: var(--text-title);">
                <input type="checkbox" id="cfg-tg-enabled" ${t?"checked":""} style="width: 16px; height: 16px; cursor: pointer;" />
                <span>\u542F\u7528\u901A\u77E5\u63A8\u9001</span>
              </label>
            </div>

            <div class="form-field" style="margin-bottom: 16px;">
              <label>Bot Token:</label>
              <input type="password" id="cfg-tg-token" class="form-input" value="${o}" placeholder="\u4F8B\u5982: 123456789:ABCdefGhIJKlmNoPQRsTUVwxyZ" autocomplete="off" />
              <p style="font-size: 11px; color: var(--text-muted); margin-top: 4px;">\u7531 Telegram @BotFather \u521B\u5EFA\u673A\u5668\u4EBA\u540E\u83B7\u5F97\u7684 API Token \u51ED\u8BC1\u3002</p>
            </div>

            <div class="form-field">
              <label>Chat ID (\u76EE\u6807\u4F1A\u8BDD ID):</label>
              <input type="text" id="cfg-tg-chat-id" class="form-input" value="${n}" placeholder="\u7FA4\u7EC4\u52A1\u5FC5\u4EE5 -100 \u5F00\u5934\uFF0C\u4F8B\u5982: -1002147483648" />
              <div style="font-size: 11px; color: var(--text-muted); margin-top: 6px; line-height: 1.6;">
                <div>\u{1F4A1} <strong>\u7FA4\u7EC4\u63A8\u9001\u6CE8\u610F\uFF1A</strong></div>
                <div>1. \u673A\u5668\u4EBA\u5FC5\u987B\u5148<strong>\u52A0\u5165\u8BE5 Telegram \u7FA4\u7EC4</strong>\u5E76\u8D4B\u4E88\u53D1\u8A00\u6743\u9650\uFF1B</div>
                <div>2. \u7FA4\u7EC4 Chat ID <strong>\u5FC5\u987B\u4EE5 <code>-100</code> \u5F00\u5934</strong>\uFF08\u4F8B\u5982 <code>-1002147483648</code>\uFF09\u3002\u82E5\u586B\u5199\u7EAF\u6B63\u6570\uFF08\u5982 <code>123456789</code>\uFF09\uFF0C\u6D88\u606F\u53EA\u4F1A\u53D1\u9001\u5230\u4E2A\u4EBA\u79C1\u804A\u800C\u4E0D\u4F1A\u53D1\u5230\u7FA4\u91CC\uFF01</div>
                <div>3. \u5FEB\u901F\u67E5\u7FA4 ID\uFF1A\u5C06 <code>@RawDataBot</code> \u6216 <code>@getmyid_bot</code> \u62C9\u5165\u7FA4\u5373\u53EF\u770B\u5230\u7FA4\u7EC4 <code>-100...</code> ID\u3002</div>
              </div>
            </div>
          </div>

          <!-- \u53F3\u680F: API \u7AEF\u70B9\u4E0E\u8FDE\u901A\u6027\u6D4B\u8BD5 -->
          <div style="background: var(--hover-bg); border: 1px solid var(--border-color); border-radius: 10px; padding: 18px;">
            <div style="font-size: 14px; font-weight: 600; color: var(--text-title); margin-bottom: 14px; display: flex; align-items: center; gap: 6px;">
              <span>\u{1F310}</span>
              <span>API \u7AEF\u70B9\u4E0E\u8FDE\u901A\u6027\u6D4B\u8BD5</span>
            </div>

            <div class="form-field" style="margin-bottom: 16px;">
              <label>Telegram API \u5730\u5740 (\u53CD\u4EE3 / \u81EA\u5EFA\u7AEF\u70B9):</label>
              <input type="text" id="cfg-tg-api-host" class="form-input" value="${a}" placeholder="\u9ED8\u8BA4: https://api.telegram.org" />
              <p style="font-size: 11px; color: var(--text-muted); margin-top: 4px;">\u5982\u56E0\u7F51\u7EDC\u73AF\u5883\u65E0\u6CD5\u76F4\u8FDE\u5B98\u65B9 API\uFF0C\u53EF\u586B\u5199 Cloudflare Worker \u53CD\u5411\u4EE3\u7406\u7AEF\u70B9\u6216\u81EA\u5B9A\u4E49\u4E2D\u8F6C\u5730\u5740\u3002</p>
            </div>

            <div class="form-field" style="margin-top: 14px; padding-top: 14px; border-top: 1px dashed var(--border-color);">
              <label>\u8FDE\u901A\u6027\u4E0E\u63A8\u9001\u6D4B\u8BD5\u8BF4\u660E:</label>
              <p style="font-size: 11px; color: var(--text-muted); line-height: 1.6; margin: 0;">
                \u{1F4A1} \u586B\u5199\u5B8C Bot Token \u4E0E Chat ID \u540E\uFF0C\u53EF\u76F4\u63A5\u70B9\u51FB\u53F3\u4E0A\u89D2<strong>\u3010\u{1F9EA} \u6D4B\u8BD5\u63A8\u9001\u3011</strong>\u6309\u94AE\u5B9E\u65F6\u9A8C\u8BC1\u8FDE\u901A\u6027\uFF0C\u65E0\u9700\u9884\u5148\u4FDD\u5B58\u914D\u7F6E\u3002
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `}function je(e,t,o,n=[],a=[],s=[],i=[],c=[],d=[],u=!0,h={}){return`<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
  <meta name="cloudflare-insights-beacon" content="false">
  <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>\u26A1</text></svg>">
  <title>\u63A7\u5236\u53F0 - CF Workers \u8282\u70B9\u4E0E\u8BA2\u9605\u7BA1\u7406</title>
  <script>
    // \u62E6\u622A\u5E76\u963B\u65AD Cloudflare \u8FB9\u7F18\u81EA\u52A8\u6CE8\u5165\u7684 beacon \u6027\u80FD\u63A2\u9488\u811A\u672C\uFF0C\u9632\u6B62\u62A5\u9519
    (function() {
      // 1. \u5F7B\u5E95\u62E6\u622A\u52A8\u6001\u63D2\u5165\u7684 Cloudflare beacon / insights \u811A\u672C
      const isBeacon = (node) => node && node.tagName === 'SCRIPT' && (
        (node.src && (node.src.includes('cloudflareinsights.com') || node.src.includes('beacon.min.js'))) ||
        node.hasAttribute('data-cf-beacon')
      );
      const originalAppendChild = Node.prototype.appendChild;
      const originalInsertBefore = Node.prototype.insertBefore;
      Node.prototype.appendChild = function(child) {
        if (isBeacon(child)) return child;
        return originalAppendChild.apply(this, arguments);
      };
      Node.prototype.insertBefore = function(newNode, referenceNode) {
        if (isBeacon(newNode)) return newNode;
        return originalInsertBefore.apply(this, arguments);
      };

      // 2. \u589E\u5F3A performance API \u5BB9\u9519\u4FDD\u62A4\uFF0C\u9632\u6B62\u7B2C\u4E09\u65B9\u811A\u672C\u6216 DevTools \u8BFB\u53D6 startTime \u65F6\u62A5\u7A7A\u6307\u9488
      if (typeof window !== 'undefined' && window.performance) {
        const dummyEntry = {
          name: location.href,
          entryType: 'navigation',
          startTime: 0,
          duration: 0,
          responseStart: 0,
          responseEnd: 0,
          domInteractive: 0,
          domContentLoadedEventStart: 0,
          domContentLoadedEventEnd: 0,
          domComplete: 0,
          loadEventStart: 0,
          loadEventEnd: 0
        };
        if (typeof window.performance.getEntriesByType === 'function') {
          const rawGetEntries = window.performance.getEntriesByType.bind(window.performance);
          window.performance.getEntriesByType = function(type) {
            try {
              const res = rawGetEntries(type);
              if (Array.isArray(res) && res.length > 0) return res;
              return [{ ...dummyEntry, entryType: type }];
            } catch {
              return [{ ...dummyEntry, entryType: type }];
            }
          };
        }
        if (typeof window.performance.getEntriesByName === 'function') {
          const rawGetByName = window.performance.getEntriesByName.bind(window.performance);
          window.performance.getEntriesByName = function(name, type) {
            try {
              const res = rawGetByName(name, type);
              if (Array.isArray(res) && res.length > 0) return res;
              return [{ ...dummyEntry, name: name, entryType: type || 'resource' }];
            } catch {
              return [{ ...dummyEntry, name: name, entryType: type || 'resource' }];
            }
          };
        }
      }
    })();
  <\/script>
  <style>
    ${De}
  </style>
</head>
<body>
  <!-- \u79FB\u52A8\u7AEF\u4FA7\u8FB9\u680F\u906E\u7F69\u80CC\u666F -->
  <div class="sidebar-backdrop" id="sidebar-backdrop" onclick="toggleMobileSidebar(false)"></div>

  <!-- \u5DE6\u4FA7\u5BFC\u822A\u83DC\u5355 (PC\u4FA7\u8FB9\u680F / \u79FB\u52A8\u7AEF\u6ED1\u51FA\u62BD\u5C49) -->
  <aside class="sidebar" id="app-sidebar">
    <div class="sidebar-header">
      <h2>\u26A1 \u8BA2\u9605\u63A7\u5236\u53F0</h2>
      <button class="sidebar-close-btn" onclick="toggleMobileSidebar(false)" aria-label="\u5173\u95ED\u83DC\u5355">&times;</button>
    </div>
    <nav class="sidebar-nav">
      <div class="nav-section-title">\u4E1A\u52A1\u529F\u80FD</div>
      <a class="nav-item active" id="nav-item-custom-sub" onclick="switchTab('custom-sub')">
        <span class="nav-icon">\u{1F4E6}</span>
        <span>\u666E\u901A\u8BA2\u9605</span>
      </a>
      <a class="nav-item" id="nav-item-cf-sub" onclick="switchTab('cf-sub')">
        <span class="nav-icon">\u26A1</span>
        <span>CF \u4F18\u9009\u8BA2\u9605</span>
      </a>
      <a class="nav-item" id="nav-item-access-logs" onclick="switchTab('access-logs')">
        <span class="nav-icon">\u{1F4CA}</span>
        <span>\u8BBF\u95EE\u65E5\u5FD7</span>
      </a>

      <div class="nav-section-divider"></div>

      <div class="nav-section-title">\u5B89\u5168\u7BA1\u63A7</div>
      <a class="nav-item" id="nav-item-ip-whitelist" onclick="switchTab('ip-whitelist')">
        <span class="nav-icon">\u2728</span>
        <span style="flex: 1;">IP \u767D\u540D\u5355</span>
        <span class="nav-badge-pill badge-success-pill" id="badge-whitelist-count">${c.length}</span>
      </a>
      <a class="nav-item" id="nav-item-ip-blacklist" onclick="switchTab('ip-blacklist')">
        <span class="nav-icon">\u{1F6E1}\uFE0F</span>
        <span style="flex: 1;">IP \u9ED1\u540D\u5355</span>
        <span class="nav-badge-pill badge-danger-pill" id="badge-blacklist-count">${i.length}</span>
      </a>

      <div class="nav-section-divider"></div>

      <div class="nav-section-title">
        <span>\u{1F310} \u5168\u5C40\u914D\u7F6E</span>
        <span class="nav-badge-pill" title="\u6B64\u5904\u7684\u914D\u7F6E\u5BF9\u5168\u7AD9\u6240\u6709\u8BA2\u9605\u7EDF\u4E00\u751F\u6548">\u5168\u7AD9\u751F\u6548</span>
      </div>
      <a class="nav-item" id="nav-item-security-config" onclick="switchTab('security-config')" title="\u914D\u7F6E\u5168\u5C40\u8BA2\u9605\u8DEF\u7531\u3001\u5B89\u5168Token\u3001\u56FD\u5BB6IP\u767D\u540D\u5355\u4E0E\u4EE3\u7406\u5BA2\u6237\u7AEF\u9650\u5236">
        <span class="nav-icon">\u{1F511}</span>
        <span style="flex: 1;">\u8BA2\u9605\u5B89\u5168\u914D\u7F6E</span>
        <span class="nav-badge-tag">\u5168\u5C40</span>
      </a>
      <a class="nav-item" id="nav-item-tg-config" onclick="switchTab('tg-config')" title="\u914D\u7F6E\u5168\u5C40 Telegram Bot \u8BA2\u9605\u8BBF\u95EE\u5B9E\u65F6\u63A8\u9001\u901A\u77E5">
        <span class="nav-icon">\u2708\uFE0F</span>
        <span style="flex: 1;">TG \u8BA2\u9605\u901A\u77E5</span>
        <span class="nav-badge-tag">\u5168\u5C40</span>
      </a>
    </nav>
    <div class="sidebar-footer">
      <a href="javascript:void(0)" onclick="handleLogout()" class="logout-btn">
        <span>\u{1F6AA}</span>
        <span>\u9000\u51FA\u767B\u5F55</span>
      </a>
    </div>
  </aside>

  <!-- \u53F3\u4FA7\u4E3B\u5DE5\u4F5C\u533A -->
  <main class="main-wrapper">
    <div class="topbar">
      <div style="display: flex; align-items: center; gap: 10px;">
        <button class="mobile-menu-btn" onclick="toggleMobileSidebar(true)" aria-label="\u6253\u5F00\u83DC\u5355">
          <span></span>
          <span></span>
          <span></span>
        </button>
        <div class="topbar-title" id="page-title">\u{1F4E6} \u666E\u901A\u8BA2\u9605\u7BA1\u7406</div>
      </div>
      <div style="display: flex; align-items: center; gap: 10px;">
        <div class="badge-session" id="session-countdown-badge" title="10\u5206\u949F\u65E0\u64CD\u4F5C\u5C06\u81EA\u52A8\u767B\u51FA\uFF0C\u4EFB\u610F\u64CD\u4F5C\u81EA\u52A8\u7EED\u671F10\u5206\u949F">
          <span>\u23F1\uFE0F</span>
          <span id="session-countdown-text">10:00</span>
        </div>
        <div class="badge-status">
          <span class="status-dot"></span>
          <span>KV \u8FD0\u884C\u4E2D</span>
        </div>
      </div>
    </div>

    <div class="content-area">
      ${Re(e,t,n)}
      ${_e(e,t,a,o)}
      ${Oe(s,i,c)}
      ${Me(c)}
      ${Ve(i)}
      ${Ue(t,d,u)}
      ${Fe(h)}
    </div>
  </main>

  <!-- \u5168\u5C40\u81EA\u5B9A\u4E49\u901A\u77E5 Toast \u5BB9\u5668 -->
  <div class="toast-container" id="toast-container"></div>

  <!-- \u5168\u5C40\u5168\u5C4F\u52A0\u8F7D\u906E\u7F69\u8499\u7248 (Loading Mask) -->
  <div class="loading-overlay" id="loading-overlay">
    <div class="loading-box">
      <div class="loading-spinner"></div>
      <div class="loading-text" id="loading-text">\u6B63\u5728\u5904\u7406\u4E2D\uFF0C\u8BF7\u7A0D\u5019...</div>
    </div>
  </div>

  <!-- \u5168\u5C40\u81EA\u5B9A\u4E49\u786E\u8BA4/\u5220\u9664/\u8B66\u544A\u5BF9\u8BDD\u6846 -->
  <div class="dialog-overlay" id="app-dialog">
    <div class="dialog-box">
      <div class="dialog-header">
        <span class="dialog-icon" id="dialog-icon">\u26A0\uFE0F</span>
        <h4 class="dialog-title" id="dialog-title">\u786E\u8BA4\u64CD\u4F5C</h4>
      </div>
      <p class="dialog-message" id="dialog-message">\u60A8\u786E\u5B9A\u8981\u6267\u884C\u6B64\u64CD\u4F5C\u5417\uFF1F</p>
      <div class="dialog-actions">
        <button type="button" class="btn-action btn-secondary" id="dialog-btn-cancel">\u53D6\u6D88</button>
        <button type="button" class="btn-action btn-danger" id="dialog-btn-confirm">\u786E\u8BA4\u5220\u9664</button>
      </div>
    </div>
  </div>

  <!-- CF \u4F18\u9009\u8282\u70B9\u751F\u6210\u6D4B\u8BD5\u7ED3\u679C\u5F39\u7A97 -->
  <div class="dialog-overlay" id="test-result-dialog">
    <div class="dialog-box dialog-box-large">
      <div class="dialog-header">
        <span class="dialog-icon">\u{1F9EA}</span>
        <h4 class="dialog-title" id="test-result-title">\u4F18\u9009\u8282\u70B9\u751F\u6210\u6D4B\u8BD5\u7ED3\u679C</h4>
      </div>
      <p class="dialog-message" id="test-result-summary" style="margin-bottom: 12px;">\u5DF2\u6210\u529F\u6839\u636E\u6A21\u677F\u548C\u4F18\u9009\u6E90\u751F\u6210\u4EE5\u4E0B\u8282\u70B9\uFF1A</p>
      <div class="test-result-box" id="test-result-content"></div>
      <div class="dialog-actions" style="margin-top: 16px;">
        <button type="button" class="btn-action btn-secondary" onclick="closeTestResultDialog()">\u5173\u95ED</button>
        <button type="button" class="btn-action btn-primary" onclick="copyTestResultContent()">\u{1F4CB} \u590D\u5236\u5168\u90E8\u751F\u6210\u8282\u70B9</button>
      </div>
    </div>
  </div>

  <!-- \u9875\u9762 JSON \u6570\u636E\u8F7D\u8377 -->
  <script type="application/json" id="data-plain-groups">${JSON.stringify(n).replace(/</g,"\\u003c")}<\/script>
  <script type="application/json" id="data-cf-groups">${JSON.stringify(a).replace(/</g,"\\u003c")}<\/script>
  <script type="application/json" id="data-sources">${JSON.stringify(o).replace(/</g,"\\u003c")}<\/script>
  <script type="application/json" id="data-blocked-ips">${JSON.stringify(i).replace(/</g,"\\u003c")}<\/script>
  <script type="application/json" id="data-whitelist-ips">${JSON.stringify(c).replace(/</g,"\\u003c")}<\/script>

  <script>
    ${Ne}
  <\/script>
</body>
</html>`}var Pt=new Map;function uo(e){let t=Date.now(),o=Pt.get(e);if(!o||t>o.resetAt){if(o={count:1,resetAt:t+6e4},Pt.set(e,o),Pt.size>2e3)for(let[n,a]of Pt.entries())t>a.resetAt&&Pt.delete(n);return{allowed:!0,count:1}}return o.count+=1,o.count>100?{allowed:!1,banned:!0,count:o.count}:o.count>30?{allowed:!1,banned:!1,count:o.count}:{allowed:!0,count:o.count}}function fo(e){let t="";try{t=decodeURIComponent(e.pathname+e.search).toLowerCase()}catch{t=(e.pathname+e.search).toLowerCase()}let o=[{name:"\u654F\u611F\u6269\u5C55\u540D\u626B\u63CF",regex:/\.(php\d?|asp|aspx|jsp|jspx|cgi|sh|bash|sql|bak|swp|zip|tar|gz|rar|7z)(\?|$)/i},{name:"\u5178\u578B\u63A2\u6D4B\u8DEF\u5F84",regex:/(^|\/)(wp-admin|wp-login|wp-content|wordpress|phpmyadmin|pma|adminer|actuator|swagger|api-docs|solr|struts)(\/|$)/i},{name:"\u654F\u611F\u914D\u7F6E\u6587\u4EF6\u626B\u63CF",regex:/(^|\/)(\.env|\.git|\.svn|\.docker|\.aws|\.ssh|\.htaccess|\.config)(\/|$)/i},{name:"\u6CE8\u5165\u7279\u5F81",regex:/(union\s+select|select\s+.*from|exec\s*\(|eval\s*\(|base64_decode|system\s*\(|cmd\.exe|\/bin\/(ba)?sh)/i},{name:"XSS \u8DE8\u7AD9\u7279\u5F81",regex:/(<script|javascript:|alert\(|document\.cookie)/i},{name:"\u8DEF\u5F84\u7A7F\u8D8A\u7279\u5F81",regex:/(\.\.\/|\.\.\\)/}];for(let n of o)if(n.regex.test(t))return n.name;return null}var Et=new Map;function go(e){let t=Date.now(),o=Et.get(e);if(!o||t-o.lastLoggedAt>3e5){let n=o?o.blockedCount:1;if(Et.set(e,{lastLoggedAt:t,blockedCount:1}),Et.size>2e3)for(let[a,s]of Et.entries())t-s.lastLoggedAt>6e5&&Et.delete(a);return{shouldLog:!0,count:n}}return o.blockedCount+=1,{shouldLog:!1,count:o.blockedCount}}var mo=["clash","mihomo","meta","stash","shadowrocket","quantumult","surge","loon","sing-box","singbox","v2ray","v2rayn","v2rayng","v2rayu","v2rayx","xray","nekoray","nekobox","matsuri","hiddify","egern","passwall","openwrt","surfboard","flclash","karing","potatso","pharos","subconverter","leaf","trojan"];function He({request:e,userAgent:t,isAuthed:o,isWhitelisted:n,groupAllowedCountries:a,globalAllowedCountries:s,proxyClientOnly:i,isLocal:c}){if(o||n||c)return{allowed:!0};if(i){let u=(t||"").toLowerCase();if(!(u?mo.some(p=>u.includes(p)):!1))return{allowed:!1,status:403,reason:"\u975E\u4EE3\u7406\u5BA2\u6237\u7AEF\u62E6\u622A",message:"403 Forbidden"}}let d=Array.isArray(a)&&a.length>0?a:s;if(Array.isArray(d)&&d.length>0){let u=e.cf?(e.cf.country||"").toUpperCase():"";if(!u||!d.includes(u))return{allowed:!1,status:403,reason:`\u56FD\u5BB6\u5730\u533A\u53D7\u9650 [${u||"\u672A\u77E5\u5730\u533A"}]`,message:"403 Forbidden"}}return{allowed:!0}}function Z(e){return e?String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"):""}function We(e,t,o,n){if(!t||!t.enabled||!t.token||!t.chatId)return;let{subType:a,subName:s,ip:i,location:c,ua:d,time:u,viewsInfo:h}=o,p=`\u{1F4E2} <b>\u8BA2\u9605\u62C9\u53D6\u901A\u77E5</b>

\u{1F4CC} <b>\u8BA2\u9605\u7C7B\u578B:</b> ${Z(a)}
`+(s?`\u{1F3F7}\uFE0F <b>\u8BA2\u9605\u540D\u79F0:</b> ${Z(s)}
`:"")+`\u{1F310} <b>\u5BA2\u6237\u7AEF IP:</b> <code>${Z(i)}</code>
\u{1F4CD} <b>\u5730\u7406\u4F4D\u7F6E:</b> ${Z(c||"\u672A\u77E5")}
`+(h?`\u{1F4CA} <b>\u8BBF\u95EE\u7EDF\u8BA1:</b> ${Z(h)}
`:"")+`\u23F0 <b>\u62C9\u53D6\u65F6\u95F4:</b> ${Z(u)}
\u{1F4F1} <b>User-Agent:</b> <code>${Z(d||"\u672A\u77E5")}</code>`,m=Ht(e,p,t);n&&n.waitUntil?n.waitUntil(m):m.catch(b=>console.error("[TG Notify Error]:",b))}var en={async fetch(e,t,o){try{let qt=function(r){try{let f=new URL(r);if(f.protocol!=="http:"&&f.protocol!=="https:")return!1;let l=f.hostname.toLowerCase();return!(l==="localhost"||l==="0.0.0.0"||l==="::1"||l==="[::1]"||l.startsWith("127.")||l.startsWith("10.")||l.startsWith("192.168.")||l.startsWith("169.254.")||/^172\.(1[6-9]|2[0-9]|3[0-1])\./.test(l)||l.startsWith("fc")||l.startsWith("fd")||l.startsWith("fe80:"))}catch{return!1}},Ot=function(r){if(!Array.isArray(r))return[];let f=[];for(let l of r){if(!l)continue;if(l.content&&typeof l.content=="string"&&l.content.trim()){f.push({id:(l.id||"src_fixed_"+lt(6)).toLowerCase().trim(),name:typeof l.name=="string"?l.name.trim():"",content:l.content.trim(),enabled:l.enabled!==!1});continue}if(!l.url)continue;let x=String(l.url).trim().match(/https?:\/\/[^\s]+/gi);if(x&&x.length>1)for(let T of x)f.push({...l,url:T,id:""});else f.push(l)}return f.filter(l=>l&&(l.content&&typeof l.content=="string"&&l.content.trim()||l.url&&qt(l.url.trim()))).map((l,y)=>{if(l.content)return{id:(l.id||"src_"+(y+1)).toLowerCase().trim(),name:l.name||"",content:l.content.trim(),enabled:l.enabled!==!1};let x=l.url.trim(),T="\u4F18\u9009\u6E90 "+(y+1);return x.includes("ips-v4")?T="Cloudflare IPv4":x.includes("ips-v6")?T="Cloudflare IPv6":x.includes("client/v4/ips")?T="Cloudflare \u5B98\u65B9 IP":x.includes("ipdb.api.030101.xyz")?x.includes("bestproxy")?T="IPDB \u4F18\u8D28\u53CD\u4EE3":x.includes("cfv4")?T="IPDB CFv4\u53CD\u4EE3":T="IPDB \u4F18\u9009 IP":x.includes("wetest.vip")&&(T="Wetest \u4F18\u9009 IP"),{id:(l.id||"src_"+(y+1)).toLowerCase().trim(),name:l.name||T,url:x,enabled:l.enabled!==!1}})},n=new URL(e.url),a=(t.ADMIN||"").trim(),s=a?await se(a):"",i=!!(t.KV&&typeof t.KV.get=="function"),c=!!a,d=!!(t.KV_ID||t.CLOUDFLARE_KV_ID||"").trim(),u=!!(t.CF_PAGES==="1"||t.CF_PAGES_COMMIT_SHA||t.CF_PAGES_BRANCH||t.CF_PAGES_URL||n.hostname.endsWith(".pages.dev"));if(n.pathname==="/favicon.ico"||n.pathname.startsWith("/favicon")||n.pathname.startsWith("/apple-touch-icon")||n.pathname==="/site.webmanifest"||n.pathname==="/browserconfig.xml")return new Response(null,{status:204});if(n.pathname==="/robots.txt")return new Response(`User-agent: *
Disallow: /
`,{status:200,headers:{"Content-Type":"text/plain; charset=utf-8"}});let h=e.headers.get("x-forwarded-for")||"",p=e.headers.get("CF-Connecting-IP")||(h?h.split(",")[0].trim():"")||"127.0.0.1",m=e.cf?`${e.cf.country||"Global"} ${e.cf.city||""}`.trim():"Local",b=e.headers.get("User-Agent")||"",g=new Date().toLocaleString("zh-CN",{timeZone:"Asia/Shanghai",hour12:!1}),v=n.protocol==="https:"?"; Secure":"",N=ie(e,"auth_session"),k=await ke(t,N,s,a),Y=()=>Ee(t,C,F),ut=(r,f)=>Be(r,f,t,C,j),G=()=>ve(t,s);async function q(r){if(!k||!a)return r;try{let f=await G(),l=new Headers(r.headers);return l.set("Set-Cookie",`auth_session=${f}; Path=/; HttpOnly${v}; SameSite=Lax; Max-Age=600`),new Response(r.body,{status:r.status,statusText:r.statusText,headers:l})}catch{return r}}let[X,R]=await Promise.all([he(t),kt(t)]),W=Lt(p),_=ct(p,X),tt=!W&&ct(p,R);if(!_&&tt){let r=go(p);if(r.shouldLog){let f=r.count>1?`\u{1F6AB} IP\u62E6\u622A\u62D2\u7EDD (\u8FD15\u5206\u949F\u7D2F\u8BA1\u62E6\u622A ${r.count} \u6B21)`:"\u{1F6AB} IP\u62E6\u622A\u62D2\u7EDD",l=H(t,{time:g,ip:p,location:m,status:403,path:n.pathname,type:f,ua:b});o&&o.waitUntil?o.waitUntil(l):await l}return new Response("403 Forbidden",{status:403,headers:{"Content-Type":"text/plain; charset=utf-8"}})}if(!_){let r=fo(n);if(r){!ct(p,R)&&!W&&(R.push(p),await dt(t,R));let f=H(t,{time:g,ip:p,location:m,status:403,path:n.pathname,type:`\u{1F6AB} \u89E6\u53D1 WAF \u5A01\u80C1\u6307\u7EB9\u963B\u65AD [${r}] (${n.pathname})\uFF0CIP \u5DF2\u88AB\u6C38\u4E45\u5C01\u7981`,ua:b});return o&&o.waitUntil?o.waitUntil(f):await f,new Response("403 Forbidden",{status:403,headers:{"Content-Type":"text/plain; charset=utf-8"}})}if(!W&&!k){let f=uo(p);if(!f.allowed)if(f.banned){!ct(p,R)&&!W&&(R.push(p),await dt(t,R));let l=H(t,{time:g,ip:p,location:m,status:403,path:n.pathname,type:`\u{1F6AB} \u89E6\u53D1 CC \u5237\u9891\u6076\u610F\u653B\u51FB (${f.count} \u6B21/\u5206)\uFF0CIP \u5DF2\u88AB\u6C38\u4E45\u5C01\u7981`,ua:b});return o&&o.waitUntil?o.waitUntil(l):await l,new Response("403 Forbidden",{status:403,headers:{"Content-Type":"text/plain; charset=utf-8"}})}else{let l=H(t,{time:g,ip:p,location:m,status:429,path:n.pathname,type:`\u26A0\uFE0F \u89E6\u53D1\u9AD8\u9891\u9650\u6D41\u4FDD\u62A4 (${f.count} \u6B21/\u5206)`,ua:b});return o&&o.waitUntil?o.waitUntil(l):await l,new Response("429 Too Many Requests",{status:429,headers:{"Content-Type":"text/plain; charset=utf-8","Retry-After":"60"}})}}}async function st(r){let f=await Ie(t,p);if(f>=3&&!_){!ct(p,R)&&!W&&(R.push(p),await dt(t,R));let x=H(t,{time:g,ip:p,location:m,status:403,path:n.pathname,type:`\u{1F6AB} \u8BA2\u9605\u4EE4\u724C\u66B4\u529B\u7834\u89E3\u5C1D\u8BD5\u8FDE\u7EED\u8FBE 3 \u6B21 (${r})\uFF0CIP \u5DF2\u88AB\u6C38\u4E45\u5C01\u7981`,ua:b});return o&&o.waitUntil?o.waitUntil(x):await x,new Response("403 Forbidden",{status:403,headers:{"Content-Type":"text/plain; charset=utf-8"}})}let l=Math.max(0,3-f),y=H(t,{time:g,ip:p,location:m,status:401,path:n.pathname,type:`\u{1F512} ${r}\u9274\u6743\u672A\u901A\u8FC7 (\u7B2C ${f} \u6B21\u5931\u8D25${_?"\uFF0C\u767D\u540D\u5355\u8C41\u514D":`\uFF0C\u5269\u4F59 ${l} \u6B21\u5C06\u88AB\u6C38\u4E45\u5C01\u7981`})`,ua:b});return o&&o.waitUntil?o.waitUntil(y):await y,new Response("401 Unauthorized",{status:401,headers:{"Content-Type":"text/plain; charset=utf-8"}})}let[J,ht,O,K,it,ft,bt,Q]=await Promise.all([ce(t),re(t),le(t),de(t),pe(t),ue(t),ge(t),jt(t)]),et=n.pathname.replace(/^\/+|\/+$/g,""),M=O.find(r=>r.id.toLowerCase()===et.toLowerCase());if(M){let r=He({request:e,userAgent:b,isAuthed:k,isWhitelisted:_,groupAllowedCountries:M.allowedCountries,globalAllowedCountries:ft,proxyClientOnly:bt,isLocal:W});if(!r.allowed){let A=H(t,{time:g,ip:p,location:m,status:r.status,path:n.pathname,type:`\u{1F6AB} \u666E\u901A\u8BA2\u9605\u62E6\u622A [${r.reason}]`,ua:b});return o&&o.waitUntil?o.waitUntil(A):await A,new Response(r.message,{status:r.status,headers:{"Content-Type":"text/plain; charset=utf-8"}})}let f=n.searchParams.get("token")||n.searchParams.get("pwd")||"";if(it&&!k&&f!==it)return st("\u666E\u901A\u8BA2\u9605");let l=Ft(t,p);o&&o.waitUntil?o.waitUntil(l):await l;let y=M.maxViews!==void 0&&M.maxViews!==null&&M.maxViews>0?M.maxViews:0,x=(M.views||0)+1;if(y>0&&x>=y){let A=O.filter(U=>U.id.toLowerCase()!==M.id.toLowerCase()),I=gt(t,A);o&&o.waitUntil?o.waitUntil(I):await I}else{M.views=x;let A=gt(t,O);o&&o.waitUntil?o.waitUntil(A):await A}let T=H(t,{time:g,ip:p,location:m,status:200,path:n.pathname,type:`\u666E\u901A\u8BA2\u9605 [${M.name||M.id}]`,ua:b});o&&o.waitUntil?o.waitUntil(T):await T,We(t,Q,{subType:"\u72EC\u7ACB\u666E\u901A\u8BA2\u9605",subName:M.name||M.id,ip:p,location:m,ua:b,time:g,viewsInfo:y>0?`${x} / ${y} \u6B21 (\u9605\u540E\u5373\u711A)`:`${x} \u6B21`},o);let B=n.searchParams.get("format")||"base64",$=Wt(M.nodes);if($.length===0)return new Response("404 Not Found",{status:404,headers:{"Content-Type":"text/plain; charset=utf-8"}});let V=$.join(`
`),z=B==="raw"?V:yt(V);return new Response(z,{status:200,headers:{"Content-Type":"text/plain; charset=utf-8","Cache-Control":"no-store, no-cache, must-revalidate, max-age=0",Pragma:"no-cache","Access-Control-Allow-Origin":"*","Subscription-Userinfo":"upload=0; download=0; total=1073741824000; expire=0","Profile-Update-Interval":"24"}})}let E=K.find(r=>r.id.toLowerCase()===et.toLowerCase());if(E){let r=He({request:e,userAgent:b,isAuthed:k,isWhitelisted:_,groupAllowedCountries:E.allowedCountries,globalAllowedCountries:ft,proxyClientOnly:bt,isLocal:W});if(!r.allowed){let I=H(t,{time:g,ip:p,location:m,status:r.status,path:n.pathname,type:`\u{1F6AB} CF\u4F18\u9009\u8BA2\u9605\u62E6\u622A [${r.reason}]`,ua:b});return o&&o.waitUntil?o.waitUntil(I):await I,new Response(r.message,{status:r.status,headers:{"Content-Type":"text/plain; charset=utf-8"}})}let f=n.searchParams.get("token")||n.searchParams.get("pwd")||"";if(it&&!k&&f!==it)return st("CF\u4F18\u9009\u8BA2\u9605");let l=Ft(t,p);o&&o.waitUntil?o.waitUntil(l):await l;let y=E.maxViews!==void 0&&E.maxViews!==null&&E.maxViews>0?E.maxViews:0,x=(E.views||0)+1;if(y>0&&x>=y){let I=K.filter(ot=>ot.id.toLowerCase()!==E.id.toLowerCase()),U=mt(t,I);o&&o.waitUntil?o.waitUntil(U):await U}else{E.views=x;let I=mt(t,K);o&&o.waitUntil?o.waitUntil(I):await I}let T=H(t,{time:g,ip:p,location:m,status:200,path:n.pathname,type:`CF\u4F18\u9009\u8BA2\u9605 [${E.name||E.id}]`,ua:b});o&&o.waitUntil?o.waitUntil(T):await T,We(t,Q,{subType:"\u72EC\u7ACB CF \u4F18\u9009\u8BA2\u9605",subName:E.name||E.id,ip:p,location:m,ua:b,time:g,viewsInfo:y>0?`${x} / ${y} \u6B21 (\u9605\u540E\u5373\u711A)`:`${x} \u6B21`},o);let B=n.searchParams.get("format")||"base64",$=E.baseVless&&E.baseVless.trim()?E.baseVless.trim():ht,V=E.useApiSources!==!1,z=[];if(V&&(z=J,Array.isArray(E.sources)&&E.sources.length>0))if(typeof E.sources[0]=="object")z=E.sources;else{let I=E.sources.map(U=>String(U).toLowerCase());z=J.filter(U=>U&&U.id&&I.includes(String(U.id).toLowerCase())),z.length===0&&(z=J)}let A=[];return E.fixedHosts&&E.fixedHosts.trim()&&A.push({id:"fixed_hosts",name:"",content:E.fixedHosts.trim(),enabled:!0}),A.push(...z),await Gt($,A,B)}if(n.pathname.startsWith("/api/")&&n.pathname!=="/api/captcha"){if(!k)return new Response(JSON.stringify({error:"Unauthorized",message:"\u767B\u5F55\u4F1A\u8BDD\u5DF2\u8FC7\u671F\u6216\u672A\u767B\u5F55\uFF0C\u8BF7\u91CD\u65B0\u767B\u5F55"}),{status:401,headers:{"Content-Type":"application/json; charset=utf-8"}});if(!i||!c)return new Response(JSON.stringify({success:!1,error:"\u7CFB\u7EDF\u5C1A\u672A\u5B8C\u6210\u521D\u59CB\u5316\u914D\u7F6E"}),{status:500,headers:{"Content-Type":"application/json; charset=utf-8"}})}async function w(r,f=200){let l=typeof r=="string"?r:JSON.stringify(r);return q(new Response(l,{status:f,headers:{"Content-Type":"application/json; charset=utf-8"}}))}if(n.pathname==="/api/session-ping"&&e.method==="POST")return k?w({success:!0}):new Response("Unauthorized",{status:401});if(n.pathname==="/api/security-config"&&e.method==="POST"){if(!k)return new Response("Unauthorized",{status:401});try{let r=await e.json(),f=String(r.token??"").trim();return f&&!/^[a-zA-Z0-9]{12,33}$/.test(f)?w({error:"\u5B89\u5168\u4EE4\u724C\u5FC5\u987B\u4E3A 12~33 \u4F4D\u5B57\u6BCD\u6216\u6570\u5B57 (a-zA-Z0-9)"},400):(await Vt(t,f),r.allowedCountries!==void 0&&await fe(t,r.allowedCountries),r.proxyClientOnly!==void 0&&await me(t,r.proxyClientOnly),w({success:!0}))}catch{return w({error:"Invalid JSON payload"},400)}}if(n.pathname==="/api/tg-config"&&e.method==="POST"){if(!k)return new Response("Unauthorized",{status:401});try{let r=await e.json();return await Se(t,{enabled:!!r.enabled,token:(r.token||"").trim(),chatId:(r.chatId||"").trim(),apiHost:(r.apiHost||"").trim()||"https://api.telegram.org"}),w({success:!0})}catch(r){return w({error:r.message||"Invalid JSON payload"},400)}}if(n.pathname==="/api/test-tg-notify"&&e.method==="POST"){if(!k)return new Response("Unauthorized",{status:401});try{let r=await e.json(),f={enabled:!0,force:!0,token:(r.token||"").trim(),chatId:(r.chatId||"").trim(),apiHost:(r.apiHost||"").trim()||"https://api.telegram.org"};if(!f.token||!f.chatId)return w({error:"Bot Token \u548C Chat ID \u4E0D\u80FD\u4E3A\u7A7A"},400);let l=`\u{1F389} <b>Telegram \u8BA2\u9605\u901A\u77E5\u8FDE\u901A\u6027\u6D4B\u8BD5\u6210\u529F\uFF01</b>

\u{1F4E1} <b>\u63A8\u9001\u670D\u52A1:</b> CF Workers \u8BA2\u9605\u901A\u77E5\u5F15\u64CE
\u{1F310} <b>\u53D1\u8D77 IP:</b> <code>${Z(p)}</code>
\u{1F4CD} <b>\u53D1\u8D77\u4F4D\u7F6E:</b> ${Z(m)}
\u23F0 <b>\u6D4B\u8BD5\u65F6\u95F4:</b> ${Z(g)}
\u{1F4AC} <b>Chat ID:</b> <code>${Z(f.chatId)}</code>

\u2705 \u673A\u5668\u4EBA\u914D\u7F6E\u6B63\u786E\uFF0C\u5F53\u6709\u5BA2\u6237\u7AEF\u62C9\u53D6\u8282\u70B9\u8BA2\u9605\u65F6\uFF0C\u5C06\u4F1A\u5728\u6B64\u5904\u5B9E\u65F6\u6536\u5230\u63A8\u9001\uFF01`,y=await Ht(t,l,f);return w(y,y.success?200:400)}catch(r){return w({error:r.message},500)}}let Kt=["api","login","logout","favicon.ico","robots.txt","sub","assets","static","dashboard"];if(n.pathname==="/api/custom-groups"&&e.method==="POST"){if(!k)return new Response("Unauthorized",{status:401});try{let r=await e.json(),f=(r.name||"").trim();if(!f)return w({error:"\u8BA2\u9605\u540D\u79F0\u4E0D\u80FD\u4E3A\u7A7A"},400);if(f.length>30)return w({error:"\u8BA2\u9605\u540D\u79F0\u4E0D\u80FD\u8D85\u8FC730\u4E2A\u5B57"},400);let l=((r.id||"").trim()||lt(12,33)).toLowerCase();if(!/^[a-zA-Z0-9_-]{1,64}$/.test(l))return w({error:"\u8BA2\u9605 ID \u683C\u5F0F\u4E0D\u5408\u6CD5\uFF0C\u4EC5\u652F\u6301\u5B57\u6BCD\u3001\u6570\u5B57\u3001\u4E0B\u5212\u7EBF\u53CA\u8FDE\u5B57\u7B26"},400);if(Kt.includes(l))return w({error:"\u6B64\u8BA2\u9605 ID \u4E3A\u7CFB\u7EDF\u4FDD\u7559\u5173\u952E\u5B57\uFF0C\u8BF7\u4F7F\u7528\u5176\u4ED6\u540D\u79F0"},400);if(K.some(I=>I.id.toLowerCase()===l))return w({error:"\u6B64\u8BA2\u9605 ID \u5DF2\u5B58\u5728\u4E8E CF \u4F18\u9009\u8BA2\u9605\u4E2D\uFF0C\u8BF7\u4F7F\u7528\u5176\u4ED6 ID"},400);let y=Wt(r.nodes||"");if(y.length===0)return w({error:"\u8282\u70B9\u5217\u8868\u4E0D\u80FD\u4E3A\u7A7A\uFF0C\u4E14\u5FC5\u987B\u5305\u542B\u81F3\u5C11\u4E00\u4E2A\u6709\u6548\u7684\u8282\u70B9\u94FE\u63A5\uFF08\u5982 vless://, vmess://, ss://, trojan:// \u7B49\uFF09"},400);let x=y.join(`
`),T=typeof r.maxViews=="number"?r.maxViews:parseInt(r.maxViews,10),B=!isNaN(T)&&T>0?Math.min(999,Math.max(0,T)):0,$=O.find(I=>I.id.toLowerCase()===l),V=O.filter(I=>I.id.toLowerCase()!==l),z=0;$&&$.maxViews===B?z=$.views||0:z=0;let A=Array.isArray(r.allowedCountries)?r.allowedCountries.map(I=>String(I).trim().toUpperCase()).filter(I=>/^[A-Z]{2}$/.test(I)):typeof r.allowedCountries=="string"?r.allowedCountries.split(",").map(I=>I.trim().toUpperCase()).filter(I=>/^[A-Z]{2}$/.test(I)):[];return V.push({id:l,name:f,maxViews:B,views:z,nodes:x,allowedCountries:A}),await gt(t,V),w({success:!0,id:l,group:{id:l,name:f}})}catch{return w({error:"Invalid JSON payload"},400)}}if(n.pathname==="/api/custom-groups/batch-delete"&&e.method==="POST"){if(!k)return new Response("Unauthorized",{status:401});try{let r=await e.json(),f=(Array.isArray(r.ids)?r.ids:[]).map(y=>String(y).toLowerCase().trim()),l=O.filter(y=>y&&y.id&&!f.includes(y.id.toLowerCase()));return await gt(t,l),w({success:!0,count:f.length})}catch{return w({error:"Invalid JSON payload"},400)}}if(n.pathname.startsWith("/api/custom-groups/")&&e.method==="DELETE"||n.pathname==="/api/custom-groups/delete"&&e.method==="POST"){if(!k)return new Response("Unauthorized",{status:401});let r="";if(e.method==="DELETE")r=decodeURIComponent(n.pathname.replace("/api/custom-groups/","")).toLowerCase().trim();else try{let l=await e.json();r=String(l.id||"").toLowerCase().trim()}catch{}let f=O.filter(l=>l&&l.id&&l.id.toLowerCase()!==r);return await gt(t,f),w({success:!0})}if(n.pathname==="/api/cf-groups"&&e.method==="POST"){if(!k)return new Response("Unauthorized",{status:401});try{let r=await e.json(),f=(r.name||"").trim();if(!f)return w({error:"\u8BA2\u9605\u540D\u79F0\u4E0D\u80FD\u4E3A\u7A7A"},400);if(f.length>30)return w({error:"\u8BA2\u9605\u540D\u79F0\u4E0D\u80FD\u8D85\u8FC730\u4E2A\u5B57"},400);let l=((r.id||"").trim()||lt(12,33)).toLowerCase();if(!/^[a-zA-Z0-9_-]{1,64}$/.test(l))return w({error:"\u8BA2\u9605 ID \u683C\u5F0F\u4E0D\u5408\u6CD5\uFF0C\u4EC5\u652F\u6301\u5B57\u6BCD\u3001\u6570\u5B57\u3001\u4E0B\u5212\u7EBF\u53CA\u8FDE\u5B57\u7B26"},400);if(Kt.includes(l))return w({error:"\u6B64\u8BA2\u9605 ID \u4E3A\u7CFB\u7EDF\u4FDD\u7559\u5173\u952E\u5B57\uFF0C\u8BF7\u4F7F\u7528\u5176\u4ED6\u540D\u79F0"},400);if(O.some(L=>L.id.toLowerCase()===l))return w({error:"\u6B64\u8BA2\u9605 ID \u5DF2\u5B58\u5728\u4E8E\u666E\u901A\u8BA2\u9605\u4E2D\uFF0C\u8BF7\u4F7F\u7528\u5176\u4ED6 ID"},400);let y=(r.baseVless||"").trim();if(y){let L=It(y);if(!L||!L.uuid||!L.port)return w({error:"\u57FA\u7840 VLESS \u6A21\u677F\u8282\u70B9\u683C\u5F0F\u4E0D\u5408\u6CD5\uFF0C\u672A\u80FD\u89E3\u6790\u51FA\u6709\u6548\u7684 UUID \u6216\u7AEF\u53E3"},400)}let x=typeof r.maxViews=="number"?r.maxViews:parseInt(r.maxViews,10),T=!isNaN(x)&&x>0?Math.min(999,Math.max(0,x)):0,B=K.find(L=>L.id.toLowerCase()===l),$=K.filter(L=>L.id.toLowerCase()!==l),V=0;B&&B.maxViews===T?V=B.views||0:V=0;let z=Array.isArray(r.allowedCountries)?r.allowedCountries.map(L=>String(L).trim().toUpperCase()).filter(L=>/^[A-Z]{2}$/.test(L)):typeof r.allowedCountries=="string"?r.allowedCountries.split(",").map(L=>L.trim().toUpperCase()).filter(L=>/^[A-Z]{2}$/.test(L)):[],A=Array.isArray(r.sources)?Ot(r.sources):[];if(Array.isArray(r.sources)&&r.sources.length>0&&A.length===0)return w({error:"\u4F18\u9009\u63A5\u53E3\u6E90\u5730\u5740\u4E0D\u5408\u6CD5\uFF0C\u8BF7\u586B\u5199\u6709\u6548\u7684\u516C\u5171 HTTP/HTTPS \u5730\u5740\u6216 IP/\u57DF\u540D"},400);let I=typeof r.fixedHosts=="string"?r.fixedHosts.trim():"",U=Jt(I);if(U.invalidLines.length>0)return w({error:`\u56FA\u5B9A\u4F18\u9009 IP/\u57DF\u540D\u4E2D\u5B58\u5728\u65E0\u6548\u6761\u76EE: "${U.invalidLines[0]}"\uFF08\u8BF7\u586B\u5199\u5408\u6CD5\u7684 IPv4 / IPv6 / CIDR / \u57DF\u540D\uFF0C\u4E0D\u652F\u6301 http(s):// \u63A5\u53E3\u5730\u5740\uFF09`},400);let ot=r.useApiSources!==!1;return!ot&&!U.validText?w({error:"\u5173\u95ED API \u63A5\u53E3\u6E90\u65F6\uFF0C\u8BF7\u81F3\u5C11\u8F93\u5165\u4E00\u4E2A\u6709\u6548\u7684\u56FA\u5B9A\u4F18\u9009 IP \u6216\u57DF\u540D"},400):($.push({id:l,name:f,maxViews:T,views:V,baseVless:y,fixedHosts:U.validText,useApiSources:ot,sources:A,allowedCountries:z}),await mt(t,$),w({success:!0,id:l,group:{id:l,name:f}}))}catch{return w({error:"Invalid JSON payload"},400)}}if(n.pathname==="/api/cf-groups/batch-delete"&&e.method==="POST"){if(!k)return new Response("Unauthorized",{status:401});try{let r=await e.json(),f=(Array.isArray(r.ids)?r.ids:[]).map(y=>String(y).toLowerCase().trim()),l=K.filter(y=>y&&y.id&&!f.includes(y.id.toLowerCase()));return await mt(t,l),w({success:!0,count:f.length})}catch{return w({error:"Invalid JSON payload"},400)}}if(n.pathname.startsWith("/api/cf-groups/")&&e.method==="DELETE"||n.pathname==="/api/cf-groups/delete"&&e.method==="POST"){if(!k)return new Response("Unauthorized",{status:401});let r="";if(e.method==="DELETE")r=decodeURIComponent(n.pathname.replace("/api/cf-groups/","")).toLowerCase().trim();else try{let l=await e.json();r=String(l.id||"").toLowerCase().trim()}catch{}let f=K.filter(l=>l&&l.id&&l.id.toLowerCase()!==r);return await mt(t,f),w({success:!0})}if(n.pathname==="/api/sources"&&e.method==="POST"){if(!k)return new Response("Unauthorized",{status:401});try{let r=await e.json();if(r.sources&&Array.isArray(r.sources)){let B=Ot(r.sources);return await $t(t,B),w({success:!0,count:B.length})}let f=r.url?r.url.trim():"",l=r.name?r.name.trim():"";if(!l&&f&&(f.includes("ips-v4")?l="Cloudflare IPv4":f.includes("ips-v6")?l="Cloudflare IPv6":f.includes("client/v4/ips")?l="Cloudflare \u5B98\u65B9 IP":f.includes("ipdb.api.030101.xyz")?f.includes("bestproxy")?l="IPDB \u4F18\u8D28\u53CD\u4EE3":f.includes("cfv4")?l="IPDB CFv4\u53CD\u4EE3":l="IPDB \u4F18\u9009 IP":f.includes("wetest.vip")&&(l="Wetest \u4F18\u9009 IP")),!l||!f)return w({error:"\u7F3A\u5C11\u5FC5\u586B\u5B57\u6BB5\uFF08\u540D\u79F0\u548C\u5730\u5740\u4E3A\u5FC5\u586B\uFF09"},400);if(!qt(f))return w({error:"\u4F18\u9009\u6E90\u5730\u5740\u5FC5\u987B\u4E3A\u5408\u6CD5\u7684\u516C\u5171 HTTP/HTTPS \u5730\u5740\uFF0C\u7981\u6B62\u79C1\u6709\u7F51\u7EDC\u5730\u5740"},400);let y=(r.id||"src_"+lt(8,25)).toLowerCase().trim(),x=J.filter(B=>B.id.toLowerCase()!==y),T={id:y,name:l,url:f,enabled:!0};return x.push(T),await $t(t,x),w({success:!0,source:T})}catch{return w({error:"Invalid JSON payload"},400)}}if(n.pathname.startsWith("/api/sources/")&&e.method==="DELETE"){if(!k)return new Response("Unauthorized",{status:401});let r=decodeURIComponent(n.pathname.replace("/api/sources/","")).toLowerCase().trim(),f=J.filter(l=>l.id.toLowerCase()!==r);return await $t(t,f),w({success:!0})}if(n.pathname==="/api/test-cf-nodes"&&e.method==="POST"){if(!k)return new Response("Unauthorized",{status:401});try{let r=await e.json(),f=(r.baseVless||"").trim()||ht||t.BASE_VLESS||"";if(!f)return w({success:!1,content:"\u672A\u8BBE\u7F6E\u57FA\u7840 VLESS \u6A21\u677F\u8282\u70B9\uFF0C\u4E14\u672A\u68C0\u6D4B\u5230\u5168\u5C40\u57FA\u7840\u8282\u70B9\uFF0C\u8BF7\u5148\u5728\u5F39\u7A97\u8F93\u5165\u6216\u914D\u7F6E\u5168\u5C40\u57FA\u7840\u8282\u70B9"},400);let l=It(f);if(!l||!l.uuid||!l.port)return w({success:!1,content:"\u57FA\u7840 VLESS \u6A21\u677F\u8282\u70B9\u683C\u5F0F\u4E0D\u5408\u6CD5\uFF0C\u672A\u80FD\u89E3\u6790\u51FA\u6709\u6548\u7684 VLESS \u8282\u70B9\u94FE\u63A5"},400);let y=typeof r.fixedHosts=="string"?r.fixedHosts.trim():"",x=Jt(y);if(x.invalidLines.length>0)return w({success:!1,content:`\u56FA\u5B9A\u4F18\u9009 IP/\u57DF\u540D\u4E2D\u5B58\u5728\u65E0\u6548\u6761\u76EE: "${x.invalidLines[0]}"`},400);let T=r.useApiSources!==!1,B=[];if(T)if(Array.isArray(r.sources)&&r.sources.length>0)if(typeof r.sources[0]=="object")B=Ot(r.sources);else{let A=r.sources.map(I=>String(I).toLowerCase());B=J.filter(I=>I&&I.id&&A.includes(String(I.id).toLowerCase())),B.length===0&&(B=J)}else B=J;let $=[];if(x.validText&&$.push({id:"fixed_hosts",name:"",content:x.validText,enabled:!0}),$.push(...B),$.length===0)return w({success:!1,content:"\u8BF7\u81F3\u5C11\u586B\u5199\u4E00\u4E2A\u56FA\u5B9A\u4F18\u9009 IP/\u57DF\u540D\uFF0C\u6216\u542F\u7528\u5E76\u914D\u7F6E\u4F18\u9009 API \u63A5\u53E3\u6E90"},400);let V=await Gt(f,$,"raw"),z=await V.text();return w({success:V.ok,status:V.status,content:z},V.status)}catch(r){return w({success:!1,content:"\u751F\u6210\u6D4B\u8BD5\u8282\u70B9\u5931\u8D25: "+(r.message||String(r))},500)}}if(n.pathname==="/api/blocked-ips"&&e.method==="POST"){if(!k)return new Response("Unauthorized",{status:401});try{let r=await e.json(),f=Array.isArray(r.ips)?r.ips.map(x=>String(x).trim()).filter(x=>x&&!Lt(x)):[],y=(await kt(t)).filter(x=>!f.includes(x));for(let x of y)await Ut(t,x);return await dt(t,f),w({success:!0,count:f.length})}catch{return w({error:"Invalid JSON payload"},400)}}if(n.pathname==="/api/whitelist-ips"&&e.method==="POST"){if(!k)return new Response("Unauthorized",{status:401});try{let r=await e.json(),f=Array.isArray(r.ips)?r.ips.map(l=>String(l).trim()).filter(Boolean):[];return await be(t,f),w({success:!0,count:f.length})}catch{return w({error:"Invalid JSON payload"},400)}}if(n.pathname==="/api/logs/batch-delete"&&e.method==="POST"){if(!k)return new Response("Unauthorized",{status:401});try{let r=await e.json(),f=(Array.isArray(r.indices)?r.indices:[]).map(Number),y=(await zt(t)).filter((x,T)=>x&&!f.includes(T));return await ye(t,y),w({success:!0,count:f.length})}catch{return w({error:"Invalid JSON payload"},400)}}if(n.pathname==="/api/clear-logs"&&e.method==="POST")return k?(await xe(t),w({success:!0})):new Response("Unauthorized",{status:401});if(n.pathname==="/api/captcha"){let{svgDataUri:r,captchaToken:f}=await Y();return new Response(JSON.stringify({svg:r,token:f}),{headers:{"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store"}})}if(n.pathname==="/login"&&e.method==="POST"){if(!i||!c)return new Response(_t({hasKV:i,hasAdmin:c,hasKvId:d,isPages:u}),{status:200,headers:{"Content-Type":"text/html; charset=utf-8"}});try{let r=await Dt(t,p);if(!W&&!_&&r.count>=3&&r.lockSeconds>0){let{svgDataUri:rt,captchaToken:Bt}=await Y();return new Response(Rt("\u64CD\u4F5C\u8FC7\u4E8E\u9891\u7E41\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5\u3002",rt,Bt,r.lockSeconds),{status:429,headers:{"Content-Type":"text/html; charset=utf-8"}})}let f=await e.formData(),l=f.get("password")||"",y=f.get("captcha")||"",x=f.get("captcha_token")||"",B=n.protocol==="https:"?"; Secure":"",$=await ut(y,x);if($&&(a&&l===a)){await Ut(t,p);let rt=await G();return new Response(null,{status:302,headers:{Location:"/","Set-Cookie":`auth_session=${rt}; Path=/; HttpOnly${B}; SameSite=Lax; Max-Age=600`}})}let z=await we(t,p),A=z.count,I=z.lockSeconds,U=Math.ceil(I/60),ot="",L="";if($?(ot="\u7BA1\u7406\u5458\u5BC6\u7801\u9519\u8BEF",L="\u26A0\uFE0F \u7BA1\u7406\u5458\u5BC6\u7801\u9519\u8BEF"):(ot="\u9A8C\u8BC1\u7801\u9519\u8BEF\u6216\u5DF2\u5931\u6548",L="\u26A0\uFE0F \u9A8C\u8BC1\u7801\u9519\u8BEF"),A>=3&&!_&&!W){let rt=await kt(t);rt.includes(p)||(rt.push(p),await dt(t,rt));let Bt=H(t,{time:g,ip:p,location:m,status:403,path:"/login",type:`\u{1F6AB} \u8FDE\u7EED\u767B\u5F55\u5931\u8D25\u8FBE3\u6B21 (${ot})\uFF0CIP \u5DF2\u88AB\u6C38\u4E45\u5C01\u7981`,ua:b});return o&&o.waitUntil?o.waitUntil(Bt):await Bt,new Response("403 Forbidden",{status:403,headers:{"Content-Type":"text/plain; charset=utf-8"}})}let Ge=Math.max(0,3-A),Yt=H(t,{time:g,ip:p,location:m,status:401,path:"/login",type:`${L} (\u7B2C ${A} \u6B21\u5931\u8D25\uFF0C\u51B7\u5374\u9501\u5B9A ${U} \u5206\u949F${_?"\uFF0C\u767D\u540D\u5355\u8C41\u514D\u5C01\u7981":`\uFF0C\u5269\u4F59 ${Ge} \u6B21\u5C06\u88AB\u6C38\u4E45\u5C01\u7981`})`,ua:b});o&&o.waitUntil?o.waitUntil(Yt):await Yt;let{svgDataUri:Je,captchaToken:Ke}=await Y(),qe="\u9A8C\u8BC1\u7801\u6216\u5BC6\u7801\u9519\u8BEF\uFF0C\u8BF7\u91CD\u8BD5\u3002";return new Response(Rt(qe,Je,Ke,_?0:I),{status:401,headers:{"Content-Type":"text/html; charset=utf-8"}})}catch{return new Response("Bad Request",{status:400})}}if(n.pathname==="/logout"){let f=n.protocol==="https:"?"; Secure":"";return new Response(null,{status:302,headers:{Location:"/login","Set-Cookie":`auth_session=; Path=/; HttpOnly${f}; SameSite=Lax; Max-Age=0`}})}if(n.pathname==="/login"){if(!i||!c)return new Response(_t({hasKV:i,hasAdmin:c,hasKvId:d,isPages:u}),{status:200,headers:{"Content-Type":"text/html; charset=utf-8"}});if(k)return new Response(null,{status:302,headers:{Location:"/"}});let{svgDataUri:r,captchaToken:f}=await Y(),l=await Dt(t,p),y=_?0:l.lockSeconds,x=y>0?`\u26A0\uFE0F \u5F53\u524D IP \u5904\u4E8E\u51B7\u5374\u9501\u5B9A\u72B6\u6001\uFF08\u5269\u4F59 ${y} \u79D2\uFF09\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5\u3002`:"";return new Response(Rt(x,r,f,y),{status:200,headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store, no-cache, must-revalidate, max-age=0",Pragma:"no-cache"}})}if(n.pathname==="/"){if(!i||!c)return new Response(_t({hasKV:i,hasAdmin:c,hasKvId:d,isPages:u}),{status:200,headers:{"Content-Type":"text/html; charset=utf-8"}});if(!k)return new Response(null,{status:302,headers:{Location:"/login"}});let r=await zt(t),f=je(n.origin,it,J,O,K,r,R,X,ft,bt,Q);return q(new Response(f,{status:200,headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store, no-cache, must-revalidate, max-age=0",Pragma:"no-cache"}}))}if(!_){let r=await kt(t),f=!1;!r.includes(p)&&!W&&(r.push(p),await dt(t,r),f=!0);let l=H(t,{time:g,ip:p,location:m,status:403,path:n.pathname,type:`\u{1F6AB} \u6076\u610F\u63A2\u6D4B\u4E0D\u5B58\u5728\u8DEF\u5F84 [${n.pathname}]${f?"\uFF0CIP \u5DF2\u88AB\u81EA\u52A8\u5C01\u7981":"\uFF0C\u672C\u5730\u56DE\u73AF\u5730\u5740\u5DF2\u8C41\u514D\u5C01\u7981"}`,ua:b});return o&&o.waitUntil?o.waitUntil(l):await l,new Response("403 Forbidden",{status:403,headers:{"Content-Type":"text/plain; charset=utf-8"}})}let Zt=H(t,{time:g,ip:p,location:m,status:404,path:n.pathname,type:`\u26A0\uFE0F \u8BBF\u95EE\u4E0D\u5B58\u5728\u9875\u9762 [${n.pathname}] (\u767D\u540D\u5355\u8C41\u514D)`,ua:b});return o&&o.waitUntil?o.waitUntil(Zt):await Zt,new Response("404 Not Found",{status:404})}catch(n){return console.error("Unhandled Worker Exception:",n),new Response(`500 Internal Server Error: ${n.message||String(n)}`,{status:500,headers:{"Content-Type":"text/plain; charset=utf-8"}})}}};export{en as default};
