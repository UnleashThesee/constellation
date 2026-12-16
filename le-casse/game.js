(()=>{var hn=[{id:1,nom:"Le mont-de-pi\xE9t\xE9",lieu:"Rue des Lombards",deco:{sol:"bois",mur:"creme",zones:[["1,1,3,3","dalle"],["5,1,7,3","tapisR"],["9,2,13,2","dalle"]]},butin:{main:"bague",bonus:"bourse"},map:["###############","#...#...#######","#$..+.*.+l$./2#","#...#...###.###","#+####+####.###","#...1..l......#","#.............#","###S###########"],lamps:{"9,2":{r2:1}},guards:{1:{d:"E",route:"9,5 9,6 4,6 4,5"},2:{d:"W",route:"13,2 fW"}}},{id:2,nom:"Le manoir Vaubert",lieu:"Colline Sainte-Anne",deco:{sol:"parquet",mur:"boiserie",zones:[["1,1,7,2","tapisB"],["9,1,14,3","tapisR"],["1,5,14,6","bois"]]},butin:{main:"coffret",bonus:"bourse"},map:["################","#$......#.*....#","#.!...../...$2!#","##.###+##......#","##.###.###+###+#","#..1...........#","#..............#","##########S#####"],lamps:{"14,2":{r2:20}},guards:{1:{d:"E",route:"5,5 5,6 1,6 1,5"},2:{d:"W",route:"13,2 fW w5 fS w3"}}},{id:3,nom:"La biblioth\xE8que des Archives",lieu:"Quai aux Encres",deco:{sol:"dalle",mur:"brique",zones:[["1,1,5,3","tapisV"],["7,1,13,3","bois"]]},butin:{main:"grimoire",bonus:"parchemin"},map:["#######t#######","#.....#......1#","#..M..+..B$B.$#","#.....#..B.B..#","###/####.######","#..2.........!#","#.#####.#####.#","#.o...........#","######S########"],guards:{1:{d:"W",route:"7,1 13,1"},2:{d:"E",route:"3,5 fE"}}},{id:4,nom:"La galerie Montclar",lieu:"Place du Palais",deco:{sol:"marbre",mur:"pierre",zones:[["6,4,10,4","tapisR"]],murs:["tab1","tab2","tab3","tab4","tab1","tab2"]},butin:{main:"statuette",bonus:"tableau"},map:["#################","########*t#######","#.....p.....1...#","#.######+######.#","t.####..3..$###.#","#.######/######.#","#...2o.........$#","########S########"],lamps:{"0,4":{r2:2}},guards:{1:{d:"E",route:"15,2 15,6 1,6 1,2"},2:{d:"W",route:"1,6 1,2 15,2 15,6"},3:{d:"S",route:"8,4 fS"}}},{id:5,nom:"Le comptoir des changeurs",lieu:"Port franc",deco:{sol:"bois",mur:"pierre",zones:[["5,1,9,3","marbre"],["1,1,3,3","tapisB"],["11,1,15,3","parquet"],["1,8,3,9","dalle"],["13,8,15,9","dalle"]],murs:["ban2","tab3"]},butin:{main:"lingots",bonus:"bourse"},map:["#################","#...#.....#.....#","#.$.L..*..+...3!#","#...#.....#.....#","#######L###.###.#","#......l1.......#","#...............#","#+######S######+#","#..!#       #p.o#","#k.2#       #...#","#####       #####"],lamps:{"7,5":{r2:2},"15,2":{r2:17}},guards:{1:{d:"E",route:"14,5 2,5",key:!0},2:{d:"W",route:"3,9 fW w4 fN w3"},3:{d:"W",route:"14,2 fW"}}},{id:6,nom:"Le donjon",lieu:"Citadelle de Hautecombe",deco:{sol:"brique",mur:"pierre",zones:[["7,1,11,2","tapisR"],["1,1,5,2","bois"],["13,1,17,2","bois"]],murs:["ban1","ban2"]},butin:{main:"orbe",bonus:"tresor"},map:["###################","#1.k..#..M..#.$...#","#.....L.....#.....#","##+######+#####L###","#...C....l.......3#","#.###.###t#######.#","#...............o.#","#p......o......2..#","####S##############"],lamps:{"9,4":{r2:10}},guards:{1:{d:"E",route:"5,1 5,2 1,2 1,1"},2:{d:"W",route:"1,7 1,6 17,6 17,7",key:!0},3:{d:"W",route:"17,4 fW"}}}];var vn=[0,1,0,-1],yn=[-1,0,1,0],Ro="NESW",gr=4,_s=5,Li=9;var _c="NESW.nesw^>v<",_r=0,gs=1,xr=2,vr=3,rn=4,st=0,an=1,xt=2,Pi=3,pr=4,Zn=5,_i=6,rt=7,Jn={STONE_R:6,THUD_R:3,CRATE_R:3,THROW_RANGE:5,LOOK:2,LAMP_R2:5},Kn=32767;function Xu(i,e){let t=[];for(let n of String(e||"").trim().split(/\s+/))if(n)if(n[0]==="w")t.push({t:"wait",n:parseInt(n.slice(1),10)});else if(n[0]==="f")t.push({t:"face",d:Ro.indexOf(n[1])});else{let[s,r]=n.split(",").map(Number);t.push({t:"go",i:r*i.w+s})}return t}function xc(i){let e=i.map,t=e.length,n=Math.max(...e.map(l=>l.length)),s=n*t,r={def:i,id:i.id,w:n,h:t,n:s,X:new Int16Array(s),Y:new Int16Array(s),ch:new Array(s).fill(" "),inside:new Uint8Array(s),opaque:new Uint8Array(s),solid:new Uint8Array(s),doors:[],doorAt:new Int16Array(s).fill(-1),lamps:[],lampObjAt:new Int16Array(s).fill(-1),loot:[],lootAt:new Int16Array(s).fill(-1),items:[],itemAt:new Int16Array(s).fill(-1),crates:[],guards:[],exits:[],isExit:new Uint8Array(s),start:-1,losCache:new Map,dfCache:new Map,sndCache:new Map,nb:new Int16Array(s*4).fill(-1)},a=[],o=[];for(let l=0;l<t;l++)for(let c=0;c<n;c++){let h=l*n+c;r.X[h]=c,r.Y[h]=l;for(let u=0;u<4;u++){let f=c+vn[u],m=l+yn[u];f>=0&&m>=0&&f<n&&m<t&&(r.nb[h*4+u]=m*n+f)}let d=e[l][c]||" ";switch(r.ch[h]=d,d){case" ":case"#":r.opaque[h]=r.solid[h]=1;break;case"B":r.opaque[h]=r.solid[h]=1,r.inside[h]=1;break;case"T":case"=":r.solid[h]=1,r.inside[h]=1;break;case".":r.inside[h]=1;break;case"+":case"/":case"L":r.inside[h]=1,r.doorAt[h]=r.doors.length,r.doors.push({i:h,init:d==="+"?0:d==="/"?1:2});break;case"S":r.inside[h]=1,r.start=h,r.isExit[h]=1,r.exits.push(h);break;case"X":r.inside[h]=1,r.isExit[h]=1,r.exits.push(h);break;case"*":case"$":case"M":case"%":{r.inside[h]=1;let u=d==="M"||d==="%";u&&(r.solid[h]=1),r.lootAt[h]=r.loot.length,r.loot.push({i:h,main:d==="*"||d==="M",solid:u});break}case"o":case"k":case"p":r.inside[h]=1,r.itemAt[h]=r.items.length,r.items.push({i:h,kind:d==="o"?"stone":d==="k"?"key":"potion"});break;case"l":r.inside[h]=1,r.lamps.push({at:h,src:h,wall:!1,fixed:!0,dir:-1,init:1,r2:Jn.LAMP_R2});break;case"C":r.inside[h]=1,r.crates.push(h);break;case"!":case"i":r.inside[h]=1,r.solid[h]=1,r.lampObjAt[h]=r.lamps.length,r.lamps.push({at:h,src:h,wall:!1,dir:-1,init:d==="!"?1:0,r2:Jn.LAMP_R2});break;case"t":case"u":r.opaque[h]=r.solid[h]=1,a.push(h);break;default:if(d>="1"&&d<="9")r.inside[h]=1,o.push([d,h]);else throw new Error(`Caract\xE8re inconnu \xAB ${d} \xBB en ${c},${l}`)}}for(let l of a){let c=`${r.X[l]},${r.Y[l]}`,h=-1,d=i.torch&&i.torch[c];if(d)h=Ro.indexOf(d);else for(let u of[2,1,3,0]){let f=r.nb[l*4+u];if(f>=0&&!r.opaque[f]){h=u;break}}if(h<0)throw new Error(`Torche sans sol voisin en ${c}`);r.lampObjAt[l]=r.lamps.length,r.lamps.push({at:l,src:r.nb[l*4+h],wall:!0,dir:h,init:r.ch[l]==="t"?1:0,r2:Jn.LAMP_R2})}for(let l of r.lamps){let c=i.lamps&&i.lamps[`${r.X[l.at]},${r.Y[l.at]}`];c&&c.r2&&(l.r2=c.r2)}r.lamps.sort((l,c)=>l.at-c.at),r.lamps.forEach((l,c)=>{l.fixed||(r.lampObjAt[l.at]=c)}),o.sort((l,c)=>l[0]<c[0]?-1:1);for(let[l,c]of o){let h=i.guards&&i.guards[l]||{},d=Xu(r,h.route),u=d.map((f,m)=>{for(let _=0;_<d.length;_++){let p=(m-_+d.length)%d.length;if(d[p].t==="go")return p}return m});r.guards.push({p:c,d:Ro.indexOf(h.d||"S"),route:d,back:u,key:!!h.key,name:l})}if(r.start<0)throw new Error("Niveau sans d\xE9part (S)");return r.mainMask=0,r.allMask=0,r.loot.forEach((l,c)=>{r.allMask|=1<<c,l.main&&(r.mainMask|=1<<c)}),r.hasCrates=r.crates.length>0,r}function yr(i){let e=[];for(let n of i.guards)e.push(n.p,n.d,_r,0,0,0,0);let t=0;return i.lamps.forEach((n,s)=>{n.init&&(t|=1<<s)}),{t:0,p:i.start,st:i.def.stones||0,k:i.def.keys||0,ko:i.def.potions||0,loot:0,items:0,gk:0,doors:i.doors.map(n=>n.init),lamps:t,cr:i.crates.slice(),g:e,status:0,by:-1}}function qu(i){return{t:i.t,p:i.p,st:i.st,k:i.k,ko:i.ko,loot:i.loot,items:i.items,gk:i.gk,doors:i.doors.slice(),lamps:i.lamps,cr:i.cr.slice(),g:i.g.slice(),status:i.status,by:i.by}}function Ii(i,e){let t=i.cr;for(let n=0;n<t.length;n++)if(t[n]===e)return n;return-1}function Ao(i,e,t){let n=i.doorAt[t];return n>=0&&e.doors[n]!==1?!0:e.cr.length>0&&Ii(e,t)>=0}function $u(i,e,t){let n=i.X[e],s=i.Y[e],r=i.X[t],a=i.Y[t],o=r-n,l=a-s,c=Math.sign(o),h=Math.sign(l),d=Math.abs(o),u=Math.abs(l),f=n,m=s,_=0,p=0,g=[],S=[],E=b=>i.doorAt[b]>=0||i.hasCrates;for(;f!==r||m!==a;){let b;if(d===0?b=1:u===0?b=-1:b=(2*_+1)*u-(2*p+1)*d,b<0)f+=c,_++;else if(b>0)m+=h,p++;else{let C=m*i.w+(f+c),w=(m+h)*i.w+f,x=i.opaque[C],U=i.opaque[w];if(x&&U)return null;x?E(w)&&g.push(w):U?E(C)&&g.push(C):E(C)&&E(w)&&S.push(C,w),f+=c,m+=h,_++,p++}if(f!==r||m!==a){let C=m*i.w+f;if(i.opaque[C])return null;E(C)&&g.push(C)}}return{s:g,p:S}}function Co(i,e,t,n){if(t===n)return!0;let s=t*i.n+n,r=i.losCache.get(s);if(r===void 0&&(r=$u(i,t,n),i.losCache.set(s,r)),r===null)return!1;let a=r.s,o=r.p;for(let l=0;l<a.length;l++)if(Ao(i,e,a[l]))return!1;for(let l=0;l<o.length;l+=2)if(Ao(i,e,o[l])&&Ao(i,e,o[l+1]))return!1;return!0}function Io(i,e,t){let n=i.X[t],s=i.Y[t];for(let a=0;a<i.lamps.length;a++){if(!(e.lamps>>a&1))continue;let o=i.lamps[a],l=i.X[o.src]-n,c=i.Y[o.src]-s;if(l*l+c*c<=o.r2&&Co(i,e,o.src,t))return!0}let r=e.g;for(let a=0;a<r.length;a+=rt){if(r[a+xt]===rn)continue;let o=r[a+st],l=i.X[o]-n,c=i.Y[o]-s;if(l>=-1&&l<=1&&c>=-1&&c<=1&&Co(i,e,o,t))return!0}return!1}function Yu(i,e,t,n){let s=i.X[n]-i.X[e],r=i.Y[n]-i.Y[e],a=s*vn[t]+r*yn[t];return a<1?!1:Math.abs(s*yn[t]-r*vn[t])<=a}function Po(i,e,t,n){let s=e.g[t+st];return Yu(i,s,e.g[t+an],n)&&Co(i,e,s,n)}function dc(i,e){let t=e.g,n=-1;for(let s=0,r=0;s<t.length;s+=rt,r++)if(t[s+xt]!==rn&&(t[s+st]===e.p||Po(i,e,s,e.p)&&(n<0&&(n=Io(i,e,e.p)?1:0),n)))return r;return-1}function vc(i,e){let t=new Uint8Array(i.n);for(let n=0;n<i.n;n++)i.inside[n]&&Io(i,e,n)&&(t[n]=1);return t}function Ju(i,e){let t="";for(let n=0;n<e.doors.length;n++)e.doors[n]===2&&(t+="L"+n);return e.cr.length&&(t+="C"+e.cr.slice().sort((n,s)=>n-s).join(",")),t}function yc(i,e,t){if(i.solid[t])return!1;let n=i.doorAt[t];return n>=0&&e.doors[n]===2?!1:!(e.cr.length>0&&Ii(e,t)>=0)}function Di(i,e,t,n,s){let r=i.dfCache.get(t);r||(r=new Map,i.dfCache.set(t,r));let a=r.get(n);if(a)return a;a=new Int16Array(i.n).fill(Kn);let o=[];for(let l of s)a[l]===Kn&&(a[l]=0,o.push(l));for(let l=0;l<o.length;l++){let c=o[l];for(let h=0;h<4;h++){let d=i.nb[c*4+h];d<0||a[d]!==Kn||!yc(i,e,d)||(a[d]=a[c]+1,o.push(d))}}return r.set(n,a),a}function Zu(i,e,t,n){let s="";for(let l=0;l<e.doors.length;l++)s+=e.doors[l]===1?"1":"0";let r=t+":"+n+":"+s,a=i.sndCache.get(r);if(a)return a;a=new Int16Array(i.n).fill(Kn);let o=[t];a[t]=0;for(let l=0;l<o.length;l++){let c=o[l];if(!(a[c]>=n))for(let h=0;h<4;h++){let d=i.nb[c*4+h];if(d<0||a[d]!==Kn||i.opaque[d])continue;let u=i.doorAt[d];u>=0&&e.doors[u]!==1||(a[d]=a[c]+1,o.push(d))}}return i.sndCache.set(r,a),a}function Mc(i,e){if(e.wall)return[e.src];let t=[];for(let n=0;n<4;n++){let s=i.nb[e.at*4+n];s>=0&&!i.solid[s]&&t.push(s)}return t}function Sc(i,e){let t=[];for(let n=0;n<4;n++){let s=i.nb[e*4+n];s>=0&&!i.solid[s]&&t.push(s)}return t}function fc(i,e,t){for(let n=0;n<4;n++)if(i.nb[e*4+n]===t)return n;return-1}function Ku(i,e){let t=i.g;for(let n=0,s=0;n<t.length;n+=rt,s++)if(t[n+xt]!==rn&&t[n+st]===e)return s;return-1}function pc(i,e){let t=i.g;for(let n=0;n<t.length;n+=rt)if(t[n+st]===e)return!0;return!1}function mc(i,e,t){if(i.solid[t])return!1;let n=i.doorAt[t];return n>=0&&e.doors[n]!==1?!1:Ii(e,t)<0}function Yn(i,e,t){let n=t*rt;e.g[n+xt]=_r,e.g[n+_i]=0,e.g[n+Zn]=0,e.g[n+pr]=0;let s=i.guards[t];s.route.length&&(e.g[n+Pi]=s.back[e.g[n+Pi]])}function bc(i,e,t,n,s){if(e.status!==0)return null;let r=qu(e),a=-1,o=0;if(t<4){let f=i.nb[r.p*4+t];if(f<0)return null;let m=Ku(r,f),_=i.doorAt[f],p=i.lampObjAt[f],g=r.cr.length?Ii(r,f):-1,S=i.lootAt[f];if(m>=0){if(r.ko<=0)return s&&s.push({type:"nope",why:"guard",at:f,dir:t}),null;r.ko--;let E=m*rt;r.g[E+xt]=rn,r.g[E+_i]=0,r.g[E+Zn]=0;let b=!1;i.guards[m].key&&!(r.gk>>m&1)&&(r.gk|=1<<m,r.k++,b=!0),a=f,o=Jn.THUD_R,s&&s.push({type:"ko",gi:m,at:f,dir:t,key:b})}else if(_>=0&&r.doors[_]!==1){if(r.doors[_]===2){if(r.k<=0)return s&&s.push({type:"nope",why:"locked",at:f,dir:t}),null;r.k--,s&&s.push({type:"unlock",di:_,at:f,dir:t})}r.doors[_]=1,s&&s.push({type:"door",di:_,open:!0,by:"p",dir:t})}else if(p>=0&&(!i.lamps[p].wall||i.lamps[p].src===r.p))r.lamps^=1<<p,s&&s.push({type:"lamp",li:p,on:!!(r.lamps>>p&1),by:"p",dir:t});else if(g>=0){let E=i.nb[f*4+t];if(E<0||i.solid[E]||Ii(r,E)>=0||pc(r,E))return s&&s.push({type:"nope",why:"stuck",at:f,dir:t}),null;let b=i.doorAt[E];if(b>=0&&r.doors[b]!==1)return s&&s.push({type:"nope",why:"stuck",at:f,dir:t}),null;r.cr[g]=E;let C=r.p;r.p=f,a=E,o=Jn.CRATE_R,s&&s.push({type:"push",ci:g,from:f,to:E,dir:t},{type:"move",from:C,to:f,dir:t}),gc(i,r,s)}else if(S>=0&&i.loot[S].solid){if(r.loot>>S&1)return null;r.loot|=1<<S,s&&s.push({type:"loot",lo:S,main:i.loot[S].main,at:f,dir:t})}else if(mc(i,r,f)){let E=r.p;r.p=f,s&&s.push({type:"move",from:E,to:f,dir:t}),gc(i,r,s)}else return null}else if(t===gr)s&&s.push({type:"wait"});else if(t<Li){let f=t-_s,m=i.nb[r.p*4+f];if(m<0)return null;let _=i.doorAt[m];if(_<0||r.doors[_]!==1||pc(r,m)||Ii(r,m)>=0)return null;r.doors[_]=0,s&&s.push({type:"door",di:_,open:!1,by:"p",dir:f})}else{let f=t-Li;if(r.st<=0)return null;let m=r.p;for(let _=0;_<Jn.THROW_RANGE;_++){let p=i.nb[m*4+f];if(p<0||!mc(i,r,p))break;m=p}r.st--,a=m,o=Jn.STONE_R,s&&s.push({type:"throw",from:r.p,to:m,dir:f})}if(r.t++,i.isExit[r.p]&&(r.loot&i.mainMask)===i.mainMask&&i.mainMask&&(!n||r.loot===i.allMask))return r.status=2,s&&s.push({type:"win"}),r;let l=dc(i,r);if(l>=0)return r.status=1,r.by=l,s&&s.push({type:"caught",gi:l}),r;let c=r.g,h=c.length/rt;if(a>=0){let f=Zu(i,r,a,o),m=[];for(let _=0;_<h;_++){let p=_*rt;c[p+xt]!==rn&&f[c[p+st]]<=o&&(c[p+xt]=gs,c[p+Zn]=a,c[p+_i]=0,m.push(_))}s&&s.push({type:"noise",at:a,r:o,heard:m})}let d=Ju(i,r),u=0;for(let f=0;f<h;f++){let m=f*rt;if(c[m+xt]===rn||u>>f&1)continue;let _=c[m+st],p=c[m+an];(c[m+xt]===_r||c[m+xt]===gs)&&ju(i,r,d,f,s),u|=Qu(i,r,d,f,s),s&&(c[m+st]!==_||c[m+an]!==p)&&s.push({type:"gmove",gi:f,from:_,to:c[m+st],d:c[m+an]})}return l=dc(i,r),l>=0&&(r.status=1,r.by=l,s&&s.push({type:"caught",gi:l})),r}function gc(i,e,t){let n=i.lootAt[e.p];n>=0&&!i.loot[n].solid&&!(e.loot>>n&1)&&(e.loot|=1<<n,t&&t.push({type:"loot",lo:n,main:i.loot[n].main,at:e.p}));let s=i.itemAt[e.p];if(s>=0&&!(e.items>>s&1)){e.items|=1<<s;let r=i.items[s].kind;r==="stone"?e.st++:r==="key"?e.k++:e.ko++,t&&t.push({type:"item",it:s,kind:i.items[s].kind,at:e.p})}}function ju(i,e,t,n,s){let r=e.g,a=n*rt,o=r[a+st],l=r.length/rt;for(let c=0;c<l;c++){let h=c*rt;if(c===n||r[h+xt]!==rn)continue;let d=r[h+st];if(!(!Po(i,e,a,d)||!Io(i,e,d)||Di(i,e,t,2e3+d,Sc(i,d))[o]===Kn)){r[a+xt]=vr,r[a+Zn]=c,r[a+_i]=0,s&&s.push({type:"notice",gi:n,what:"body",at:d});return}}for(let c=0;c<i.lamps.length;c++){let h=i.lamps[c];if(!((e.lamps>>c&1)===h.init||!Po(i,e,a,h.src)||Di(i,e,t,1e3+c,Mc(i,h))[o]===Kn)){r[a+xt]=xr,r[a+Zn]=c,r[a+_i]=0,s&&s.push({type:"notice",gi:n,what:"lamp",at:h.at});return}}}function mr(i,e,t,n,s){let r=e.g,a=t*rt,o=r[a+st],l=n[o];if(l===Kn||l===0)return!1;let c=r[a+an],h=-1,d=i.nb[o*4+c];if(d>=0&&n[d]===l-1)h=c;else for(let m=0;m<4;m++){let _=i.nb[o*4+m];if(_>=0&&n[_]===l-1){h=m;break}}if(h<0)return!1;let u=i.nb[o*4+h];if(r[a+an]=h,!yc(i,e,u))return!1;let f=i.doorAt[u];return f>=0&&e.doors[f]===0?(e.doors[f]=1,s&&s.push({type:"door",di:f,open:!0,by:t,dir:h}),!0):(u===e.p||(r[a+st]=u),!0)}function wo(i,e,t,n,s){let r=e.g,a=n*rt,o=i.guards[n].route,l=o.length;for(let c=0;c<=l;c++){if(!l)return;let h=r[a+Pi],d=o[h];if(d.t==="go"){if(r[a+st]===d.i){r[a+Pi]=(h+1)%l;continue}mr(i,e,n,Di(i,e,t,d.i,[d.i]),s);return}if(d.t==="face"){if(r[a+Pi]=(h+1)%l,r[a+an]===d.d)continue;r[a+an]=d.d;return}r[a+pr]++,r[a+pr]>=d.n&&(r[a+pr]=0,r[a+Pi]=(h+1)%l);return}}function Qu(i,e,t,n,s){let r=e.g,a=n*rt,o=r[a+xt];if(o===_r)return wo(i,e,t,n,s),0;if(o===gs){let l=r[a+Zn];return r[a+st]!==l&&mr(i,e,n,Di(i,e,t,l,[l]),s)||(r[a+_i]++,r[a+_i]>=Jn.LOOK&&Yn(i,e,n)),0}if(o===xr){let l=r[a+Zn],c=i.lamps[l];if((e.lamps>>l&1)===c.init)return Yn(i,e,n),wo(i,e,t,n,s),0;let h=Di(i,e,t,1e3+l,Mc(i,c));if(h[r[a+st]]===0){let d=fc(i,r[a+st],c.at);return d>=0&&(r[a+an]=d),e.lamps^=1<<l,s&&s.push({type:"lamp",li:l,on:!!(e.lamps>>l&1),by:n}),Yn(i,e,n),0}return mr(i,e,n,h,s)||Yn(i,e,n),0}if(o===vr){let l=r[a+Zn],c=l*rt;if(r[c+xt]!==rn)return Yn(i,e,n),wo(i,e,t,n,s),0;let h=r[c+st],d=Di(i,e,t,2e3+h,Sc(i,h));if(d[r[a+st]]===0){let u=fc(i,r[a+st],h);return u>=0&&(r[a+an]=u),Yn(i,e,l),s&&s.push({type:"wake",gi:l,by:n}),Yn(i,e,n),1<<l}return mr(i,e,n,d,s)||Yn(i,e,n),0}return 0}var Jc=0,hl=1,Zc=2;var Ti=1,Kc=2,as=3,hi=0,Gt=1,Vt=2,Hn=0,os=1,En=2,ul=3,dl=4,jc=5;var Ei=100,Qc=101,eh=102,th=103,nh=104,ih=200,sh=201,rh=202,ah=203,fl=204,pl=205,oh=206,lh=207,ch=208,hh=209,uh=210,dh=211,fh=212,ph=213,mh=214,Xr=0,qr=1,$r=2,Ji=3,Yr=4,Jr=5,Zr=6,Kr=7,ml=0,gh=1,_h=2,An=0,Xs=1,qs=2,$s=3,Ai=4,Ys=5,Js=6,Zs=7;var gl=300,wi=301,ls=302,ya=303,Ma=304,jr=1e3,Sn=1001,Qr=1002,ut=1003,xh=1004;var Ks=1005;var wt=1006,Sa=1007;var Gn=1008;var qt=1009,_l=1010,xl=1011,cs=1012,ba=1013,mn=1014,gn=1015,Pt=1016,Ua=1017,Ta=1018,Ri=1020,vl=35902,yl=35899,Ml=1021,Sl=1022,_n=1023,On=1026,Vn=1027,js=1028,Ea=1029,ui=1030,Aa=1031;var wa=1033,Qs=33776,er=33777,tr=33778,nr=33779,Ra=35840,Ca=35841,Pa=35842,Ia=35843,Da=36196,La=37492,Na=37496,Fa=37488,Oa=37489,ir=37490,Ba=37491,za=37808,ka=37809,Ha=37810,Ga=37811,Va=37812,Wa=37813,Xa=37814,qa=37815,$a=37816,Ya=37817,Ja=37818,Za=37819,Ka=37820,ja=37821,Qa=36492,eo=36494,to=36495,no=36283,io=36284,sr=36285,so=36286;var bs=2300,ea=2301,Vr=2302,tl=2303,nl=2400,il=2401,sl=2402;var vh=3200;var ro=0,yh=1,Wn="",Ft="srgb",Us="srgb-linear",Ts="linear",qe="srgb";var Wr=7680;var Mh=519,Sh=512,bh=513,Uh=514,bl=515,Th=516,Eh=517,Ul=518,Tl=519,Ah=35044;var El="300 es",ln=2e3,Zi=2001;function ed(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function td(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Es(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function wh(){let i=Es("canvas");return i.style.display="block",i}var Uc={},Ki=null;function Al(...i){let e="THREE."+i.shift();Ki?Ki("log",e,...i):console.log(e,...i)}function Rh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ce(...i){i=Rh(i);let e="THREE."+i.shift();if(Ki)Ki("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Pe(...i){i=Rh(i);let e="THREE."+i.shift();if(Ki)Ki("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ss(...i){let e=i.join(" ");e in Uc||(Uc[e]=!0,Ce(...i))}function Ch(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Ph={[Xr]:Xr,[$r]:Zr,[Yr]:Yr,[Ji]:Jr,[qr]:qr,[Zr]:$r,[Kr]:Kr,[Jr]:Ji},Un=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Lt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Do=Math.PI/180,ta=180/Math.PI;function rr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Lt[i&255]+Lt[i>>8&255]+Lt[i>>16&255]+Lt[i>>24&255]+"-"+Lt[e&255]+Lt[e>>8&255]+"-"+Lt[e>>16&15|64]+Lt[e>>24&255]+"-"+Lt[t&63|128]+Lt[t>>8&255]+"-"+Lt[t>>16&255]+Lt[t>>24&255]+Lt[n&255]+Lt[n>>8&255]+Lt[n>>16&255]+Lt[n>>24&255]).toLowerCase()}function We(i,e,t){return Math.max(e,Math.min(t,i))}function nd(i,e){return(i%e+e)%e}function Lo(i,e,t){return(1-t)*i+t*e}function Ih(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function wl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function id(i,e){if(e.constructor===Float32Array)return i;let t=wl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function sd(i,e){if(e.constructor===Float32Array)return i;let t=wl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Dl=class Dl{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(We(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Dl.prototype.isVector2=!0;var Ee=Dl,Tn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],m=r[a+2],_=r[a+3];if(d!==_||l!==u||c!==f||h!==m){let p=l*u+c*f+h*m+d*_;p<0&&(u=-u,f=-f,m=-m,_=-_,p=-p);let g=1-o;if(p<.9995){let S=Math.acos(p),E=Math.sin(S);g=Math.sin(g*S)/E,o=Math.sin(o*S)/E,l=l*g+u*o,c=c*g+f*o,h=h*g+m*o,d=d*g+_*o}else{l=l*g+u*o,c=c*g+f*o,h=h*g+m*o,d=d*g+_*o;let S=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=S,c*=S,h*=S,d*=S}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+h*d+l*f-c*u,e[t+1]=l*m+h*u+c*d-o*f,e[t+2]=c*m+h*f+o*u-l*d,e[t+3]=h*m-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:Ce("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(We(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ll=class Ll{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Tc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Tc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return No.copy(this).projectOnVector(e),this.sub(No)}reflect(e){return this.sub(No.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(We(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ll.prototype.isVector3=!0;var B=Ll,No=new B,Tc=new Tn,Nl=class Nl{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],m=n[8],_=s[0],p=s[3],g=s[6],S=s[1],E=s[4],b=s[7],C=s[2],w=s[5],x=s[8];return r[0]=a*_+o*S+l*C,r[3]=a*p+o*E+l*w,r[6]=a*g+o*b+l*x,r[1]=c*_+h*S+d*C,r[4]=c*p+h*E+d*w,r[7]=c*g+h*b+d*x,r[2]=u*_+f*S+m*C,r[5]=u*p+f*E+m*w,r[8]=u*g+f*b+m*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,m=t*d+n*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=d*_,e[1]=(s*c-h*n)*_,e[2]=(o*n-s*a)*_,e[3]=u*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Ss("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Fo.makeScale(e,t)),this}rotate(e){return Ss("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Fo.makeRotation(-e)),this}translate(e,t){return Ss("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Fo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Nl.prototype.isMatrix3=!0;var De=Nl,Fo=new De,Ec=new De().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ac=new De().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rd(){let i={enabled:!0,workingColorSpace:Us,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===qe&&(s.r=Fn(s.r),s.g=Fn(s.g),s.b=Fn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===qe&&(s.r=Yi(s.r),s.g=Yi(s.g),s.b=Yi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Wn?Ts:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Us]:{primaries:e,whitePoint:n,transfer:Ts,toXYZ:Ec,fromXYZ:Ac,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:e,whitePoint:n,transfer:qe,toXYZ:Ec,fromXYZ:Ac,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}}),i}var ke=rd();function Fn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Yi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ni,na=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ni===void 0&&(Ni=Es("canvas")),Ni.width=e.width,Ni.height=e.height;let s=Ni.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ni}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=Es("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Fn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Fn(t[n]/255)*255):t[n]=Fn(t[n]);return{data:t,width:e.width,height:e.height}}else return Ce("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ad=0,ji=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ad++}),this.uuid=rr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Oo(s[a].image)):r.push(Oo(s[a]))}else r=Oo(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Oo(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?na.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ce("Texture: Unable to serialize Texture."),{})}var od=0,Bo=new B,Rt=class i extends Un{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Sn,s=Sn,r=wt,a=Gn,o=_n,l=qt,c=i.DEFAULT_ANISOTROPY,h=Wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=rr(),this.name="",this.source=new ji(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new De,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Bo).x}get height(){return this.source.getSize(Bo).y}get depth(){return this.source.getSize(Bo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ce(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ce(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==gl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case jr:e.x=e.x-Math.floor(e.x);break;case Sn:e.x=e.x<0?0:1;break;case Qr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case jr:e.y=e.y-Math.floor(e.y);break;case Sn:e.y=e.y<0?0:1;break;case Qr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Rt.DEFAULT_IMAGE=null;Rt.DEFAULT_MAPPING=gl;Rt.DEFAULT_ANISOTROPY=1;var Fl=class Fl{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],m=l[9],_=l[2],p=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,b=(f+1)/2,C=(g+1)/2,w=(h+u)/4,x=(d+_)/4,U=(m+p)/4;return E>b&&E>C?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=w/n,r=x/n):b>C?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=w/s,r=U/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=x/r,s=U/r),this.set(n,s,r,t),this}let S=Math.sqrt((p-m)*(p-m)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(p-m)/S,this.y=(d-_)/S,this.z=(u-h)/S,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this.w=We(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this.w=We(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Fl.prototype.isVector4=!0;var at=Fl,ia=class extends Un{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Rt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:wt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ji(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},vt=class extends ia{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},As=class extends Rt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ut,this.minFilter=ut,this.wrapR=Sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var sa=class extends Rt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ut,this.minFilter=ut,this.wrapR=Sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var va=class va{constructor(e,t,n,s,r,a,o,l,c,h,d,u,f,m,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,d,u,f,m,_,p)}set(e,t,n,s,r,a,o,l,c,h,d,u,f,m,_,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=m,g[11]=_,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new va().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Fi.setFromMatrixColumn(e,0).length(),r=1/Fi.setFromMatrixColumn(e,1).length(),a=1/Fi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,f=a*d,m=o*h,_=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+m*c,t[5]=u-_*c,t[9]=-o*l,t[2]=_-u*c,t[6]=m+f*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,m=c*h,_=c*d;t[0]=u+_*o,t[4]=m*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-m,t[6]=_+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,m=c*h,_=c*d;t[0]=u-_*o,t[4]=-a*d,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*h,t[9]=_-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,f=a*d,m=o*h,_=o*d;t[0]=l*h,t[4]=m*c-f,t[8]=u*c+_,t[1]=l*d,t[5]=_*c+u,t[9]=f*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,f=a*c,m=o*l,_=o*c;t[0]=l*h,t[4]=_-u*d,t[8]=m*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+m,t[10]=u-_*d}else if(e.order==="XZY"){let u=a*l,f=a*c,m=o*l,_=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+_,t[5]=a*h,t[9]=f*d-m,t[2]=m*d-f,t[6]=o*h,t[10]=_*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ld,e,cd)}lookAt(e,t,n){let s=this.elements;return Yt.subVectors(e,t),Yt.lengthSq()===0&&(Yt.z=1),Yt.normalize(),jn.crossVectors(n,Yt),jn.lengthSq()===0&&(Math.abs(n.z)===1?Yt.x+=1e-4:Yt.z+=1e-4,Yt.normalize(),jn.crossVectors(n,Yt)),jn.normalize(),Mr.crossVectors(Yt,jn),s[0]=jn.x,s[4]=Mr.x,s[8]=Yt.x,s[1]=jn.y,s[5]=Mr.y,s[9]=Yt.y,s[2]=jn.z,s[6]=Mr.z,s[10]=Yt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],m=n[2],_=n[6],p=n[10],g=n[14],S=n[3],E=n[7],b=n[11],C=n[15],w=s[0],x=s[4],U=s[8],V=s[12],D=s[1],M=s[5],A=s[9],N=s[13],R=s[2],k=s[6],H=s[10],F=s[14],Q=s[3],W=s[7],K=s[11],ee=s[15];return r[0]=a*w+o*D+l*R+c*Q,r[4]=a*x+o*M+l*k+c*W,r[8]=a*U+o*A+l*H+c*K,r[12]=a*V+o*N+l*F+c*ee,r[1]=h*w+d*D+u*R+f*Q,r[5]=h*x+d*M+u*k+f*W,r[9]=h*U+d*A+u*H+f*K,r[13]=h*V+d*N+u*F+f*ee,r[2]=m*w+_*D+p*R+g*Q,r[6]=m*x+_*M+p*k+g*W,r[10]=m*U+_*A+p*H+g*K,r[14]=m*V+_*N+p*F+g*ee,r[3]=S*w+E*D+b*R+C*Q,r[7]=S*x+E*M+b*k+C*W,r[11]=S*U+E*A+b*H+C*K,r[15]=S*V+E*N+b*F+C*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],m=e[3],_=e[7],p=e[11],g=e[15],S=l*f-c*u,E=o*f-c*d,b=o*u-l*d,C=a*f-c*h,w=a*u-l*h,x=a*d-o*h;return t*(_*S-p*E+g*b)-n*(m*S-p*C+g*w)+s*(m*E-_*C+g*x)-r*(m*b-_*w+p*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],m=e[12],_=e[13],p=e[14],g=e[15],S=t*o-n*a,E=t*l-s*a,b=t*c-r*a,C=n*l-s*o,w=n*c-r*o,x=s*c-r*l,U=h*_-d*m,V=h*p-u*m,D=h*g-f*m,M=d*p-u*_,A=d*g-f*_,N=u*g-f*p,R=S*N-E*A+b*M+C*D-w*V+x*U;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/R;return e[0]=(o*N-l*A+c*M)*k,e[1]=(s*A-n*N-r*M)*k,e[2]=(_*x-p*w+g*C)*k,e[3]=(u*w-d*x-f*C)*k,e[4]=(l*D-a*N-c*V)*k,e[5]=(t*N-s*D+r*V)*k,e[6]=(p*b-m*x-g*E)*k,e[7]=(h*x-u*b+f*E)*k,e[8]=(a*A-o*D+c*U)*k,e[9]=(n*D-t*A-r*U)*k,e[10]=(m*w-_*b+g*S)*k,e[11]=(d*b-h*w-f*S)*k,e[12]=(o*V-a*M-l*U)*k,e[13]=(t*M-n*V+s*U)*k,e[14]=(_*E-m*C-p*S)*k,e[15]=(h*C-d*E+u*S)*k,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,m=r*d,_=a*h,p=a*d,g=o*d,S=l*c,E=l*h,b=l*d,C=n.x,w=n.y,x=n.z;return s[0]=(1-(_+g))*C,s[1]=(f+b)*C,s[2]=(m-E)*C,s[3]=0,s[4]=(f-b)*w,s[5]=(1-(u+g))*w,s[6]=(p+S)*w,s[7]=0,s[8]=(m+E)*x,s[9]=(p-S)*x,s[10]=(1-(u+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Fi.set(s[0],s[1],s[2]).length(),o=Fi.set(s[4],s[5],s[6]).length(),l=Fi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),un.copy(this);let c=1/a,h=1/o,d=1/l;return un.elements[0]*=c,un.elements[1]*=c,un.elements[2]*=c,un.elements[4]*=h,un.elements[5]*=h,un.elements[6]*=h,un.elements[8]*=d,un.elements[9]*=d,un.elements[10]*=d,t.setFromRotationMatrix(un),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=ln,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),m,_;if(l)m=r/(a-r),_=a*r/(a-r);else if(o===ln)m=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Zi)m=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=ln,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s),m,_;if(l)m=1/(a-r),_=a/(a-r);else if(o===ln)m=-2/(a-r),_=-(a+r)/(a-r);else if(o===Zi)m=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};va.prototype.isMatrix4=!0;var tt=va,Fi=new B,un=new tt,ld=new B(0,0,0),cd=new B(1,1,1),jn=new B,Mr=new B,Yt=new B,wc=new tt,Rc=new Tn,Bn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(We(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-We(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(We(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-We(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(We(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-We(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ce("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return wc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Rc.setFromEuler(this),this.setFromQuaternion(Rc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bn.DEFAULT_ORDER="XYZ";var ws=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},hd=0,Cc=new B,Oi=new Tn,Pn=new tt,Sr=new B,xs=new B,ud=new B,dd=new Tn,Pc=new B(1,0,0),Ic=new B(0,1,0),Dc=new B(0,0,1),Lc={type:"added"},fd={type:"removed"},Bi={type:"childadded",child:null},zo={type:"childremoved",child:null},Ct=class i extends Un{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=rr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new B,t=new Bn,n=new Tn,s=new B(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new tt},normalMatrix:{value:new De}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ws,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Oi.setFromAxisAngle(e,t),this.quaternion.multiply(Oi),this}rotateOnWorldAxis(e,t){return Oi.setFromAxisAngle(e,t),this.quaternion.premultiply(Oi),this}rotateX(e){return this.rotateOnAxis(Pc,e)}rotateY(e){return this.rotateOnAxis(Ic,e)}rotateZ(e){return this.rotateOnAxis(Dc,e)}translateOnAxis(e,t){return Cc.copy(e).applyQuaternion(this.quaternion),this.position.add(Cc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Pc,e)}translateY(e){return this.translateOnAxis(Ic,e)}translateZ(e){return this.translateOnAxis(Dc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Sr.copy(e):Sr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pn.lookAt(xs,Sr,this.up):Pn.lookAt(Sr,xs,this.up),this.quaternion.setFromRotationMatrix(Pn),s&&(Pn.extractRotation(s.matrixWorld),Oi.setFromRotationMatrix(Pn),this.quaternion.premultiply(Oi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Pe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Lc),Bi.child=e,this.dispatchEvent(Bi),Bi.child=null):Pe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fd),zo.child=e,this.dispatchEvent(zo),zo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Lc),Bi.child=e,this.dispatchEvent(Bi),Bi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xs,e,ud),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xs,dd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ct.DEFAULT_UP=new B(0,1,0);Ct.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var bn=class extends Ct{constructor(){super(),this.isGroup=!0,this.type="Group"}},pd={type:"move"},Qi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let p=t.getJointPose(_,n),g=this._getHandJoint(c,_);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(pd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new bn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Dh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},br={h:0,s:0,l:0};function ko(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Te=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ke.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,ke.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ke.workingColorSpace){if(e=nd(e,1),t=We(t,0,1),n=We(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ko(a,r,e+1/3),this.g=ko(a,r,e),this.b=ko(a,r,e-1/3)}return ke.colorSpaceToWorking(this,s),this}setStyle(e,t=Ft){function n(r){r!==void 0&&parseFloat(r)<1&&Ce("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ce("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ce("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){let n=Dh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ce("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fn(e.r),this.g=Fn(e.g),this.b=Fn(e.b),this}copyLinearToSRGB(e){return this.r=Yi(e.r),this.g=Yi(e.g),this.b=Yi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return ke.workingToColorSpace(Nt.copy(this),e),Math.round(We(Nt.r*255,0,255))*65536+Math.round(We(Nt.g*255,0,255))*256+Math.round(We(Nt.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ke.workingColorSpace){ke.workingToColorSpace(Nt.copy(this),t);let n=Nt.r,s=Nt.g,r=Nt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ke.workingColorSpace){return ke.workingToColorSpace(Nt.copy(this),t),e.r=Nt.r,e.g=Nt.g,e.b=Nt.b,e}getStyle(e=Ft){ke.workingToColorSpace(Nt.copy(this),e);let t=Nt.r,n=Nt.g,s=Nt.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Qn),this.setHSL(Qn.h+e,Qn.s+t,Qn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Qn),e.getHSL(br);let n=Lo(Qn.h,br.h,t),s=Lo(Qn.s,br.s,t),r=Lo(Qn.l,br.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nt=new Te;Te.NAMES=Dh;var Rs=class extends Ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bn,this.environmentIntensity=1,this.environmentRotation=new Bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},dn=new B,In=new B,Ho=new B,Dn=new B,zi=new B,ki=new B,Nc=new B,Go=new B,Vo=new B,Wo=new B,Xo=new at,qo=new at,$o=new at,ii=class i{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),dn.subVectors(e,t),s.cross(dn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){dn.subVectors(s,t),In.subVectors(n,t),Ho.subVectors(e,t);let a=dn.dot(dn),o=dn.dot(In),l=dn.dot(Ho),c=In.dot(In),h=In.dot(Ho),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,m=(a*h-o*l)*u;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Dn)===null?!1:Dn.x>=0&&Dn.y>=0&&Dn.x+Dn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Dn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Dn.x),l.addScaledVector(a,Dn.y),l.addScaledVector(o,Dn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Xo.setScalar(0),qo.setScalar(0),$o.setScalar(0),Xo.fromBufferAttribute(e,t),qo.fromBufferAttribute(e,n),$o.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Xo,r.x),a.addScaledVector(qo,r.y),a.addScaledVector($o,r.z),a}static isFrontFacing(e,t,n,s){return dn.subVectors(n,t),In.subVectors(e,t),dn.cross(In).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return dn.subVectors(this.c,this.b),In.subVectors(this.a,this.b),dn.cross(In).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;zi.subVectors(s,n),ki.subVectors(r,n),Go.subVectors(e,n);let l=zi.dot(Go),c=ki.dot(Go);if(l<=0&&c<=0)return t.copy(n);Vo.subVectors(e,s);let h=zi.dot(Vo),d=ki.dot(Vo);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(zi,a);Wo.subVectors(e,r);let f=zi.dot(Wo),m=ki.dot(Wo);if(m>=0&&f<=m)return t.copy(r);let _=f*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(ki,o);let p=h*m-f*d;if(p<=0&&d-h>=0&&f-m>=0)return Nc.subVectors(r,s),o=(d-h)/(d-h+(f-m)),t.copy(s).addScaledVector(Nc,o);let g=1/(p+_+u);return a=_*g,o=u*g,t.copy(n).addScaledVector(zi,a).addScaledVector(ki,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},si=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=fn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,fn):fn.fromBufferAttribute(r,a),fn.applyMatrix4(e.matrixWorld),this.expandByPoint(fn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ur.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ur.copy(n.boundingBox)),Ur.applyMatrix4(e.matrixWorld),this.union(Ur)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fn),fn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(vs),Tr.subVectors(this.max,vs),Hi.subVectors(e.a,vs),Gi.subVectors(e.b,vs),Vi.subVectors(e.c,vs),ei.subVectors(Gi,Hi),ti.subVectors(Vi,Gi),xi.subVectors(Hi,Vi);let t=[0,-ei.z,ei.y,0,-ti.z,ti.y,0,-xi.z,xi.y,ei.z,0,-ei.x,ti.z,0,-ti.x,xi.z,0,-xi.x,-ei.y,ei.x,0,-ti.y,ti.x,0,-xi.y,xi.x,0];return!Yo(t,Hi,Gi,Vi,Tr)||(t=[1,0,0,0,1,0,0,0,1],!Yo(t,Hi,Gi,Vi,Tr))?!1:(Er.crossVectors(ei,ti),t=[Er.x,Er.y,Er.z],Yo(t,Hi,Gi,Vi,Tr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ln),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ln=[new B,new B,new B,new B,new B,new B,new B,new B],fn=new B,Ur=new si,Hi=new B,Gi=new B,Vi=new B,ei=new B,ti=new B,xi=new B,vs=new B,Tr=new B,Er=new B,vi=new B;function Yo(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){vi.fromArray(i,r);let o=s.x*Math.abs(vi.x)+s.y*Math.abs(vi.y)+s.z*Math.abs(vi.z),l=e.dot(vi),c=t.dot(vi),h=n.dot(vi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var mt=new B,Ar=new Ee,md=0,Zt=class extends Un{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:md++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ah,this.updateRanges=[],this.gpuType=gn,this.version=0,this._normalizationScale=e!==void 0?wl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ar.fromBufferAttribute(this,t),Ar.applyMatrix3(e),this.setXY(t,Ar.x,Ar.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.applyMatrix3(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.applyMatrix4(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.applyNormalMatrix(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.transformDirection(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):id(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):sd(e,this.array)}};var Cs=class extends Zt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ps=class extends Zt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ct=class extends Zt{constructor(e,t,n){super(new Float32Array(e),t,n)}},gd=new si,ys=new B,Jo=new B,Si=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):gd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ys.subVectors(e,this.center);let t=ys.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ys,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Jo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ys.copy(e.center).add(Jo)),this.expandByPoint(ys.copy(e.center).sub(Jo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},_d=0,on=new tt,Zo=new Ct,Wi=new B,Jt=new si,Ms=new si,Tt=new B,Ht=class i extends Un{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=rr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ed(e)?Ps:Cs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new De().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return on.makeRotationFromQuaternion(e),this.applyMatrix4(on),this}rotateX(e){return on.makeRotationX(e),this.applyMatrix4(on),this}rotateY(e){return on.makeRotationY(e),this.applyMatrix4(on),this}rotateZ(e){return on.makeRotationZ(e),this.applyMatrix4(on),this}translate(e,t,n){return on.makeTranslation(e,t,n),this.applyMatrix4(on),this}scale(e,t,n){return on.makeScale(e,t,n),this.applyMatrix4(on),this}lookAt(e){return Zo.lookAt(e),Zo.updateMatrix(),this.applyMatrix4(Zo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wi).negate(),this.translate(Wi.x,Wi.y,Wi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ct(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ce("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Pe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Jt.setFromBufferAttribute(r),this.morphTargetsRelative?(Tt.addVectors(this.boundingBox.min,Jt.min),this.boundingBox.expandByPoint(Tt),Tt.addVectors(this.boundingBox.max,Jt.max),this.boundingBox.expandByPoint(Tt)):(this.boundingBox.expandByPoint(Jt.min),this.boundingBox.expandByPoint(Jt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Pe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Pe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if(Jt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ms.setFromBufferAttribute(o),this.morphTargetsRelative?(Tt.addVectors(Jt.min,Ms.min),Jt.expandByPoint(Tt),Tt.addVectors(Jt.max,Ms.max),Jt.expandByPoint(Tt)):(Jt.expandByPoint(Ms.min),Jt.expandByPoint(Ms.max))}Jt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Tt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Tt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Tt.fromBufferAttribute(o,c),l&&(Wi.fromBufferAttribute(e,c),Tt.add(Wi)),s=Math.max(s,n.distanceToSquared(Tt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Pe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Pe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Zt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let V=0;V<n.count;V++)o[V]=new B,l[V]=new B;let h=new B,d=new B,u=new B,f=new Ee,m=new Ee,_=new Ee,p=new B,g=new B;function S(V,D,M){c[V]=c[D]=c[M]=1,h.fromBufferAttribute(n,V),d.fromBufferAttribute(n,D),u.fromBufferAttribute(n,M),f.fromBufferAttribute(r,V),m.fromBufferAttribute(r,D),_.fromBufferAttribute(r,M),d.sub(h),u.sub(h),m.sub(f),_.sub(f);let A=1/(m.x*_.y-_.x*m.y);isFinite(A)&&(p.copy(d).multiplyScalar(_.y).addScaledVector(u,-m.y).multiplyScalar(A),g.copy(u).multiplyScalar(m.x).addScaledVector(d,-_.x).multiplyScalar(A),o[V].add(p),o[D].add(p),o[M].add(p),l[V].add(g),l[D].add(g),l[M].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let V=0,D=E.length;V<D;++V){let M=E[V],A=M.start,N=M.count;for(let R=A,k=A+N;R<k;R+=3)S(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let b=new B,C=new B,w=new B,x=new B;function U(V){w.fromBufferAttribute(s,V),x.copy(w);let D=o[V];b.copy(D),b.sub(w.multiplyScalar(w.dot(D))).normalize(),C.crossVectors(x,D);let A=C.dot(l[V])<0?-1:1;a.setXYZW(V,b.x,b.y,b.z,A)}for(let V=0,D=n.count;V<D;++V)c[V]&&U(V);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Zt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,h=new B,d=new B;if(e)for(let u=0,f=e.count;u<f;u+=3){let m=e.getX(u+0),_=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,p),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Tt.fromBufferAttribute(e,t),Tt.normalize(),e.setXYZ(t,Tt.x,Tt.y,Tt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,m=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let g=0;g<h;g++)u[m++]=c[f++]}return new Zt(u,h,d)}if(this.index===null)return Ce("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ko=new B,xd=new B,vd=new De,pn=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ko.subVectors(n,t).cross(xd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Ko),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||vd.getNormalMatrix(e),s=this.coplanarPoint(Ko).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},yd=0,zn=class extends Un{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=rr(),this.name="",this.type="Material",this.blending=os,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fl,this.blendDst=pl,this.blendEquation=Ei,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=Ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wr,this.stencilZFail=Wr,this.stencilZPass=Wr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ce(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ce(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Te().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new pn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ee().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ee().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Nn=new B,jo=new B,wr=new B,Rr=new B,Is=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Nn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Nn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Nn.copy(this.origin).addScaledVector(this.direction,t),Nn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){jo.copy(e).add(t).multiplyScalar(.5),wr.copy(t).sub(e).normalize(),Rr.copy(this.origin).sub(jo);let r=e.distanceTo(t)*.5,a=-this.direction.dot(wr),o=Rr.dot(this.direction),l=-Rr.dot(wr),c=Rr.lengthSq(),h=Math.abs(1-a*a),d,u,f,m;if(h>0)if(d=a*l-o,u=a*o-l,m=r*h,d>=0)if(u>=-m)if(u<=m){let _=1/h;d*=_,u*=_,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(jo).addScaledVector(wr,u),f}intersectSphere(e,t){if(e.radius<0)return null;Nn.subVectors(e.center,this.origin);let n=Nn.dot(this.direction),s=Nn.dot(Nn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Nn)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,m=t.x-a.x,_=t.y-a.y,p=t.z-a.z,g=n.x-a.x,S=n.y-a.y,E=n.z-a.z,b=Math.abs(l),C=Math.abs(c),w=Math.abs(h),x,U,V,D,M,A,N,R,k,H,F,Q;if(b>=C&&b>=w?(V=l,A=d,k=m,Q=g,l>=0?(x=c,U=h,D=u,M=f,N=_,R=p,H=S,F=E):(x=h,U=c,D=f,M=u,N=p,R=_,H=E,F=S)):C>=w?(V=c,A=u,k=_,Q=S,c>=0?(x=h,U=l,D=f,M=d,N=p,R=m,H=E,F=g):(x=l,U=h,D=d,M=f,N=m,R=p,H=g,F=E)):(V=h,A=f,k=p,Q=E,h>=0?(x=l,U=c,D=d,M=u,N=m,R=_,H=g,F=S):(x=c,U=l,D=u,M=d,N=_,R=m,H=S,F=g)),V===0)return null;let W=x/V,K=U/V,ee=1/V,xe=D-W*A,Ie=M-K*A,Y=N-W*k,pe=R-K*k,ve=H-W*Q,Ae=F-K*Q,me=ve*pe-Ae*Y,Fe=xe*Ae-Ie*ve,ft=Y*Ie-pe*xe;if(s){if(me<0||Fe<0||ft<0)return null}else if((me<0||Fe<0||ft<0)&&(me>0||Fe>0||ft>0))return null;let Re=me+Fe+ft;if(Re===0)return null;let Ye=ee*(me*A+Fe*k+ft*Q);return(Re>0?Ye<0:Ye>0)?null:this.at(Ye/Re,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bt=class extends zn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=ml,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Fc=new tt,yi=new Is,Cr=new Si,Oc=new B,Pr=new B,Ir=new B,Dr=new B,Qo=new B,Lr=new B,Bc=new B,Nr=new B,Qe=class extends Ct{constructor(e=new Ht,t=new Bt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Lr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(Qo.fromBufferAttribute(d,e),a?Lr.addScaledVector(Qo,h):Lr.addScaledVector(Qo.sub(t),h))}t.add(Lr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Cr.copy(n.boundingSphere),Cr.applyMatrix4(r),yi.copy(e.ray).recast(e.near),!(Cr.containsPoint(yi.origin)===!1&&(yi.intersectSphere(Cr,Oc)===null||yi.origin.distanceToSquared(Oc)>(e.far-e.near)**2))&&(Fc.copy(r).invert(),yi.copy(e.ray).applyMatrix4(Fc),!(n.boundingBox!==null&&yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,yi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=u.length;m<_;m++){let p=u[m],g=a[p.materialIndex],S=Math.max(p.start,f.start),E=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let b=S,C=E;b<C;b+=3){let w=o.getX(b),x=o.getX(b+1),U=o.getX(b+2);s=Fr(this,g,e,n,c,h,d,w,x,U),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let p=m,g=_;p<g;p+=3){let S=o.getX(p),E=o.getX(p+1),b=o.getX(p+2);s=Fr(this,a,e,n,c,h,d,S,E,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=u.length;m<_;m++){let p=u[m],g=a[p.materialIndex],S=Math.max(p.start,f.start),E=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let b=S,C=E;b<C;b+=3){let w=b,x=b+1,U=b+2;s=Fr(this,g,e,n,c,h,d,w,x,U),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=m,g=_;p<g;p+=3){let S=p,E=p+1,b=p+2;s=Fr(this,a,e,n,c,h,d,S,E,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Md(i,e,t,n,s,r,a,o){let l;if(e.side===Gt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===hi,o),l===null)return null;Nr.copy(o),Nr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Nr);return c<t.near||c>t.far?null:{distance:c,point:Nr.clone(),object:i}}function Fr(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Pr),i.getVertexPosition(l,Ir),i.getVertexPosition(c,Dr);let h=Md(i,e,t,n,Pr,Ir,Dr,Bc);if(h){let d=new B;ii.getBarycoord(Bc,Pr,Ir,Dr,d),s&&(h.uv=ii.getInterpolatedAttribute(s,o,l,c,d,new Ee)),r&&(h.uv1=ii.getInterpolatedAttribute(r,o,l,c,d,new Ee)),a&&(h.normal=ii.getInterpolatedAttribute(a,o,l,c,d,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new B,materialIndex:0};ii.getNormal(Pr,Ir,Dr,u.normal),h.face=u,h.barycoord=d}return h}var es=class extends Rt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=ut,h=ut,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mi=new Si,Sd=new Ee(.5,.5),Or=new B,ri=class{constructor(e=new pn,t=new pn,n=new pn,s=new pn,r=new pn,a=new pn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ln,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],m=r[8],_=r[9],p=r[10],g=r[11],S=r[12],E=r[13],b=r[14],C=r[15];if(s[0].setComponents(c-a,f-h,g-m,C-S).normalize(),s[1].setComponents(c+a,f+h,g+m,C+S).normalize(),s[2].setComponents(c+o,f+d,g+_,C+E).normalize(),s[3].setComponents(c-o,f-d,g-_,C-E).normalize(),n)s[4].setComponents(l,u,p,b).normalize(),s[5].setComponents(c-l,f-u,g-p,C-b).normalize();else if(s[4].setComponents(c-l,f-u,g-p,C-b).normalize(),t===ln)s[5].setComponents(c+l,f+u,g+p,C+b).normalize();else if(t===Zi)s[5].setComponents(l,u,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Mi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Mi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Mi)}intersectsSprite(e){Mi.center.set(0,0,0);let t=Sd.distanceTo(e.center);return Mi.radius=.7071067811865476+t,Mi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Mi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Or.x=s.normal.x>0?e.max.x:e.min.x,Or.y=s.normal.y>0?e.max.y:e.min.y,Or.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Or)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},zc=new tt,ra=class i{constructor(){this.coordinateSystem=ln,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];zc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ri),n[s].setFromProjectionMatrix(zc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ri),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var aa=class extends zn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},kc=new tt,rl=new Is,Br=new Si,zr=new B,Ds=class extends Ct{constructor(e=new Ht,t=new aa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Br.copy(n.boundingSphere),Br.applyMatrix4(s),Br.radius+=r,e.ray.intersectsSphere(Br)===!1)return;kc.copy(s).invert(),rl.copy(e.ray).applyMatrix4(kc);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=u,_=f;m<_;m++){let p=c.getX(m);zr.fromBufferAttribute(d,p),Hc(zr,p,l,s,e,t,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let m=u,_=f;m<_;m++)zr.fromBufferAttribute(d,m),Hc(zr,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Hc(i,e,t,n,s,r,a){let o=rl.distanceSqToPoint(i);if(o<t){let l=new B;rl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ls=class extends Rt{constructor(e=[],t=wi,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ns=class extends Rt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var kn=class extends Rt{constructor(e,t,n=mn,s,r,a,o=ut,l=ut,c,h=On,d=1){if(h!==On&&h!==Vn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ji(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Fs=class extends kn{constructor(e,t=mn,n=wi,s,r,a=ut,o=ut,l,c=On){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Os=class extends Rt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ai=class i extends Ht{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(d,2));function m(_,p,g,S,E,b,C,w,x,U,V){let D=b/x,M=C/U,A=b/2,N=C/2,R=w/2,k=x+1,H=U+1,F=0,Q=0,W=new B;for(let K=0;K<H;K++){let ee=K*M-N;for(let xe=0;xe<k;xe++){let Ie=xe*D-A;W[_]=Ie*S,W[p]=ee*E,W[g]=R,c.push(W.x,W.y,W.z),W[_]=0,W[p]=0,W[g]=w>0?1:-1,h.push(W.x,W.y,W.z),d.push(xe/x),d.push(1-K/U),F+=1}}for(let K=0;K<U;K++)for(let ee=0;ee<x;ee++){let xe=u+ee+k*K,Ie=u+ee+k*(K+1),Y=u+(ee+1)+k*(K+1),pe=u+(ee+1)+k*K;l.push(xe,Ie,pe),l.push(Ie,Y,pe),Q+=6}o.addGroup(f,Q,V),f+=Q,u+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Xt=class i extends Ht{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=e/o,u=t/l,f=[],m=[],_=[],p=[];for(let g=0;g<h;g++){let S=g*u-a;for(let E=0;E<c;E++){let b=E*d-r;m.push(b,-S,0),_.push(0,0,1),p.push(E/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let S=0;S<o;S++){let E=S+c*g,b=S+c*(g+1),C=S+1+c*(g+1),w=S+1+c*g;f.push(E,b,w),f.push(b,C,w)}this.setIndex(f),this.setAttribute("position",new ct(m,3)),this.setAttribute("normal",new ct(_,3)),this.setAttribute("uv",new ct(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Bs=class i extends Ht{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],d=e,u=(t-e)/s,f=new B,m=new Ee;for(let _=0;_<=s;_++){for(let p=0;p<=n;p++){let g=r+p/n*a;f.x=d*Math.cos(g),f.y=d*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,h.push(m.x,m.y)}d+=u}for(let _=0;_<s;_++){let p=_*(n+1);for(let g=0;g<n;g++){let S=g+p,E=S,b=S+n+1,C=S+n+2,w=S+1;o.push(E,b,w),o.push(b,C,w)}}this.setIndex(o),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(c,3)),this.setAttribute("uv",new ct(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};function Ci(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Gc(s))s.isRenderTargetTexture?(Ce("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Gc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function zt(i){let e={};for(let t=0;t<i.length;t++){let n=Ci(i[t]);for(let s in n)e[s]=n[s]}return e}function Gc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function bd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Rl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ke.workingColorSpace}var Xn={clone:Ci,merge:zt},Ud=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Td=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dt=class extends zn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ud,this.fragmentShader=Td,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ci(e.uniforms),this.uniformsGroups=bd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Te().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ee().fromArray(s.value);break;case"v3":this.uniforms[n].value=new B().fromArray(s.value);break;case"v4":this.uniforms[n].value=new at().fromArray(s.value);break;case"m3":this.uniforms[n].value=new De().fromArray(s.value);break;case"m4":this.uniforms[n].value=new tt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ts=class extends dt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},bi=class extends zn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ro,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var oa=class extends zn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ns=class extends zn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Xi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function kr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var oi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},la=class extends oi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nl,endingEnd:nl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case il:r=e,o=2*t-n;break;case sl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case il:a=e,l=2*n-t;break;case sl:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),_=m*m,p=_*m,g=-u*p+2*u*_-u*m,S=(1+u)*p+(-1.5-2*u)*_+(-.5+u)*m+1,E=(-1-f)*p+(1.5+f)*_+.5*m,b=f*p-f*_;for(let C=0;C!==o;++C)r[C]=g*a[h+C]+S*a[c+C]+E*a[l+C]+b*a[d+C];return r}},ca=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},ha=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ua=class extends oi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(n-t)/(s-t),_=1-m;for(let p=0;p!==o;++p)r[p]=a[c+p]*_+a[l+p]*m;return r}let u=o*2,f=e-1;for(let m=0;m!==o;++m){let _=a[c+m],p=a[l+m],g=f*u+m*2,S=d[g],E=d[g+1],b=e*u+m*2,C=h[b],w=h[b+1],x=Ad(n,t,S,C,s);r[m]=Lh(x,_,E,w,p)}return r}};function Lh(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Ed(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Ad(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Lh(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Ed(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Kt=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Xi(t,this.TimeBufferType),this.values=Xi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Xi(e.times,Array),values:Xi(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),kr(e.settings)&&(n.settings={inTangents:Xi(e.settings.inTangents,Array),outTangents:Xi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ha(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ca(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new la(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ua(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case bs:t=this.InterpolantFactoryMethodDiscrete;break;case ea:t=this.InterpolantFactoryMethodLinear;break;case Vr:t=this.InterpolantFactoryMethodSmooth;break;case tl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ce("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return bs;case this.InterpolantFactoryMethodLinear:return ea;case this.InterpolantFactoryMethodSmooth:return Vr;case this.InterpolantFactoryMethodBezier:return tl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;kr(this.settings)&&(Vc(this.settings.inTangents,e),Vc(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;kr(this.settings)&&(Wc(this.settings.inTangents,e),Wc(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Pe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Pe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Pe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Pe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&td(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Pe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Vr,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let m=0;m!==n;++m){let _=t[d+m];if(_!==t[u+m]||_!==t[f+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,kr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Vc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Wc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Kt.prototype.ValueTypeName="";Kt.prototype.TimeBufferType=Float32Array;Kt.prototype.ValueBufferType=Float32Array;Kt.prototype.DefaultInterpolation=ea;var li=class extends Kt{constructor(e,t,n){super(e,t,n)}};li.prototype.ValueTypeName="bool";li.prototype.ValueBufferType=Array;li.prototype.DefaultInterpolation=bs;li.prototype.InterpolantFactoryMethodLinear=void 0;li.prototype.InterpolantFactoryMethodSmooth=void 0;var da=class extends Kt{constructor(e,t,n,s){super(e,t,n,s)}};da.prototype.ValueTypeName="color";var fa=class extends Kt{constructor(e,t,n,s){super(e,t,n,s)}};fa.prototype.ValueTypeName="number";var pa=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Tn.slerpFlat(r,0,a,c-o,a,c,l);return r}},zs=class extends Kt{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new pa(this.times,this.values,this.getValueSize(),e)}};zs.prototype.ValueTypeName="quaternion";zs.prototype.InterpolantFactoryMethodSmooth=void 0;var ci=class extends Kt{constructor(e,t,n){super(e,t,n)}};ci.prototype.ValueTypeName="string";ci.prototype.ValueBufferType=Array;ci.prototype.DefaultInterpolation=bs;ci.prototype.InterpolantFactoryMethodLinear=void 0;ci.prototype.InterpolantFactoryMethodSmooth=void 0;var ma=class extends Kt{constructor(e,t,n,s){super(e,t,n,s)}};ma.prototype.ValueTypeName="vector";var ga=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Nh=new ga,_a=class{constructor(e){this.manager=e!==void 0?e:Nh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};_a.DEFAULT_MATERIAL_NAME="__DEFAULT";var is=class extends Ct{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Te(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ks=class extends is{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Te(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},el=new tt,Xc=new B,qc=new B,Hs=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.mapType=qt,this.map=null,this.mapPass=null,this.matrix=new tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ri,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Xc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Xc),qc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(qc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){el.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(el,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Zi||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(el)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Hr=new B,Gr=new Tn,Mn=new B,Gs=class extends Ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Hr,Gr,Mn),Mn.x===1&&Mn.y===1&&Mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hr,Gr,Mn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Hr,Gr,Mn),Mn.x===1&&Mn.y===1&&Mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hr,Gr,Mn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ni=new B,$c=new Ee,Yc=new Ee,Ot=class extends Gs{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ta*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Do*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ta*2*Math.atan(Math.tan(Do*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ni.x,ni.y).multiplyScalar(-e/ni.z),ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ni.x,ni.y).multiplyScalar(-e/ni.z)}getViewSize(e,t){return this.getViewBounds(e,$c,Yc),t.subVectors(Yc,$c)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Do*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var al=class extends Hs{constructor(){super(new Ot(90,1,.5,500)),this.isPointLightShadow=!0}},ss=class extends is{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new al}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ui=class extends Gs{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ol=class extends Hs{constructor(){super(new Ui(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vs=class extends is{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.shadow=new ol}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var qi=-90,$i=1,rs=class extends Ct{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ot(qi,$i,e,t);s.layers=this.layers,this.add(s);let r=new Ot(qi,$i,e,t);r.layers=this.layers,this.add(r);let a=new Ot(qi,$i,e,t);a.layers=this.layers,this.add(a);let o=new Ot(qi,$i,e,t);o.layers=this.layers,this.add(o);let l=new Ot(qi,$i,e,t);l.layers=this.layers,this.add(l);let c=new Ot(qi,$i,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ln)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Zi)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},xa=class extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Ws=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=wd.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function wd(){this._document.hidden===!1&&this.reset()}var Cl="\\[\\]\\.:\\/",Rd=new RegExp("["+Cl+"]","g"),Pl="[^"+Cl+"]",Cd="[^"+Cl.replace("\\.","")+"]",Pd=/((?:WC+[\/:])*)/.source.replace("WC",Pl),Id=/(WCOD+)?/.source.replace("WCOD",Cd),Dd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pl),Ld=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pl),Nd=new RegExp("^"+Pd+Id+Dd+Ld+"$"),Fd=["material","materials","bones","map"],ll=class{constructor(e,t,n){let s=n||et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},et=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Rd,"")}static parseTrackName(e){let t=Nd.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Fd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ce("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Pe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Pe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Pe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Pe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Pe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Pe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Pe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Pe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Pe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Pe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};et.Composite=ll;et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};et.prototype.GetterByBindingType=[et.prototype._getValue_direct,et.prototype._getValue_array,et.prototype._getValue_arrayElement,et.prototype._getValue_toArray];et.prototype.SetterByBindingTypeAndVersioning=[[et.prototype._setValue_direct,et.prototype._setValue_direct_setNeedsUpdate,et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[et.prototype._setValue_array,et.prototype._setValue_array_setNeedsUpdate,et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[et.prototype._setValue_arrayElement,et.prototype._setValue_arrayElement_setNeedsUpdate,et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[et.prototype._setValue_fromArray,et.prototype._setValue_fromArray_setNeedsUpdate,et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Q0=new Float32Array(1);var Ol=class Ol{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Ol.prototype.isMatrix2=!0;var cl=Ol;function Il(i,e,t,n){let s=Od(n);switch(t){case Ml:return i*e;case js:return i*e/s.components*s.byteLength;case Ea:return i*e/s.components*s.byteLength;case ui:return i*e*2/s.components*s.byteLength;case Aa:return i*e*2/s.components*s.byteLength;case Sl:return i*e*3/s.components*s.byteLength;case _n:return i*e*4/s.components*s.byteLength;case wa:return i*e*4/s.components*s.byteLength;case Qs:case er:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case tr:case nr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ca:case Ia:return Math.max(i,16)*Math.max(e,8)/4;case Ra:case Pa:return Math.max(i,8)*Math.max(e,8)/2;case Da:case La:case Fa:case Oa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Na:case ir:case Ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case za:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ka:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ha:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ga:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Va:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Wa:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Xa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case qa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case $a:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ya:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ja:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Za:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ka:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ja:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Qa:case eo:case to:return Math.ceil(i/4)*Math.ceil(e/4)*16;case no:case io:return Math.ceil(i/4)*Math.ceil(e/4)*8;case sr:case so:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Od(i){switch(i){case qt:case _l:return{byteLength:1,components:1};case cs:case xl:case Pt:return{byteLength:2,components:1};case Ua:case Ta:return{byteLength:2,components:4};case mn:case ba:case gn:return{byteLength:4,components:1};case vl:case yl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?Ce("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function iu(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function zd(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){let m=d[u],_=d[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++u,d[u]=_)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){let _=d[f];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var kd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hd=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Gd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qd=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,$d=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yd=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Jd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jd=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Qd=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,ef=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,tf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,nf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,af=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,of=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,lf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,cf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,hf=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,uf=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,df=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ff=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gf="gl_FragColor = linearToOutputTexel( gl_FragColor );",_f=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,vf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,yf=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Mf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,bf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Uf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ef=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Af=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,wf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cf=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,If=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Df=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lf=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Nf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ff=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Of=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Bf=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,zf=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,kf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Hf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gf=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Vf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$f=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Zf=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ep=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,np=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,ip=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,rp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,ap=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,op=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,cp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,hp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,up=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,gp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_p=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,bp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Up=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Tp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Ep=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ap=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,wp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rp=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Cp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ip=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dp=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lp=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Np=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Bp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,zp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,kp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hp=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vp=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,$p=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Yp=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Jp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Zp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jp=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Qp=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,em=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,tm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,nm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,im=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,rm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,am=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,om=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,lm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,cm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,um=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,fm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,mm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,gm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_m=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,xm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,vm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ze={alphahash_fragment:kd,alphahash_pars_fragment:Hd,alphamap_fragment:Gd,alphamap_pars_fragment:Vd,alphatest_fragment:Wd,alphatest_pars_fragment:Xd,aomap_fragment:qd,aomap_pars_fragment:$d,batching_pars_vertex:Yd,batching_vertex:Jd,begin_vertex:Zd,beginnormal_vertex:Kd,bsdfs:jd,iridescence_fragment:Qd,bumpmap_pars_fragment:ef,clipping_planes_fragment:tf,clipping_planes_pars_fragment:nf,clipping_planes_pars_vertex:sf,clipping_planes_vertex:rf,color_fragment:af,color_pars_fragment:of,color_pars_vertex:lf,color_vertex:cf,common:hf,defaultnormal_vertex:uf,displacementmap_pars_vertex:df,displacementmap_vertex:ff,emissivemap_fragment:pf,emissivemap_pars_fragment:mf,colorspace_fragment:gf,colorspace_pars_fragment:_f,envmap_fragment:xf,envmap_common_pars_fragment:vf,envmap_pars_fragment:yf,envmap_pars_vertex:Mf,envmap_physical_pars_fragment:If,envmap_vertex:Sf,fog_vertex:bf,fog_pars_vertex:Uf,fog_fragment:Tf,fog_pars_fragment:Ef,gradientmap_pars_fragment:Af,lightmap_pars_fragment:wf,lights_lambert_fragment:Rf,lights_lambert_pars_fragment:Cf,lights_pars_begin:Pf,lights_toon_fragment:Df,lights_toon_pars_fragment:Lf,lights_phong_fragment:Nf,lights_phong_pars_fragment:Ff,lights_physical_fragment:Of,lights_physical_pars_fragment:Bf,lights_fragment_begin:zf,lights_fragment_maps:kf,lights_fragment_end:Hf,lightprobes_pars_fragment:Gf,logdepthbuf_fragment:Vf,logdepthbuf_pars_fragment:Wf,logdepthbuf_pars_vertex:Xf,logdepthbuf_vertex:qf,map_fragment:$f,map_pars_fragment:Yf,map_particle_fragment:Jf,map_particle_pars_fragment:Zf,metalnessmap_fragment:Kf,metalnessmap_pars_fragment:jf,morphinstance_vertex:Qf,morphcolor_vertex:ep,morphnormal_vertex:tp,morphtarget_pars_vertex:np,morphtarget_vertex:ip,normal_fragment_begin:sp,normal_fragment_maps:rp,normal_pars_fragment:ap,normal_pars_vertex:op,normal_vertex:lp,normalmap_pars_fragment:cp,clearcoat_normal_fragment_begin:hp,clearcoat_normal_fragment_maps:up,clearcoat_pars_fragment:dp,iridescence_pars_fragment:fp,opaque_fragment:pp,packing:mp,premultiplied_alpha_fragment:gp,project_vertex:_p,dithering_fragment:xp,dithering_pars_fragment:vp,roughnessmap_fragment:yp,roughnessmap_pars_fragment:Mp,shadowmap_pars_fragment:Sp,shadowmap_pars_vertex:bp,shadowmap_vertex:Up,shadowmask_pars_fragment:Tp,skinbase_vertex:Ep,skinning_pars_vertex:Ap,skinning_vertex:wp,skinnormal_vertex:Rp,specularmap_fragment:Cp,specularmap_pars_fragment:Pp,tonemapping_fragment:Ip,tonemapping_pars_fragment:Dp,transmission_fragment:Lp,transmission_pars_fragment:Np,uv_pars_fragment:Fp,uv_pars_vertex:Op,uv_vertex:Bp,worldpos_vertex:zp,background_vert:kp,background_frag:Hp,backgroundCube_vert:Gp,backgroundCube_frag:Vp,cube_vert:Wp,cube_frag:Xp,depth_vert:qp,depth_frag:$p,distance_vert:Yp,distance_frag:Jp,equirect_vert:Zp,equirect_frag:Kp,linedashed_vert:jp,linedashed_frag:Qp,meshbasic_vert:em,meshbasic_frag:tm,meshlambert_vert:nm,meshlambert_frag:im,meshmatcap_vert:sm,meshmatcap_frag:rm,meshnormal_vert:am,meshnormal_frag:om,meshphong_vert:lm,meshphong_frag:cm,meshphysical_vert:hm,meshphysical_frag:um,meshtoon_vert:dm,meshtoon_frag:fm,points_vert:pm,points_frag:mm,shadow_vert:gm,shadow_frag:_m,sprite_vert:xm,sprite_frag:vm},fe={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new De},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new De}},envmap:{envMap:{value:null},envMapRotation:{value:new De},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new De}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new De}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new De},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new De},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new De},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new De}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new De}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new De}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0},uvTransform:{value:new De}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new De},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0}}},Rn={basic:{uniforms:zt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:ze.meshbasic_vert,fragmentShader:ze.meshbasic_frag},lambert:{uniforms:zt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Te(0)},envMapIntensity:{value:1}}]),vertexShader:ze.meshlambert_vert,fragmentShader:ze.meshlambert_frag},phong:{uniforms:zt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ze.meshphong_vert,fragmentShader:ze.meshphong_frag},standard:{uniforms:zt([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag},toon:{uniforms:zt([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new Te(0)}}]),vertexShader:ze.meshtoon_vert,fragmentShader:ze.meshtoon_frag},matcap:{uniforms:zt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:ze.meshmatcap_vert,fragmentShader:ze.meshmatcap_frag},points:{uniforms:zt([fe.points,fe.fog]),vertexShader:ze.points_vert,fragmentShader:ze.points_frag},dashed:{uniforms:zt([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ze.linedashed_vert,fragmentShader:ze.linedashed_frag},depth:{uniforms:zt([fe.common,fe.displacementmap]),vertexShader:ze.depth_vert,fragmentShader:ze.depth_frag},normal:{uniforms:zt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:ze.meshnormal_vert,fragmentShader:ze.meshnormal_frag},sprite:{uniforms:zt([fe.sprite,fe.fog]),vertexShader:ze.sprite_vert,fragmentShader:ze.sprite_frag},background:{uniforms:{uvTransform:{value:new De},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ze.background_vert,fragmentShader:ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new De}},vertexShader:ze.backgroundCube_vert,fragmentShader:ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ze.cube_vert,fragmentShader:ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ze.equirect_vert,fragmentShader:ze.equirect_frag},distance:{uniforms:zt([fe.common,fe.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ze.distance_vert,fragmentShader:ze.distance_frag},shadow:{uniforms:zt([fe.lights,fe.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:ze.shadow_vert,fragmentShader:ze.shadow_frag}};Rn.physical={uniforms:zt([Rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new De},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new De},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new De},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new De},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new De},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new De},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new De},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new De},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new De},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new De},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new De},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new De},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new De}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag};var ao={r:0,b:0,g:0},ym=new tt,su=new De;su.set(-1,0,0,0,1,0,0,0,1);function Mm(i,e,t,n,s,r){let a=new Te(0),o=s===!0?0:1,l,c,h=null,d=0,u=null;function f(S){let E=S.isScene===!0?S.background:null;if(E&&E.isTexture){let b=S.backgroundBlurriness>0;E=e.get(E,b)}return E}function m(S){let E=!1,b=f(S);b===null?p(a,o):b&&b.isColor&&(p(b,1),E=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?t.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(S,E){let b=f(E);b&&b.isCubeTexture?(c===void 0&&(c=new Qe(new ai(1,1,1),new dt({name:"BackgroundCubeMaterial",uniforms:Ci(Rn.backgroundCube.uniforms),vertexShader:Rn.backgroundCube.vertexShader,fragmentShader:Rn.backgroundCube.fragmentShader,side:Gt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,w,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ym.makeRotationFromEuler(E.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(su),c.material.toneMapped=ke.getTransfer(b.colorSpace)!==qe,(h!==b||d!==b.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=b,d=b.version,u=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Qe(new Xt(2,2),new dt({name:"BackgroundMaterial",uniforms:Ci(Rn.background.uniforms),vertexShader:Rn.background.vertexShader,fragmentShader:Rn.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=ke.getTransfer(b.colorSpace)!==qe,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||d!==b.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,d=b.version,u=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function p(S,E){S.getRGB(ao,Rl(i)),t.buffers.color.setClear(ao.r,ao.g,ao.b,E,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,E=1){a.set(S),o=E,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,p(a,o)},render:m,addToRenderList:_,dispose:g}}function Sm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(M,A,N,R,k){let H=!1,F=d(M,R,N,A);r!==F&&(r=F,c(r.object)),H=f(M,R,N,k),H&&m(M,R,N,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,b(M,A,N,R),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function d(M,A,N,R){let k=R.wireframe===!0,H=n[A.id];H===void 0&&(H={},n[A.id]=H);let F=M.isInstancedMesh===!0?M.id:0,Q=H[F];Q===void 0&&(Q={},H[F]=Q);let W=Q[N.id];W===void 0&&(W={},Q[N.id]=W);let K=W[k];return K===void 0&&(K=u(l()),W[k]=K),K}function u(M){let A=[],N=[],R=[];for(let k=0;k<t;k++)A[k]=0,N[k]=0,R[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:N,attributeDivisors:R,object:M,attributes:{},index:null}}function f(M,A,N,R){let k=r.attributes,H=A.attributes,F=0,Q=N.getAttributes();for(let W in Q)if(Q[W].location>=0){let ee=k[W],xe=H[W];if(xe===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(xe=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(xe=M.instanceColor)),ee===void 0||ee.attribute!==xe||xe&&ee.data!==xe.data)return!0;F++}return r.attributesNum!==F||r.index!==R}function m(M,A,N,R){let k={},H=A.attributes,F=0,Q=N.getAttributes();for(let W in Q)if(Q[W].location>=0){let ee=H[W];ee===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(ee=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(ee=M.instanceColor));let xe={};xe.attribute=ee,ee&&ee.data&&(xe.data=ee.data),k[W]=xe,F++}r.attributes=k,r.attributesNum=F,r.index=R}function _(){let M=r.newAttributes;for(let A=0,N=M.length;A<N;A++)M[A]=0}function p(M){g(M,0)}function g(M,A){let N=r.newAttributes,R=r.enabledAttributes,k=r.attributeDivisors;N[M]=1,R[M]===0&&(i.enableVertexAttribArray(M),R[M]=1),k[M]!==A&&(i.vertexAttribDivisor(M,A),k[M]=A)}function S(){let M=r.newAttributes,A=r.enabledAttributes;for(let N=0,R=A.length;N<R;N++)A[N]!==M[N]&&(i.disableVertexAttribArray(N),A[N]=0)}function E(M,A,N,R,k,H,F){F===!0?i.vertexAttribIPointer(M,A,N,k,H):i.vertexAttribPointer(M,A,N,R,k,H)}function b(M,A,N,R){_();let k=R.attributes,H=N.getAttributes(),F=A.defaultAttributeValues;for(let Q in H){let W=H[Q];if(W.location>=0){let K=k[Q];if(K===void 0&&(Q==="instanceMatrix"&&M.instanceMatrix&&(K=M.instanceMatrix),Q==="instanceColor"&&M.instanceColor&&(K=M.instanceColor)),K!==void 0){let ee=K.normalized,xe=K.itemSize,Ie=e.get(K);if(Ie===void 0)continue;let Y=Ie.buffer,pe=Ie.type,ve=Ie.bytesPerElement,Ae=pe===i.INT||pe===i.UNSIGNED_INT||K.gpuType===ba;if(K.isInterleavedBufferAttribute){let me=K.data,Fe=me.isInterleavedBuffer===!0?me.stride:me.itemSize,ft=K.offset;if(me.isInstancedInterleavedBuffer||me.isInstancedBufferAttribute){for(let Re=0;Re<W.locationSize;Re++)g(W.location+Re,me.meshPerAttribute);M.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let Re=0;Re<W.locationSize;Re++)p(W.location+Re);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Re=0;Re<W.locationSize;Re++)E(W.location+Re,xe/W.locationSize,pe,ee,Fe*ve,(ft+xe/W.locationSize*Re)*ve,Ae)}else{if(K.isInstancedBufferAttribute){for(let me=0;me<W.locationSize;me++)g(W.location+me,K.meshPerAttribute);M.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let me=0;me<W.locationSize;me++)p(W.location+me);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let me=0;me<W.locationSize;me++)E(W.location+me,xe/W.locationSize,pe,ee,xe*ve,xe/W.locationSize*me*ve,Ae)}}else if(F!==void 0){let ee=F[Q];if(ee!==void 0)switch(ee.length){case 2:i.vertexAttrib2fv(W.location,ee);break;case 3:i.vertexAttrib3fv(W.location,ee);break;case 4:i.vertexAttrib4fv(W.location,ee);break;default:i.vertexAttrib1fv(W.location,ee)}}}}S()}function C(){V();for(let M in n){let A=n[M];for(let N in A){let R=A[N];for(let k in R){let H=R[k];for(let F in H)h(H[F].object),delete H[F];delete R[k]}}delete n[M]}}function w(M){if(n[M.id]===void 0)return;let A=n[M.id];for(let N in A){let R=A[N];for(let k in R){let H=R[k];for(let F in H)h(H[F].object),delete H[F];delete R[k]}}delete n[M.id]}function x(M){for(let A in n){let N=n[A];for(let R in N){let k=N[R];if(k[M.id]===void 0)continue;let H=k[M.id];for(let F in H)h(H[F].object),delete H[F];delete k[M.id]}}}function U(M){for(let A in n){let N=n[A],R=M.isInstancedMesh===!0?M.id:0,k=N[R];if(k!==void 0){for(let H in k){let F=k[H];for(let Q in F)h(F[Q].object),delete F[Q];delete k[H]}delete N[R],Object.keys(N).length===0&&delete n[A]}}}function V(){D(),a=!0,r!==s&&(r=s,c(r.object))}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:V,resetDefaultState:D,dispose:C,releaseStatesOfGeometry:w,releaseStatesOfObject:U,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:p,disableUnusedAttributes:S}}function bm(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Um(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==_n&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let U=x===Pt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==qt&&x!==gn&&!U&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ce("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ce("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ce("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:S,maxVaryings:E,maxFragmentUniforms:b,maxSamples:C,samples:w}}function Tm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new pn,o=new De,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let m=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,g=i.get(d);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let S=r?0:n,E=S*4,b=g.clippingState||null;l.value=b,b=h(m,u,E,f);for(let C=0;C!==E;++C)b[C]=t[C];g.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,m){let _=d!==null?d.length:0,p=null;if(_!==0){if(p=l.value,m!==!0||p===null){let g=f+_*4,S=u.matrixWorldInverse;o.getNormalMatrix(S),(p===null||p.length<g)&&(p=new Float32Array(g));for(let E=0,b=f;E!==_;++E,b+=4)a.copy(d[E]).applyMatrix4(S,o),a.normal.toArray(p,b),p[b+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}var lr=class extends vt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ls(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new ai(5,5,5),r=new dt({name:"CubemapFromEquirect",uniforms:Ci(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gt,blending:Hn});r.uniforms.tEquirect.value=t;let a=new Qe(s,r),o=t.minFilter;return t.minFilter===Gn&&(t.minFilter=wt),new rs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Fh=256,Em=3,Am=20,ru=256,au=16,wm=3,Rm=new B,Cm=new Te,lo=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new rs(1,10,null),this._boxMesh=new Qe(new ai(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Rm}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(Cm));let p=new rs(n,s,h);return p.position.copy(o),p.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=m,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Fh,Ih(e))}_fromTexture(e,t){e.mapping===wi||e.mapping===ls?this._setSize(e.image.length===0?Fh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Oh(e,!1,!1),n=Math.log2(e)-Em;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Oh(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===wi||e.mapping===ls?(this._cubemapMaterial===null&&(this._cubemapMaterial=zh()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Bh()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Pm(),this._integrationMaterial=Im());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/au);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-wm)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(ru*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Dm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Oh(i,e,t){return new lr(i,{minFilter:Gn,generateMipmaps:e,type:Pt,colorSpace:Us,depthBuffer:t})}function cr(i,e,t){return new dt({name:i,uniforms:e,vertexShader:ze.cube_vert,fragmentShader:t,side:Gt,blending:Hn,depthTest:!1,depthWrite:!1})}function Pm(){return cr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ru}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Im(){return cr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:au}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Dm(){return cr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Am}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Bh(){return cr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function zh(){return cr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Lm(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===ya||f===Ma)if(e.has(u)){let m=e.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let _=new lr(m.height);return _.fromEquirectangularTexture(i,u),e.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,m=f===ya||f===Ma,_=f===wi||f===ls;if(m||_){let p=t.get(u),g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new lo(i)),p=m?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let S=u.image;return m&&S&&S.height>0||_&&S&&l(S)?(n===null&&(n=new lo(i)),p=m?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,f){return f===ya?u.mapping=wi:f===Ma&&(u.mapping=ls),u}function l(u){let f=0,m=6;for(let _=0;_<m;_++)u[_]!==void 0&&f++;return f===m}function c(u){let f=u.target;f.removeEventListener("dispose",c);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Nm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ss("WebGLRenderer: "+n+" extension not supported."),s}}}function Fm(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let _=r.get(m);_&&(e.remove(_),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function h(m){let _=m.attributes;for(let p in _)e.update(_[p],i.ARRAY_BUFFER)}function d(m){let _=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let S=_!==null?_.array.length:p.array.length/3-1,E=p.count>=65535?Ps:Cs,b=new E(Math.ceil(S/3)*6,1),C=b.array;if(_!==null){let x=_.array;g=_.version;for(let U=0,V=0;U<S;U+=3){let D=x[U+0],M=x[U+1],A=x[U+2];C[V++]=D,C[V++]=M,C[V++]=M,C[V++]=A,C[V++]=A,C[V++]=D}}else{g=p.version;for(let x=0,U=0;x<S;x+=3){let V=x+0,D=x+1,M=x+2;C[U++]=V,C[U++]=D,C[U++]=D,C[U++]=M,C[U++]=M,C[U++]=V}}b.version=g;let w=r.get(m);w&&e.remove(w),r.set(m,b)}function u(m){let _=r.get(m);if(_){let p=m.index;p!==null&&_.version<p.version&&d(m)}else d(m);return r.get(m)}function f(){for(let m in s){let _=s[m].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function Om(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),t.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let _=0;for(let p=0;p<f;p++)_+=u[p];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Bm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Pe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function zm(i,e,t){let n=new WeakMap,s=new at;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let V=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",V)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],E=0;f===!0&&(E=1),m===!0&&(E=2),_===!0&&(E=3);let b=o.attributes.position.count*E,C=1;b>e.maxTextureSize&&(C=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let w=new Float32Array(b*C*4*d),x=new As(w,b,C,d);x.type=gn,x.needsUpdate=!0;let U=E*4;for(let D=0;D<d;D++){let M=p[D],A=g[D],N=S[D],R=b*C*4*D;for(let k=0;k<M.count;k++){let H=k*U;f===!0&&(s.fromBufferAttribute(M,k),w[R+H+0]=s.x,w[R+H+1]=s.y,w[R+H+2]=s.z,w[R+H+3]=0),m===!0&&(s.fromBufferAttribute(A,k),w[R+H+4]=s.x,w[R+H+5]=s.y,w[R+H+6]=s.z,w[R+H+7]=0),_===!0&&(s.fromBufferAttribute(N,k),w[R+H+8]=s.x,w[R+H+9]=s.y,w[R+H+10]=s.z,w[R+H+11]=N.itemSize===4?s.w:1)}}u={count:d,texture:x,size:new Ee(b,C)},n.set(o,u),o.addEventListener("dispose",V)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function km(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Hm={[Xs]:"LINEAR_TONE_MAPPING",[qs]:"REINHARD_TONE_MAPPING",[$s]:"CINEON_TONE_MAPPING",[Ai]:"ACES_FILMIC_TONE_MAPPING",[Js]:"AGX_TONE_MAPPING",[Zs]:"NEUTRAL_TONE_MAPPING",[Ys]:"CUSTOM_TONE_MAPPING"};function Gm(i,e,t,n,s,r){let a=new vt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ht;h.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ct([0,2,0,0,2,0],2));let d=new ts({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new Qe(h,d),f=new Ui(-1,1,1,-1,0,1),m=null,_=null,p=!1,g,S=null,E=[],b=!1;this.setSize=function(C,w){a.setSize(C,w),o!==null&&o.setSize(C,w),l!==null&&l.setSize(C,w);for(let x=0;x<E.length;x++){let U=E[x];U.setSize&&U.setSize(C,w)}},this.setEffects=function(C){E=C,b=E.length>0&&E[0].isRenderPass===!0;let w=a.width,x=a.height;E.length>0&&o===null&&(o=new vt(w,x,{type:Pt,depthBuffer:!1,stencilBuffer:!1}),l=new vt(w,x,{type:Pt,depthBuffer:!1,stencilBuffer:!1}));let U=s===!0&&E.some(V=>V.needsDepthTexture===!0);U!==(a.depthTexture!==null)&&(U===!0&&c===null&&(c=new kn(w,x),r===!0&&(c.format=Vn,c.type=Ri)),a.dispose(),a.depthTexture=U?c:null,a.resolveDepthBuffer=U,a.storeMultisampledDepthBuffer=U);for(let V=0;V<E.length;V++){let D=E[V];D.setSize&&D.setSize(w,x),U&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(C,w){if(p||C.toneMapping===An&&E.length===0)return!1;if(S=w,w!==null){let x=w.width,U=w.height;(a.width!==x||a.height!==U)&&this.setSize(x,U)}return b===!1&&C.setRenderTarget(a),g=C.toneMapping,C.toneMapping=An,!0},this.hasRenderPass=function(){return b},this.end=function(C,w){C.toneMapping=g,p=!0;let x=a,U=o;for(let V=0;V<E.length;V++){let D=E[V];D.enabled!==!1&&(D.render(C,U,x,w),D.needsSwap!==!1&&(x=U,U=U===o?l:o))}if(m!==C.outputColorSpace||_!==C.toneMapping){m=C.outputColorSpace,_=C.toneMapping,d.defines={},ke.getTransfer(m)===qe&&(d.defines.SRGB_TRANSFER="");let V=Hm[_];V&&(d.defines[V]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,C.setRenderTarget(S),C.render(u,f),S=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var ou=new Rt,lu=new kn(1,1),cu=new Fs(1),hu=new As,uu=new sa,du=new Ls,kh=[],Hh=[],Gh=new Float32Array(16),Vh=new Float32Array(9),Wh=new Float32Array(4);function us(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=kh[s];if(r===void 0&&(r=new Float32Array(s),kh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function yt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Mt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ho(i,e){let t=Hh[e];t===void 0&&(t=new Int32Array(e),Hh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Vm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Wm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;i.uniform2fv(this.addr,e),Mt(t,e)}}function Xm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(yt(t,e))return;i.uniform3fv(this.addr,e),Mt(t,e)}}function qm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;i.uniform4fv(this.addr,e),Mt(t,e)}}function $m(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Mt(t,e)}else{if(yt(t,n))return;Wh.set(n),i.uniformMatrix2fv(this.addr,!1,Wh),Mt(t,n)}}function Ym(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Mt(t,e)}else{if(yt(t,n))return;Vh.set(n),i.uniformMatrix3fv(this.addr,!1,Vh),Mt(t,n)}}function Jm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Mt(t,e)}else{if(yt(t,n))return;Gh.set(n),i.uniformMatrix4fv(this.addr,!1,Gh),Mt(t,n)}}function Zm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Km(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;i.uniform2iv(this.addr,e),Mt(t,e)}}function jm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yt(t,e))return;i.uniform3iv(this.addr,e),Mt(t,e)}}function Qm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;i.uniform4iv(this.addr,e),Mt(t,e)}}function eg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function tg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;i.uniform2uiv(this.addr,e),Mt(t,e)}}function ng(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yt(t,e))return;i.uniform3uiv(this.addr,e),Mt(t,e)}}function ig(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;i.uniform4uiv(this.addr,e),Mt(t,e)}}function uo(i){return i.version===0&&(i.compareFunction=Tl,i.needsUpdate=!0),i}function sg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=uo(lu):r=ou,t.setTexture2D(e||r,s)}function rg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||uu,s)}function ag(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=uo(cu):r=du,t.setTextureCube(e||r,s)}function og(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||hu,s)}function lg(i){switch(i){case 5126:return Vm;case 35664:return Wm;case 35665:return Xm;case 35666:return qm;case 35674:return $m;case 35675:return Ym;case 35676:return Jm;case 5124:case 35670:return Zm;case 35667:case 35671:return Km;case 35668:case 35672:return jm;case 35669:case 35673:return Qm;case 5125:return eg;case 36294:return tg;case 36295:return ng;case 36296:return ig;case 35678:case 36198:case 36298:case 36306:case 35682:return sg;case 35679:case 36299:case 36307:return rg;case 35680:case 36300:case 36308:case 36293:return ag;case 36289:case 36303:case 36311:case 36292:return og}}function cg(i,e){i.uniform1fv(this.addr,e)}function hg(i,e){let t=us(e,this.size,2);i.uniform2fv(this.addr,t)}function ug(i,e){let t=us(e,this.size,3);i.uniform3fv(this.addr,t)}function dg(i,e){let t=us(e,this.size,4);i.uniform4fv(this.addr,t)}function fg(i,e){let t=us(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function pg(i,e){let t=us(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function mg(i,e){let t=us(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function gg(i,e){i.uniform1iv(this.addr,e)}function _g(i,e){i.uniform2iv(this.addr,e)}function xg(i,e){i.uniform3iv(this.addr,e)}function vg(i,e){i.uniform4iv(this.addr,e)}function yg(i,e){i.uniform1uiv(this.addr,e)}function Mg(i,e){i.uniform2uiv(this.addr,e)}function Sg(i,e){i.uniform3uiv(this.addr,e)}function bg(i,e){i.uniform4uiv(this.addr,e)}function Ug(i,e,t){let n=this.cache,s=e.length,r=ho(t,s);yt(n,r)||(i.uniform1iv(this.addr,r),Mt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=uo(lu):a=ou;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Tg(i,e,t){let n=this.cache,s=e.length,r=ho(t,s);yt(n,r)||(i.uniform1iv(this.addr,r),Mt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||uu,r[a])}function Eg(i,e,t){let n=this.cache,s=e.length,r=ho(t,s);yt(n,r)||(i.uniform1iv(this.addr,r),Mt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=uo(cu):a=du;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Ag(i,e,t){let n=this.cache,s=e.length,r=ho(t,s);yt(n,r)||(i.uniform1iv(this.addr,r),Mt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||hu,r[a])}function wg(i){switch(i){case 5126:return cg;case 35664:return hg;case 35665:return ug;case 35666:return dg;case 35674:return fg;case 35675:return pg;case 35676:return mg;case 5124:case 35670:return gg;case 35667:case 35671:return _g;case 35668:case 35672:return xg;case 35669:case 35673:return vg;case 5125:return yg;case 36294:return Mg;case 36295:return Sg;case 36296:return bg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ug;case 35679:case 36299:case 36307:return Tg;case 35680:case 36300:case 36308:case 36293:return Eg;case 36289:case 36303:case 36311:case 36292:return Ag}}var kl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=lg(t.type)}},Hl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=wg(t.type)}},Gl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Bl=/(\w+)(\])?(\[|\.)?/g;function Xh(i,e){i.seq.push(e),i.map[e.id]=e}function Rg(i,e,t){let n=i.name,s=n.length;for(Bl.lastIndex=0;;){let r=Bl.exec(n),a=Bl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Xh(t,c===void 0?new kl(o,i,e):new Hl(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Gl(o),Xh(t,d)),t=d}}}var hs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Rg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function qh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Cg=37297,Pg=0;function Ig(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var $h=new De;function Dg(i){ke._getMatrix($h,ke.workingColorSpace,i);let e=`mat3( ${$h.elements.map(t=>t.toFixed(4))} )`;switch(ke.getTransfer(i)){case Ts:return[e,"LinearTransferOETF"];case qe:return[e,"sRGBTransferOETF"];default:return Ce("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Yh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Ig(i.getShaderSource(e),o)}else return r}function Lg(i,e){let t=Dg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ng={[Xs]:"Linear",[qs]:"Reinhard",[$s]:"Cineon",[Ai]:"ACESFilmic",[Js]:"AgX",[Zs]:"Neutral",[Ys]:"Custom"};function Fg(i,e){let t=Ng[e];return t===void 0?(Ce("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var oo=new B;function Og(){ke.getLuminanceCoefficients(oo);let i=oo.x.toFixed(4),e=oo.y.toFixed(4),t=oo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(or).join(`
`)}function zg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function kg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function or(i){return i!==""}function Jh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Zh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Hg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vl(i){return i.replace(Hg,Gg)}function Gg(i,e){let t=ze[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Vl(t)}var Vg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kh(i){return i.replace(Vg,Wg)}function Wg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function jh(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Xg={[Ti]:"SHADOWMAP_TYPE_PCF",[as]:"SHADOWMAP_TYPE_VSM"};function qg(i){return Xg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $g={[ls]:"ENVMAP_MODE_REFRACTION"};function Yg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":$g[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Jg={[ml]:"ENVMAP_BLENDING_MULTIPLY",[gh]:"ENVMAP_BLENDING_MIX",[_h]:"ENVMAP_BLENDING_ADD"};function Zg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Jg[i.combine]||"ENVMAP_BLENDING_NONE"}function Kg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=qg(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Yg(t),d=Zg(t),u=Bg(t),f=zg(r),m=s.createProgram(),_,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(or).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(or).join(`
`),p.length>0&&(p+=`
`)):(_=[jh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(or).join(`
`),p=[jh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==An?"#define TONE_MAPPING":"",t.toneMapping!==An?ze.tonemapping_pars_fragment:"",t.toneMapping!==An?Fg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ze.colorspace_pars_fragment,Lg("linearToOutputTexel",t.outputColorSpace),Og(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(or).join(`
`)),a=Vl(a),a=Jh(a,t),a=Zh(a,t),o=Vl(o),o=Jh(o,t),o=Zh(o,t),a=Kh(a),o=Kh(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",t.glslVersion===El?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===El?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=g+_+a,E=g+p+o,b=qh(s,s.VERTEX_SHADER,S),C=qh(s,s.FRAGMENT_SHADER,E);s.attachShader(m,b),s.attachShader(m,C),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function w(D){if(i.debug.checkShaderErrors){let M=s.getProgramInfoLog(m)||"",A=s.getShaderInfoLog(b)||"",N=s.getShaderInfoLog(C)||"",R=M.trim(),k=A.trim(),H=N.trim(),F=!0,Q=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,b,C);else{let W=Yh(s,b,"vertex"),K=Yh(s,C,"fragment");Pe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+R+`
`+W+`
`+K)}else R!==""?Ce("WebGLProgram: Program Info Log:",R):(k===""||H==="")&&(Q=!1);Q&&(D.diagnostics={runnable:F,programLog:R,vertexShader:{log:k,prefix:_},fragmentShader:{log:H,prefix:p}})}s.deleteShader(b),s.deleteShader(C),x=new hs(s,m),U=kg(s,m)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let U;this.getAttributes=function(){return U===void 0&&w(this),U};let V=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return V===!1&&(V=s.getProgramParameter(m,Cg)),V},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Pg++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=C,this}var jg=0,Wl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Xl(e),t.set(e,n)),n}},Xl=class{constructor(e){this.id=jg++,this.code=e,this.usedTimes=0}};function Qg(i){return i===ui||i===ir||i===sr}function e0(i,e,t,n,s,r){let a=new ws,o=new Wl,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,U,V,D,M,A){let N=D.fog,R=M.geometry,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?D.environment:null,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,F=e.get(x.envMap||k,H),Q=u[x.type],W=n.precision;x.precision!==null&&(W=n.getMaxPrecision(x.precision),W!==x.precision&&Ce("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead."));let K=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,ee=K!==void 0?K.length:0,xe=0;R.morphAttributes.position!==void 0&&(xe=1),R.morphAttributes.normal!==void 0&&(xe=2),R.morphAttributes.color!==void 0&&(xe=3);let Ie,Y,pe,ve;if(Q){let de=Rn[Q];Ie=de.vertexShader,Y=de.fragmentShader}else{Ie=x.vertexShader,Y=x.fragmentShader;let de=o.getVertexShaderStage(x),Je=o.getFragmentShaderStage(x);o.update(x,de,Je),pe=de.id,ve=Je.id}let Ae=i.getRenderTarget(),me=i.state.buffers.depth.getReversed(),Fe=M.isInstancedMesh===!0,ft=M.isBatchedMesh===!0,Re=!!x.map,Ye=!!x.matcap,Ze=!!F,He=Ze&&F.isPMREMTexture===!0,Et=!!x.aoMap,gt=!!x.lightMap,Wt=!!x.bumpMap&&x.wireframe===!1,ot=!!x.normalMap,xn=!!x.displacementMap,St=!!x.emissiveMap,en=!!x.metalnessMap,tn=!!x.roughnessMap,nn=x.anisotropy>0,L=x.clearcoat>0,sn=x.diffuseRoughness>0,nt=x.dispersion>0,it=x.retroreflectivity>0,ue=x.iridescence>0,_t=x.sheen>0,we=x.transmission>0,Le=nn&&!!x.anisotropyMap,T=L&&!!x.clearcoatMap,v=L&&!!x.clearcoatNormalMap,z=L&&!!x.clearcoatRoughnessMap,te=sn&&!!x.diffuseRoughnessMap,j=ue&&!!x.iridescenceMap,se=ue&&!!x.iridescenceThicknessMap,ce=_t&&!!x.sheenColorMap,$=_t&&!!x.sheenRoughnessMap,J=!!x.specularMap,ae=!!x.specularColorMap,P=!!x.specularIntensityMap,Z=we&&!!x.transmissionMap,q=we&&!!x.thicknessMap,oe=!!x.gradientMap,ie=!!x.alphaMap,re=x.alphaTest>0,be=!!x.alphaHash,Be=!!x.extensions,ne=An;x.toneMapped&&(Ae===null||Ae.isXRRenderTarget===!0)&&(ne=i.toneMapping);let Ue=He?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Oe={shaderID:Q,shaderType:x.type,shaderName:x.name,vertexShader:Ie,fragmentShader:Y,defines:x.defines,customVertexShaderID:pe,customFragmentShaderID:ve,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:ft,batchingColor:ft&&M._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&M.instanceColor!==null,instancingMorph:Fe&&M.morphTexture!==null,outputColorSpace:Ae===null?i.outputColorSpace:Ae.isXRRenderTarget===!0?Ae.texture.colorSpace:ke.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Re,matcap:Ye,envMap:Ze,envMapMode:Ze&&F.mapping,envMapPMREM:He,envMapMaxLod:He?Ue.length-1:null,envMapSize:He?Ue[0].width:null,aoMap:Et,lightMap:gt,bumpMap:Wt,normalMap:ot,displacementMap:xn,emissiveMap:St,normalMapObjectSpace:ot&&x.normalMapType===yh,normalMapTangentSpace:ot&&x.normalMapType===ro,packedNormalMap:ot&&x.normalMapType===ro&&Qg(x.normalMap.format),metalnessMap:en,roughnessMap:tn,anisotropy:nn,anisotropyMap:Le,clearcoat:L,clearcoatMap:T,clearcoatNormalMap:v,clearcoatRoughnessMap:z,diffuseRoughness:sn,diffuseRoughnessMap:te,dispersion:nt,retroreflection:it,iridescence:ue,iridescenceMap:j,iridescenceThicknessMap:se,sheen:_t,sheenColorMap:ce,sheenRoughnessMap:$,specularMap:J,specularColorMap:ae,specularIntensityMap:P,transmission:we,transmissionMap:Z,thicknessMap:q,gradientMap:oe,opaque:x.transparent===!1&&x.blending===os&&x.alphaToCoverage===!1,alphaMap:ie,alphaTest:re,alphaHash:be,combine:x.combine,mapUv:Re&&f(x.map.channel),aoMapUv:Et&&f(x.aoMap.channel),lightMapUv:gt&&f(x.lightMap.channel),bumpMapUv:Wt&&f(x.bumpMap.channel),normalMapUv:ot&&f(x.normalMap.channel),displacementMapUv:xn&&f(x.displacementMap.channel),emissiveMapUv:St&&f(x.emissiveMap.channel),metalnessMapUv:en&&f(x.metalnessMap.channel),roughnessMapUv:tn&&f(x.roughnessMap.channel),anisotropyMapUv:Le&&f(x.anisotropyMap.channel),clearcoatMapUv:T&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:se&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:$&&f(x.sheenRoughnessMap.channel),specularMapUv:J&&f(x.specularMap.channel),specularColorMapUv:ae&&f(x.specularColorMap.channel),specularIntensityMapUv:P&&f(x.specularIntensityMap.channel),transmissionMapUv:Z&&f(x.transmissionMap.channel),thicknessMapUv:q&&f(x.thicknessMap.channel),alphaMapUv:ie&&f(x.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(ot||nn),vertexNormals:!!R.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:M.isPoints===!0&&!!R.attributes.uv&&(Re||ie),fog:!!N,useFog:x.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||R.attributes.normal===void 0&&ot===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:me,skinning:M.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:xe,numSunLights:U.sun.length,numDirLights:U.directional.length,numPointLights:U.point.length,numSpotLights:U.spot.length,numSpotLightMaps:U.spotLightMap.length,numRectAreaLights:U.rectArea.length,numHemiLights:U.hemi.length,numSunLightShadows:U.sunShadowMap.length,numDirLightShadows:U.directionalShadowMap.length,numPointLightShadows:U.pointShadowMap.length,numSpotLightShadows:U.spotShadowMap.length,numSpotLightShadowsWithMaps:U.numSpotLightShadowsWithMaps,numLightProbes:U.numLightProbes,numLightProbeGrids:A.filter(de=>de.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&V.length>0,shadowMapType:i.shadowMap.type,toneMapping:ne,decodeVideoTexture:Re&&x.map.isVideoTexture===!0&&ke.getTransfer(x.map.colorSpace)===qe,decodeVideoTextureEmissive:St&&x.emissiveMap.isVideoTexture===!0&&ke.getTransfer(x.emissiveMap.colorSpace)===qe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Vt,flipSided:x.side===Gt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Be&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&x.extensions.multiDraw===!0||ft)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Oe.vertexUv1s=l.has(1),Oe.vertexUv2s=l.has(2),Oe.vertexUv3s=l.has(3),l.clear(),Oe}function _(x){let U=[];if(x.shaderID?U.push(x.shaderID):(U.push(x.customVertexShaderID),U.push(x.customFragmentShaderID)),x.defines!==void 0)for(let V in x.defines)U.push(V),U.push(x.defines[V]);return x.isRawShaderMaterial===!1&&(p(U,x),g(U,x),U.push(i.outputColorSpace)),U.push(x.customProgramCacheKey),U.join()}function p(x,U){x.push(U.precision),x.push(U.outputColorSpace),x.push(U.envMapMode),x.push(U.envMapPMREM),x.push(U.envMapMaxLod),x.push(U.envMapSize),x.push(U.mapUv),x.push(U.alphaMapUv),x.push(U.lightMapUv),x.push(U.aoMapUv),x.push(U.bumpMapUv),x.push(U.normalMapUv),x.push(U.displacementMapUv),x.push(U.emissiveMapUv),x.push(U.metalnessMapUv),x.push(U.roughnessMapUv),x.push(U.anisotropyMapUv),x.push(U.clearcoatMapUv),x.push(U.clearcoatNormalMapUv),x.push(U.clearcoatRoughnessMapUv),x.push(U.diffuseRoughnessMapUv),x.push(U.iridescenceMapUv),x.push(U.iridescenceThicknessMapUv),x.push(U.sheenColorMapUv),x.push(U.sheenRoughnessMapUv),x.push(U.specularMapUv),x.push(U.specularColorMapUv),x.push(U.specularIntensityMapUv),x.push(U.transmissionMapUv),x.push(U.thicknessMapUv),x.push(U.combine),x.push(U.fogExp2),x.push(U.sizeAttenuation),x.push(U.morphTargetsCount),x.push(U.numSunLights),x.push(U.numDirLights),x.push(U.numPointLights),x.push(U.numSpotLights),x.push(U.numSpotLightMaps),x.push(U.numHemiLights),x.push(U.numRectAreaLights),x.push(U.numSunLightShadows),x.push(U.numDirLightShadows),x.push(U.numPointLightShadows),x.push(U.numSpotLightShadows),x.push(U.numSpotLightShadowsWithMaps),x.push(U.numLightProbes),x.push(U.numLightProbeGrids),x.push(U.shadowMapType),x.push(U.toneMapping),x.push(U.numClippingPlanes),x.push(U.numClipIntersection),x.push(U.depthPacking)}function g(x,U){a.disableAll(),U.instancing&&a.enable(0),U.instancingColor&&a.enable(1),U.instancingMorph&&a.enable(2),U.matcap&&a.enable(3),U.envMap&&a.enable(4),U.normalMapObjectSpace&&a.enable(5),U.normalMapTangentSpace&&a.enable(6),U.clearcoat&&a.enable(7),U.iridescence&&a.enable(8),U.alphaTest&&a.enable(9),U.vertexColors&&a.enable(10),U.vertexAlphas&&a.enable(11),U.vertexUv1s&&a.enable(12),U.vertexUv2s&&a.enable(13),U.vertexUv3s&&a.enable(14),U.vertexTangents&&a.enable(15),U.anisotropy&&a.enable(16),U.alphaHash&&a.enable(17),U.batching&&a.enable(18),U.dispersion&&a.enable(19),U.retroreflection&&a.enable(24),U.diffuseRoughness&&a.enable(25),U.batchingColor&&a.enable(20),U.gradientMap&&a.enable(21),U.packedNormalMap&&a.enable(22),U.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),U.fog&&a.enable(0),U.useFog&&a.enable(1),U.flatShading&&a.enable(2),U.logarithmicDepthBuffer&&a.enable(3),U.reversedDepthBuffer&&a.enable(4),U.skinning&&a.enable(5),U.morphTargets&&a.enable(6),U.morphNormals&&a.enable(7),U.morphColors&&a.enable(8),U.premultipliedAlpha&&a.enable(9),U.shadowMapEnabled&&a.enable(10),U.doubleSided&&a.enable(11),U.flipSided&&a.enable(12),U.useDepthPacking&&a.enable(13),U.dithering&&a.enable(14),U.transmission&&a.enable(15),U.sheen&&a.enable(16),U.opaque&&a.enable(17),U.pointsUvs&&a.enable(18),U.decodeVideoTexture&&a.enable(19),U.decodeVideoTextureEmissive&&a.enable(20),U.alphaToCoverage&&a.enable(21),U.numLightProbeGrids>0&&a.enable(22),U.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function S(x){let U=u[x.type],V;if(U){let D=Rn[U];V=Xn.clone(D.uniforms)}else V=x.uniforms;return V}function E(x,U){let V=h.get(U);return V!==void 0?++V.usedTimes:(V=new Kg(i,U,x,s),c.push(V),h.set(U,V)),V}function b(x){if(--x.usedTimes===0){let U=c.indexOf(x);c[U]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function C(x){o.remove(x)}function w(){o.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:S,acquireProgram:E,releaseProgram:b,releaseShaderCache:C,programs:c,dispose:w}}function t0(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function n0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Qh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function eu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,m,_,p,g){let S=i[e];return S===void 0?(S={id:u.id,object:u,geometry:f,material:m,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:p,group:g},i[e]=S):(S.id=u.id,S.object=u,S.geometry=f,S.material=m,S.materialVariant=a(u),S.groupOrder=_,S.renderOrder=u.renderOrder,S.z=p,S.group=g),e++,S}function l(u,f,m,_,p,g,S){S.reversedDepth===!0&&(p=-p);let E=o(u,f,m,_,p,g);m.transmission>0?n.push(E):m.transparent===!0?s.push(E):t.push(E)}function c(u,f,m,_,p,g){let S=o(u,f,m,_,p,g);m.transmission>0?n.unshift(S):m.transparent===!0?s.unshift(S):t.unshift(S)}function h(u,f){t.length>1&&t.sort(u||n0),n.length>1&&n.sort(f||Qh),s.length>1&&s.sort(f||Qh)}function d(){for(let u=e,f=i.length;u<f;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function i0(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new eu,i.set(n,[a])):s>=r.length?(a=new eu,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function s0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new B,color:new Te};break;case"SpotLight":t={position:new B,direction:new B,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Te,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":t={color:new Te,position:new B,halfWidth:new B,halfHeight:new B};break}return i[e.id]=t,t}}}function r0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var a0=0;function o0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function l0(i){let e=new s0,t=r0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new B);let s=new B,r=new tt,a=new tt;function o(c){let h=0,d=0,u=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let f=0,m=0,_=0,p=0,g=0,S=0,E=0,b=0,C=0,w=0,x=0,U=0,V=0,D=0;c.sort(o0);for(let A=0,N=c.length;A<N;A++){let R=c[A],k=R.color,H=R.intensity,F=R.distance,Q=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===ui?Q=R.shadow.map.texture:Q=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=k.r*H,d+=k.g*H,u+=k.b*H;else if(R.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(R.sh.coefficients[W],H);D++}else if(R.isSunLight){let W=e.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let K=R.shadow,ee=t.get(R);ee.shadowIntensity=K.intensity,ee.shadowBias=K.bias,ee.shadowNormalBias=K.normalBias,ee.shadowRadius=K.radius,ee.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[m]=ee,n.sunShadowMap[m]=Q;let xe=K.getViewportCount();for(let Ie=0;Ie<xe;Ie++)n.sunShadowMatrix[_+Ie]=K.getMatrix(Ie),n.sunShadowCascade[_+Ie]=K._cascadeData[Ie];_+=xe,m++}n.sun[f]=W,f++}else if(R.isDirectionalLight){let W=e.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let K=R.shadow,ee=t.get(R);ee.shadowIntensity=K.intensity,ee.shadowBias=K.bias,ee.shadowNormalBias=K.normalBias,ee.shadowRadius=K.radius,ee.shadowMapSize=K.mapSize,n.directionalShadow[p]=ee,n.directionalShadowMap[p]=Q,n.directionalShadowMatrix[p]=R.shadow.matrix,C++}n.directional[p]=W,p++}else if(R.isSpotLight){let W=e.get(R);W.position.setFromMatrixPosition(R.matrixWorld),W.color.copy(k).multiplyScalar(H),W.distance=F,W.coneCos=Math.cos(R.angle),W.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),W.decay=R.decay,n.spot[S]=W;let K=R.shadow;if(R.map&&(n.spotLightMap[U]=R.map,U++,K.updateMatrices(R),R.castShadow&&V++),n.spotLightMatrix[S]=K.matrix,R.castShadow){let ee=t.get(R);ee.shadowIntensity=K.intensity,ee.shadowBias=K.bias,ee.shadowNormalBias=K.normalBias,ee.shadowRadius=K.radius,ee.shadowMapSize=K.mapSize,n.spotShadow[S]=ee,n.spotShadowMap[S]=Q,x++}S++}else if(R.isRectAreaLight){let W=e.get(R);W.color.copy(k).multiplyScalar(H),W.halfWidth.set(R.width*.5,0,0),W.halfHeight.set(0,R.height*.5,0),n.rectArea[E]=W,E++}else if(R.isPointLight){let W=e.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),W.distance=R.distance,W.decay=R.decay,R.castShadow){let K=R.shadow,ee=t.get(R);ee.shadowIntensity=K.intensity,ee.shadowBias=K.bias,ee.shadowNormalBias=K.normalBias,ee.shadowRadius=K.radius,ee.shadowMapSize=K.mapSize,ee.shadowCameraNear=K.camera.near,ee.shadowCameraFar=K.camera.far,n.pointShadow[g]=ee,n.pointShadowMap[g]=Q,n.pointShadowMatrix[g]=R.shadow.matrix,w++}n.point[g]=W,g++}else if(R.isHemisphereLight){let W=e.get(R);W.skyColor.copy(R.color).multiplyScalar(H),W.groundColor.copy(R.groundColor).multiplyScalar(H),n.hemi[b]=W,b++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=fe.LTC_FLOAT_1,n.rectAreaLTC2=fe.LTC_FLOAT_2):(n.rectAreaLTC1=fe.LTC_HALF_1,n.rectAreaLTC2=fe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let M=n.hash;(M.sunLength!==f||M.directionalLength!==p||M.pointLength!==g||M.spotLength!==S||M.rectAreaLength!==E||M.hemiLength!==b||M.numSunShadows!==m||M.numDirectionalShadows!==C||M.numPointShadows!==w||M.numSpotShadows!==x||M.numSpotMaps!==U||M.numLightProbes!==D)&&(n.sun.length=f,n.directional.length=p,n.spot.length=S,n.rectArea.length=E,n.point.length=g,n.hemi.length=b,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+U-V,n.spotLightMap.length=U,n.numSpotLightShadowsWithMaps=V,n.numLightProbes=D,M.sunLength=f,M.directionalLength=p,M.pointLength=g,M.spotLength=S,M.rectAreaLength=E,M.hemiLength=b,M.numSunShadows=m,M.numDirectionalShadows=C,M.numPointShadows=w,M.numSpotShadows=x,M.numSpotMaps=U,M.numLightProbes=D,n.version=a0++)}function l(c,h){let d=0,u=0,f=0,m=0,_=0,p=0,g=h.matrixWorldInverse;for(let S=0,E=c.length;S<E;S++){let b=c[S];if(b.isSunLight){let C=n.sun[d];C.direction.setFromMatrixPosition(b.matrixWorld),C.direction.transformDirection(g),d++}else if(b.isDirectionalLight){let C=n.directional[u];C.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),u++}else if(b.isSpotLight){let C=n.spot[m];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(g),C.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),m++}else if(b.isRectAreaLight){let C=n.rectArea[_];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),C.halfWidth.set(b.width*.5,0,0),C.halfHeight.set(0,b.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),_++}else if(b.isPointLight){let C=n.point[f];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(g),f++}else if(b.isHemisphereLight){let C=n.hemi[p];C.direction.setFromMatrixPosition(b.matrixWorld),C.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:n}}function tu(i){let e=new l0(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function c0(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new tu(i),e.set(s,[o])):r>=a.length?(o=new tu(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var h0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,u0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,d0=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],f0=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],nu=new tt,ar=new B,zl=new B;function p0(i,e,t){let n=new ri,s=new Ee,r=new Ee,a=new at,o=new oa,l=new ns,c={},h=t.maxTextureSize,d={[hi]:Gt,[Gt]:hi,[Vt]:Vt},u=new dt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:h0,fragmentShader:u0}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new Ht;m.setAttribute("position",new Zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Qe(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ti;let g=this.type;this.render=function(w,x,U){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===Kc&&(Ce("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ti);let V=i.getRenderTarget(),D=i.getActiveCubeFace(),M=i.getActiveMipmapLevel(),A=i.state;A.setBlending(Hn),A.buffers.depth.getReversed()===!0?A.buffers.color.setClear(0,0,0,0):A.buffers.color.setClear(1,1,1,1),A.buffers.depth.setTest(!0),A.setScissorTest(!1);let N=g!==this.type;N&&x.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(k=>k.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,k=w.length;R<k;R++){let H=w[R],F=H.shadow;if(F===void 0){Ce("WebGLShadowMap:",H,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let Q=F.getFrameExtents();s.multiply(Q),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,F.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=W,F.map===null||N===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===as){if(H.isPointLight){Ce("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new vt(s.x,s.y,{format:ui,type:Pt,minFilter:wt,magFilter:wt,generateMipmaps:!1}),F.map.texture.name=H.name+".shadowMap",F.map.depthTexture=new kn(s.x,s.y,gn),F.map.depthTexture.name=H.name+".shadowMapDepth",F.map.depthTexture.format=On,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=ut,F.map.depthTexture.magFilter=ut}else H.isPointLight?(F.map=new lr(s.x),F.map.depthTexture=new Fs(s.x,mn)):(F.map=new vt(s.x,s.y),F.map.depthTexture=new kn(s.x,s.y,mn)),F.map.depthTexture.name=H.name+".shadowMap",F.map.depthTexture.format=On,this.type===Ti?(F.map.depthTexture.compareFunction=W?Ul:bl,F.map.depthTexture.minFilter=wt,F.map.depthTexture.magFilter=wt):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=ut,F.map.depthTexture.magFilter=ut);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let K=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();H.isPointLight!==!0&&F.updateMatrices(H,U);let ee=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:U.layers;for(let xe=0;xe<K;xe++){let Ie=F.getCamera(xe);if(H.isPointLight){let Y=F.camera,pe=F.matrix,ve=H.distance||Y.far;ve!==Y.far&&(Y.far=ve,Y.updateProjectionMatrix()),ar.setFromMatrixPosition(H.matrixWorld),Y.position.copy(ar),zl.copy(Y.position),zl.add(d0[xe]),Y.up.copy(f0[xe]),Y.lookAt(zl),Y.updateMatrixWorld(),pe.makeTranslation(-ar.x,-ar.y,-ar.z),nu.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),F._frustum.setFromProjectionMatrix(nu,Y.coordinateSystem,Y.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,xe),i.clear();else{xe===0&&(i.setRenderTarget(F.map),i.clear());let Y=F.getViewport(xe);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),A.viewport(a)}n=F.getFrustum(xe),b(x,U,Ie,H,ee,this.type)}F.isPointLightShadow!==!0&&this.type===as&&S(F,U),F.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(V,D,M)};function S(w,x){let U=e.update(_);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new vt(s.x,s.y,{format:ui,type:Pt}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(x,null,U,u,_,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(x,null,U,f,_,null)}function E(w,x,U,V){let D=null,M=U.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(M!==void 0)D=M;else if(D=U.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let A=D.uuid,N=x.uuid,R=c[A];R===void 0&&(R={},c[A]=R);let k=R[N];k===void 0&&(k=D.clone(),R[N]=k,x.addEventListener("dispose",C)),D=k}if(D.visible=x.visible,D.wireframe=x.wireframe,V===as?D.side=x.shadowSide!==null?x.shadowSide:x.side:D.side=x.shadowSide!==null?x.shadowSide:d[x.side],D.alphaMap=x.alphaMap,D.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,D.map=x.map,D.clipShadows=x.clipShadows,D.clippingPlanes=x.clippingPlanes,D.clipIntersection=x.clipIntersection,D.displacementMap=x.displacementMap,D.displacementScale=x.displacementScale,D.displacementBias=x.displacementBias,D.wireframeLinewidth=x.wireframeLinewidth,D.linewidth=x.linewidth,U.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let A=i.properties.get(D);A.light=U}return D}function b(w,x,U,V,D,M){if(w.visible===!1)return;if(w.layers.test(D)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===as)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,w.matrixWorld);let R=e.update(w),k=w.material;if(Array.isArray(k)){let H=R.groups;for(let F=0,Q=H.length;F<Q;F++){let W=H[F],K=k[W.materialIndex];if(K&&K.visible){let ee=E(w,K,V,M);w.onBeforeShadow(i,w,x,U,R,ee,W),i.renderBufferDirect(U,null,R,ee,w,W),w.onAfterShadow(i,w,x,U,R,ee,W)}}}else if(k.visible){let H=E(w,k,V,M);w.onBeforeShadow(i,w,x,U,R,H,null),i.renderBufferDirect(U,null,R,H,w,null),w.onAfterShadow(i,w,x,U,R,H,null)}}let N=w.children;for(let R=0,k=N.length;R<k;R++)b(N[R],x,U,V,D,M)}function C(w){w.target.removeEventListener("dispose",C);for(let U in c){let V=c[U],D=w.target.uuid;D in V&&(V[D].dispose(),delete V[D])}}}function m0(i,e){function t(){let P=!1,Z=new at,q=null,oe=new at(0,0,0,0);return{setMask:function(ie){q!==ie&&!P&&(i.colorMask(ie,ie,ie,ie),q=ie)},setLocked:function(ie){P=ie},setClear:function(ie,re,be,Be,ne){ne===!0&&(ie*=Be,re*=Be,be*=Be),Z.set(ie,re,be,Be),oe.equals(Z)===!1&&(i.clearColor(ie,re,be,Be),oe.copy(Z))},reset:function(){P=!1,q=null,oe.set(-1,0,0,0)}}}function n(){let P=!1,Z=!1,q=null,oe=null,ie=null;return{setReversed:function(re){if(Z!==re){let be=e.get("EXT_clip_control");re?be.clipControlEXT(be.LOWER_LEFT_EXT,be.ZERO_TO_ONE_EXT):be.clipControlEXT(be.LOWER_LEFT_EXT,be.NEGATIVE_ONE_TO_ONE_EXT),Z=re;let Be=ie;ie=null,this.setClear(Be)}},getReversed:function(){return Z},setTest:function(re){re?me(i.DEPTH_TEST):Fe(i.DEPTH_TEST)},setMask:function(re){q!==re&&!P&&(i.depthMask(re),q=re)},setFunc:function(re){if(Z&&(re=Ph[re]),oe!==re){switch(re){case Xr:i.depthFunc(i.NEVER);break;case qr:i.depthFunc(i.ALWAYS);break;case $r:i.depthFunc(i.LESS);break;case Ji:i.depthFunc(i.LEQUAL);break;case Yr:i.depthFunc(i.EQUAL);break;case Jr:i.depthFunc(i.GEQUAL);break;case Zr:i.depthFunc(i.GREATER);break;case Kr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}oe=re}},setLocked:function(re){P=re},setClear:function(re){ie!==re&&(ie=re,Z&&(re=1-re),i.clearDepth(re))},reset:function(){P=!1,q=null,oe=null,ie=null,Z=!1}}}function s(){let P=!1,Z=null,q=null,oe=null,ie=null,re=null,be=null,Be=null,ne=null;return{setTest:function(Ue){P||(Ue?me(i.STENCIL_TEST):Fe(i.STENCIL_TEST))},setMask:function(Ue){Z!==Ue&&!P&&(i.stencilMask(Ue),Z=Ue)},setFunc:function(Ue,Oe,de){(q!==Ue||oe!==Oe||ie!==de)&&(i.stencilFunc(Ue,Oe,de),q=Ue,oe=Oe,ie=de)},setOp:function(Ue,Oe,de){(re!==Ue||be!==Oe||Be!==de)&&(i.stencilOp(Ue,Oe,de),re=Ue,be=Oe,Be=de)},setLocked:function(Ue){P=Ue},setClear:function(Ue){ne!==Ue&&(i.clearStencil(Ue),ne=Ue)},reset:function(){P=!1,Z=null,q=null,oe=null,ie=null,re=null,be=null,Be=null,ne=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,m=[],_=null,p=!1,g=null,S=null,E=null,b=null,C=null,w=null,x=null,U=new Te(0,0,0),V=0,D=!1,M=null,A=null,N=null,R=null,k=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,Q=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(W)[1]),F=Q>=1):W.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),F=Q>=2);let K=null,ee={},xe=i.getParameter(i.SCISSOR_BOX),Ie=i.getParameter(i.VIEWPORT),Y=new at().fromArray(xe),pe=new at().fromArray(Ie);function ve(P,Z,q,oe){let ie=new Uint8Array(4),re=i.createTexture();i.bindTexture(P,re),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let be=0;be<q;be++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,oe,0,i.RGBA,i.UNSIGNED_BYTE,ie):i.texImage2D(Z+be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ie);return re}let Ae={};Ae[i.TEXTURE_2D]=ve(i.TEXTURE_2D,i.TEXTURE_2D,1),Ae[i.TEXTURE_CUBE_MAP]=ve(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[i.TEXTURE_2D_ARRAY]=ve(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ae[i.TEXTURE_3D]=ve(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),me(i.DEPTH_TEST),a.setFunc(Ji),Wt(!1),ot(hl),me(i.CULL_FACE),Et(Hn);function me(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function Fe(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function ft(P,Z){return u[P]!==Z?(i.bindFramebuffer(P,Z),u[P]=Z,P===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Z),P===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Z),!0):!1}function Re(P,Z){let q=m,oe=!1;if(P){q=f.get(Z),q===void 0&&(q=[],f.set(Z,q));let ie=P.textures;if(q.length!==ie.length||q[0]!==i.COLOR_ATTACHMENT0){for(let re=0,be=ie.length;re<be;re++)q[re]=i.COLOR_ATTACHMENT0+re;q.length=ie.length,oe=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,oe=!0);oe&&i.drawBuffers(q)}function Ye(P){return _!==P?(i.useProgram(P),_=P,!0):!1}let Ze={[Ei]:i.FUNC_ADD,[Qc]:i.FUNC_SUBTRACT,[eh]:i.FUNC_REVERSE_SUBTRACT};Ze[th]=i.MIN,Ze[nh]=i.MAX;let He={[ih]:i.ZERO,[sh]:i.ONE,[rh]:i.SRC_COLOR,[fl]:i.SRC_ALPHA,[uh]:i.SRC_ALPHA_SATURATE,[ch]:i.DST_COLOR,[oh]:i.DST_ALPHA,[ah]:i.ONE_MINUS_SRC_COLOR,[pl]:i.ONE_MINUS_SRC_ALPHA,[hh]:i.ONE_MINUS_DST_COLOR,[lh]:i.ONE_MINUS_DST_ALPHA,[dh]:i.CONSTANT_COLOR,[fh]:i.ONE_MINUS_CONSTANT_COLOR,[ph]:i.CONSTANT_ALPHA,[mh]:i.ONE_MINUS_CONSTANT_ALPHA};function Et(P,Z,q,oe,ie,re,be,Be,ne,Ue){if(P===Hn){p===!0&&(Fe(i.BLEND),p=!1);return}if(p===!1&&(me(i.BLEND),p=!0),P!==jc){if(P!==g||Ue!==D){if((S!==Ei||C!==Ei)&&(i.blendEquation(i.FUNC_ADD),S=Ei,C=Ei),Ue)switch(P){case os:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case En:i.blendFunc(i.ONE,i.ONE);break;case ul:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case dl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Pe("WebGLState: Invalid blending: ",P);break}else switch(P){case os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case En:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ul:Pe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dl:Pe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Pe("WebGLState: Invalid blending: ",P);break}E=null,b=null,w=null,x=null,U.set(0,0,0),V=0,g=P,D=Ue}return}ie=ie||Z,re=re||q,be=be||oe,(Z!==S||ie!==C)&&(i.blendEquationSeparate(Ze[Z],Ze[ie]),S=Z,C=ie),(q!==E||oe!==b||re!==w||be!==x)&&(i.blendFuncSeparate(He[q],He[oe],He[re],He[be]),E=q,b=oe,w=re,x=be),(Be.equals(U)===!1||ne!==V)&&(i.blendColor(Be.r,Be.g,Be.b,ne),U.copy(Be),V=ne),g=P,D=!1}function gt(P,Z){P.side===Vt?Fe(i.CULL_FACE):me(i.CULL_FACE);let q=P.side===Gt;Z&&(q=!q),Wt(q),P.blending===os&&P.transparent===!1?Et(Hn):Et(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let oe=P.stencilWrite;o.setTest(oe),oe&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),St(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?me(i.SAMPLE_ALPHA_TO_COVERAGE):Fe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Wt(P){M!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),M=P)}function ot(P){P!==Jc?(me(i.CULL_FACE),P!==A&&(P===hl?i.cullFace(i.BACK):P===Zc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Fe(i.CULL_FACE),A=P}function xn(P){P!==N&&(F&&i.lineWidth(P),N=P)}function St(P,Z,q){P?(me(i.POLYGON_OFFSET_FILL),(R!==Z||k!==q)&&(R=Z,k=q,a.getReversed()&&(Z=-Z,q=-q),i.polygonOffset(Z,q))):Fe(i.POLYGON_OFFSET_FILL)}function en(P){P?me(i.SCISSOR_TEST):Fe(i.SCISSOR_TEST)}function tn(P){P===void 0&&(P=i.TEXTURE0+H-1),K!==P&&(i.activeTexture(P),K=P)}function nn(P,Z,q){q===void 0&&(K===null?q=i.TEXTURE0+H-1:q=K);let oe=ee[q];oe===void 0&&(oe={type:void 0,texture:void 0},ee[q]=oe),(oe.type!==P||oe.texture!==Z)&&(K!==q&&(i.activeTexture(q),K=q),i.bindTexture(P,Z||Ae[P]),oe.type=P,oe.texture=Z)}function L(){let P=ee[K];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function sn(){try{i.compressedTexImage2D(...arguments)}catch(P){Pe("WebGLState:",P)}}function nt(){try{i.compressedTexImage3D(...arguments)}catch(P){Pe("WebGLState:",P)}}function it(){try{i.texSubImage2D(...arguments)}catch(P){Pe("WebGLState:",P)}}function ue(){try{i.texSubImage3D(...arguments)}catch(P){Pe("WebGLState:",P)}}function _t(){try{i.compressedTexSubImage2D(...arguments)}catch(P){Pe("WebGLState:",P)}}function we(){try{i.compressedTexSubImage3D(...arguments)}catch(P){Pe("WebGLState:",P)}}function Le(){try{i.texStorage2D(...arguments)}catch(P){Pe("WebGLState:",P)}}function T(){try{i.texStorage3D(...arguments)}catch(P){Pe("WebGLState:",P)}}function v(){try{i.texImage2D(...arguments)}catch(P){Pe("WebGLState:",P)}}function z(){try{i.texImage3D(...arguments)}catch(P){Pe("WebGLState:",P)}}function te(P){return d[P]!==void 0?d[P]:i.getParameter(P)}function j(P,Z){d[P]!==Z&&(i.pixelStorei(P,Z),d[P]=Z)}function se(P){Y.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),Y.copy(P))}function ce(P){pe.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),pe.copy(P))}function $(P,Z){let q=c.get(Z);q===void 0&&(q=new WeakMap,c.set(Z,q));let oe=q.get(P);oe===void 0&&(oe=i.getUniformBlockIndex(Z,P.name),i.uniformBlockBinding(Z,oe,oe),q.set(P,oe))}function J(P,Z,q){let ie=c.get(Z).get(P);l[ie]!==q&&(i.bindBufferBase(i.UNIFORM_BUFFER,ie,q),l[ie]=q)}function ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},K=null,ee={},u={},l={},f=new WeakMap,m=[],_=null,p=!1,g=null,S=null,E=null,b=null,C=null,w=null,x=null,U=new Te(0,0,0),V=0,D=!1,M=null,A=null,N=null,R=null,k=null,Y.set(0,0,i.canvas.width,i.canvas.height),pe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:me,disable:Fe,bindFramebuffer:ft,drawBuffers:Re,useProgram:Ye,setBlending:Et,setMaterial:gt,setFlipSided:Wt,setCullFace:ot,setLineWidth:xn,setPolygonOffset:St,setScissorTest:en,activeTexture:tn,bindTexture:nn,unbindTexture:L,compressedTexImage2D:sn,compressedTexImage3D:nt,texImage2D:v,texImage3D:z,pixelStorei:j,getParameter:te,updateUBOMapping:$,uniformBlockBinding:J,texStorage2D:Le,texStorage3D:T,texSubImage2D:it,texSubImage3D:ue,compressedTexSubImage2D:_t,compressedTexSubImage3D:we,scissor:se,viewport:ce,reset:ae}}function g0(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ee,h=new WeakMap,d=new Set,u,f=new WeakMap,m=new Set,_=new FinalizationRegistry(T=>m.delete(T)),p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,v){return p?new OffscreenCanvas(T,v):Es("canvas")}function S(T,v,z){let te=1,j=Le(T);if((j.width>z||j.height>z)&&(te=z/Math.max(j.width,j.height)),te<1)if(typeof HTMLImageElement!="undefined"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&T instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&T instanceof ImageBitmap||typeof VideoFrame!="undefined"&&T instanceof VideoFrame){let se=Math.floor(te*j.width),ce=Math.floor(te*j.height);u===void 0&&(u=g(se,ce));let $=v?g(se,ce):u;return $.width=se,$.height=ce,$.getContext("2d").drawImage(T,0,0,se,ce),Ce("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+se+"x"+ce+")."),$}else return"data"in T&&Ce("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),T;return T}function E(T){return T.generateMipmaps}function b(T){i.generateMipmap(T)}function C(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(T,v,z,te,j,se=!1){if(T!==null){if(i[T]!==void 0)return i[T];Ce("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ce;te&&(ce=e.get("EXT_texture_norm16"),ce||Ce("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=v;if(v===i.RED&&(z===i.FLOAT&&($=i.R32F),z===i.HALF_FLOAT&&($=i.R16F),z===i.UNSIGNED_BYTE&&($=i.R8),z===i.UNSIGNED_SHORT&&ce&&($=ce.R16_EXT),z===i.SHORT&&ce&&($=ce.R16_SNORM_EXT)),v===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.R8UI),z===i.UNSIGNED_SHORT&&($=i.R16UI),z===i.UNSIGNED_INT&&($=i.R32UI),z===i.BYTE&&($=i.R8I),z===i.SHORT&&($=i.R16I),z===i.INT&&($=i.R32I)),v===i.RG&&(z===i.FLOAT&&($=i.RG32F),z===i.HALF_FLOAT&&($=i.RG16F),z===i.UNSIGNED_BYTE&&($=i.RG8),z===i.UNSIGNED_SHORT&&ce&&($=ce.RG16_EXT),z===i.SHORT&&ce&&($=ce.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.RG8UI),z===i.UNSIGNED_SHORT&&($=i.RG16UI),z===i.UNSIGNED_INT&&($=i.RG32UI),z===i.BYTE&&($=i.RG8I),z===i.SHORT&&($=i.RG16I),z===i.INT&&($=i.RG32I)),v===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.RGB8UI),z===i.UNSIGNED_SHORT&&($=i.RGB16UI),z===i.UNSIGNED_INT&&($=i.RGB32UI),z===i.BYTE&&($=i.RGB8I),z===i.SHORT&&($=i.RGB16I),z===i.INT&&($=i.RGB32I)),v===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.RGBA8UI),z===i.UNSIGNED_SHORT&&($=i.RGBA16UI),z===i.UNSIGNED_INT&&($=i.RGBA32UI),z===i.BYTE&&($=i.RGBA8I),z===i.SHORT&&($=i.RGBA16I),z===i.INT&&($=i.RGBA32I)),v===i.RGB&&(z===i.UNSIGNED_SHORT&&ce&&($=ce.RGB16_EXT),z===i.SHORT&&ce&&($=ce.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),v===i.RGBA){let J=se?Ts:ke.getTransfer(j);z===i.FLOAT&&($=i.RGBA32F),z===i.HALF_FLOAT&&($=i.RGBA16F),z===i.UNSIGNED_BYTE&&($=J===qe?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&ce&&($=ce.RGBA16_EXT),z===i.SHORT&&ce&&($=ce.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function x(T,v){let z;return T?v===null||v===mn||v===Ri?z=i.DEPTH24_STENCIL8:v===gn?z=i.DEPTH32F_STENCIL8:v===cs&&(z=i.DEPTH24_STENCIL8,Ce("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===mn||v===Ri?z=i.DEPTH_COMPONENT24:v===gn?z=i.DEPTH_COMPONENT32F:v===cs&&(z=i.DEPTH_COMPONENT16),z}function U(T,v){return E(T)===!0||T.isFramebufferTexture&&T.minFilter!==ut&&T.minFilter!==wt?Math.log2(Math.max(v.width,v.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?v.mipmaps.length:1}function V(T){let v=new WeakRef(T);n.get(T).__ref=v,m.add(v),_.register(T,v,v)}function D(T){let v=n.get(T).__ref;v!==void 0&&(m.delete(v),_.unregister(v))}function M(T){N(T.target)}function A(T){R(T.target)}function N(T){T.removeEventListener("dispose",M),D(T),H(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&d.delete(T)}function R(T){T.removeEventListener("dispose",A),D(T),Q(T)}function k(){for(let T of m){let v=T.deref();v!==void 0&&(v.isRenderTarget===!0?R(v):N(v))}m.clear(),d.clear()}function H(T){let v=n.get(T);if(v.__webglInit===void 0)return;let z=T.source,te=f.get(z);if(te){let j=te[v.__cacheKey];j.usedTimes--,j.usedTimes===0&&F(T),Object.keys(te).length===0&&f.delete(z)}n.remove(T)}function F(T){let v=n.get(T);i.deleteTexture(v.__webglTexture);let z=T.source,te=f.get(z);delete te[v.__cacheKey],a.memory.textures--}function Q(T){let v=n.get(T);v.__depthDisposeCallback&&v.__depthDisposeCallback();let z=T.depthTexture;if(z&&z.renderTarget===T&&N(z),T.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(v.__webglFramebuffer[j]))for(let se=0;se<v.__webglFramebuffer[j].length;se++)i.deleteFramebuffer(v.__webglFramebuffer[j][se]);else i.deleteFramebuffer(v.__webglFramebuffer[j]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[j])}else{if(Array.isArray(v.__webglFramebuffer))for(let j=0;j<v.__webglFramebuffer.length;j++)i.deleteFramebuffer(v.__webglFramebuffer[j]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let j=0;j<v.__webglColorRenderbuffer.length;j++)v.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[j]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let te=T.textures;for(let j=0,se=te.length;j<se;j++){let ce=n.get(te[j]);ce.__webglTexture&&(i.deleteTexture(ce.__webglTexture),a.memory.textures--),n.remove(te[j])}n.remove(T)}let W=0;function K(){W=0}function ee(){return W}function xe(T){W=T}function Ie(){let T=W;return T>=s.maxTextures&&Ce("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,T}function Y(T){let v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.mipmapsAutoUpdate),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function pe(T,v){let z=n.get(T);if(T.isVideoTexture&&_t(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&z.__version!==T.version){let te=T.image;if(te===null)Ce("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)Ce("WebGLRenderer: Texture marked for update but image is incomplete");else{gt(z,T,v);return}}else T.isExternalTexture&&(z.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+v)}function ve(T,v){let z=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version){gt(z,T,v);return}else T.isExternalTexture&&(z.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+v)}function Ae(T,v){let z=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version){gt(z,T,v);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+v)}function me(T,v){let z=n.get(T);if(T.version>0&&z.__version!==T.version){Wt(z,T,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+v)}let Fe={[jr]:i.REPEAT,[Sn]:i.CLAMP_TO_EDGE,[Qr]:i.MIRRORED_REPEAT},ft={[ut]:i.NEAREST,[xh]:i.NEAREST_MIPMAP_NEAREST,[Ks]:i.NEAREST_MIPMAP_LINEAR,[wt]:i.LINEAR,[Sa]:i.LINEAR_MIPMAP_NEAREST,[Gn]:i.LINEAR_MIPMAP_LINEAR},Re={[Sh]:i.NEVER,[Tl]:i.ALWAYS,[bh]:i.LESS,[bl]:i.LEQUAL,[Uh]:i.EQUAL,[Ul]:i.GEQUAL,[Th]:i.GREATER,[Eh]:i.NOTEQUAL};function Ye(T,v){if(v.type===gn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===wt||v.magFilter===Sa||v.magFilter===Ks||v.magFilter===Gn||v.minFilter===wt||v.minFilter===Sa||v.minFilter===Ks||v.minFilter===Gn)&&Ce("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,Fe[v.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,Fe[v.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,Fe[v.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,ft[v.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,ft[v.minFilter]),v.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Re[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===ut||v.minFilter!==Ks&&v.minFilter!==Gn||v.type===gn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Ze(T,v){let z=!1;T.__webglInit===void 0&&(T.__webglInit=!0,v.addEventListener("dispose",M),V(v));let te=v.source,j=f.get(te);j===void 0&&(j={},f.set(te,j));let se=Y(v);if(se!==T.__cacheKey){j[se]===void 0&&(j[se]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),j[se].usedTimes++;let ce=j[T.__cacheKey];ce!==void 0&&(j[T.__cacheKey].usedTimes--,ce.usedTimes===0&&F(v)),T.__cacheKey=se,T.__webglTexture=j[se].texture}return z}function He(T,v,z){return Math.floor(Math.floor(T/z)/v)}function Et(T,v,z,te){let se=T.updateRanges;if(se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,z,te,v.data);else{se.sort((P,Z)=>P.start-Z.start);let ce=0;for(let P=1;P<se.length;P++){let Z=se[ce],q=se[P],oe=Z.start+Z.count,ie=He(q.start,v.width,4),re=He(Z.start,v.width,4);q.start<=oe+1&&ie===re&&He(q.start+q.count-1,v.width,4)===ie?Z.count=Math.max(Z.count,q.start+q.count-Z.start):(++ce,se[ce]=q)}se.length=ce+1;let $=t.getParameter(i.UNPACK_ROW_LENGTH),J=t.getParameter(i.UNPACK_SKIP_PIXELS),ae=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let P=0,Z=se.length;P<Z;P++){let q=se[P],oe=Math.floor(q.start/4),ie=Math.ceil(q.count/4),re=oe%v.width,be=Math.floor(oe/v.width),Be=ie,ne=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,re),t.pixelStorei(i.UNPACK_SKIP_ROWS,be),t.texSubImage2D(i.TEXTURE_2D,0,re,be,Be,ne,z,te,v.data)}T.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,$),t.pixelStorei(i.UNPACK_SKIP_PIXELS,J),t.pixelStorei(i.UNPACK_SKIP_ROWS,ae)}}function gt(T,v,z){let te=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(te=i.TEXTURE_3D);let j=Ze(T,v),se=v.source;t.bindTexture(te,T.__webglTexture,i.TEXTURE0+z);let ce=n.get(se);if(se.version!==ce.__version||j===!0){if(t.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap!="undefined"&&v.image instanceof ImageBitmap)===!1){let ne=ke.getPrimaries(ke.workingColorSpace),Ue=v.colorSpace===Wn?null:ke.getPrimaries(v.colorSpace),Oe=v.colorSpace===Wn||ne===Ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let J=S(v.image,!1,s.maxTextureSize);J=we(v,J);let ae=r.convert(v.format,v.colorSpace),P=r.convert(v.type),Z=w(v.internalFormat,ae,P,v.normalized,v.colorSpace,v.isVideoTexture);Ye(te,v);let q,oe=v.mipmaps,ie=v.isVideoTexture!==!0,re=ce.__version===void 0||j===!0,be=se.dataReady,Be=U(v,J);if(v.isDepthTexture)Z=x(v.format===Vn,v.type),re&&(ie?t.texStorage2D(i.TEXTURE_2D,1,Z,J.width,J.height):t.texImage2D(i.TEXTURE_2D,0,Z,J.width,J.height,0,ae,P,null));else if(v.isDataTexture)if(oe.length>0){ie&&re&&t.texStorage2D(i.TEXTURE_2D,Be,Z,oe[0].width,oe[0].height);for(let ne=0,Ue=oe.length;ne<Ue;ne++)q=oe[ne],ie?be&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,q.width,q.height,ae,P,q.data):t.texImage2D(i.TEXTURE_2D,ne,Z,q.width,q.height,0,ae,P,q.data);v.generateMipmaps=!1}else ie?(re&&t.texStorage2D(i.TEXTURE_2D,Be,Z,J.width,J.height),be&&Et(v,J,ae,P)):t.texImage2D(i.TEXTURE_2D,0,Z,J.width,J.height,0,ae,P,J.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){ie&&re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,Z,oe[0].width,oe[0].height,J.depth);for(let ne=0,Ue=oe.length;ne<Ue;ne++)if(q=oe[ne],v.format!==_n)if(ae!==null)if(ie){if(be)if(v.layerUpdates.size>0){let Oe=Il(q.width,q.height,v.format,v.type);for(let de of v.layerUpdates){let Je=q.data.subarray(de*Oe/q.data.BYTES_PER_ELEMENT,(de+1)*Oe/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,de,q.width,q.height,1,ae,Je)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,q.width,q.height,J.depth,ae,q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,Z,q.width,q.height,J.depth,0,q.data,0,0);else Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ie?be&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,q.width,q.height,J.depth,ae,P,q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,Z,q.width,q.height,J.depth,0,ae,P,q.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{ie&&re&&t.texStorage2D(i.TEXTURE_2D,Be,Z,oe[0].width,oe[0].height);for(let ne=0,Ue=oe.length;ne<Ue;ne++)q=oe[ne],v.format!==_n?ae!==null?ie?be&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,q.width,q.height,ae,q.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,Z,q.width,q.height,0,q.data):Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?be&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,q.width,q.height,ae,P,q.data):t.texImage2D(i.TEXTURE_2D,ne,Z,q.width,q.height,0,ae,P,q.data)}else if(v.isDataArrayTexture)if(ie){if(re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,Z,J.width,J.height,J.depth),be)if(v.layerUpdates.size>0){let ne=Il(J.width,J.height,v.format,v.type);for(let Ue of v.layerUpdates){let Oe=J.data.subarray(Ue*ne/J.data.BYTES_PER_ELEMENT,(Ue+1)*ne/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ue,J.width,J.height,1,ae,P,Oe)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ae,P,J.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Z,J.width,J.height,J.depth,0,ae,P,J.data);else if(v.isData3DTexture)ie?(re&&t.texStorage3D(i.TEXTURE_3D,Be,Z,J.width,J.height,J.depth),be&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ae,P,J.data)):t.texImage3D(i.TEXTURE_3D,0,Z,J.width,J.height,J.depth,0,ae,P,J.data);else if(v.isFramebufferTexture){if(re)if(ie)t.texStorage2D(i.TEXTURE_2D,Be,Z,J.width,J.height);else{let ne=J.width,Ue=J.height;for(let Oe=0;Oe<Be;Oe++)t.texImage2D(i.TEXTURE_2D,Oe,Z,ne,Ue,0,ae,P,null),ne>>=1,Ue>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in i){let ne=i.canvas;if(ne.hasAttribute("layoutsubtree")||ne.setAttribute("layoutsubtree","true"),J.parentNode!==ne){ne.appendChild(J),d.add(v),ne.onpaint=Ue=>{let Oe=Ue.changedElements;for(let de of d)Oe.includes(de.image)&&(de.needsUpdate=!0)},ne.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,J);else{let Oe=i.RGBA,de=i.RGBA,Je=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Oe,de,Je,J)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(oe.length>0){if(ie&&re){let ne=Le(oe[0]);t.texStorage2D(i.TEXTURE_2D,Be,Z,ne.width,ne.height)}for(let ne=0,Ue=oe.length;ne<Ue;ne++)q=oe[ne],ie?be&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,ae,P,q):t.texImage2D(i.TEXTURE_2D,ne,Z,ae,P,q);v.generateMipmaps=!1}else if(ie){if(re){let ne=Le(J);t.texStorage2D(i.TEXTURE_2D,Be,Z,ne.width,ne.height)}be&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ae,P,J)}else t.texImage2D(i.TEXTURE_2D,0,Z,ae,P,J);E(v)&&v.mipmapsAutoUpdate===!0&&b(te),ce.__version=se.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function Wt(T,v,z){if(v.image.length!==6)return;let te=Ze(T,v),j=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+z);let se=n.get(j);if(j.version!==se.__version||te===!0){t.activeTexture(i.TEXTURE0+z);let ce=ke.getPrimaries(ke.workingColorSpace),$=v.colorSpace===Wn?null:ke.getPrimaries(v.colorSpace),J=v.colorSpace===Wn||ce===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ae=v.isCompressedTexture||v.image[0].isCompressedTexture,P=v.image[0]&&v.image[0].isDataTexture,Z=[];for(let de=0;de<6;de++)!ae&&!P?Z[de]=S(v.image[de],!0,s.maxCubemapSize):Z[de]=P?v.image[de].image:v.image[de],Z[de]=we(v,Z[de]);let q=Z[0],oe=r.convert(v.format,v.colorSpace),ie=r.convert(v.type),re=w(v.internalFormat,oe,ie,v.normalized,v.colorSpace),be=v.isVideoTexture!==!0,Be=se.__version===void 0||te===!0,ne=j.dataReady,Ue=U(v,q);Ye(i.TEXTURE_CUBE_MAP,v);let Oe;if(v.isDepthTexture){if(re=x(v.format===Vn,v.type),Be)if(be)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,re,q.width,q.height);else for(let de=0;de<6;de++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,re,q.width,q.height,0,oe,ie,null)}else if(ae){be&&Be&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,re,q.width,q.height);for(let de=0;de<6;de++){Oe=Z[de].mipmaps;for(let Je=0;Je<Oe.length;Je++){let bt=Oe[Je];v.format!==_n?oe!==null?be?ne&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Je,0,0,bt.width,bt.height,oe,bt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Je,re,bt.width,bt.height,0,bt.data):Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):be?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Je,0,0,bt.width,bt.height,oe,ie,bt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Je,re,bt.width,bt.height,0,oe,ie,bt.data)}}}else{if(Oe=v.mipmaps,be&&Be){Oe.length>0&&Ue++;let de=Le(Z[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,re,de.width,de.height)}for(let de=0;de<6;de++)if(P){be?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Z[de].width,Z[de].height,oe,ie,Z[de].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,re,Z[de].width,Z[de].height,0,oe,ie,Z[de].data);for(let Je=0;Je<Oe.length;Je++){let qn=Oe[Je].image[de].image;be?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Je+1,0,0,qn.width,qn.height,oe,ie,qn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Je+1,re,qn.width,qn.height,0,oe,ie,qn.data)}}else{be?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,oe,ie,Z[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,re,oe,ie,Z[de]);for(let Je=0;Je<Oe.length;Je++){let bt=Oe[Je];be?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Je+1,0,0,oe,ie,bt.image[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Je+1,re,oe,ie,bt.image[de])}}}E(v)&&v.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),se.__version=j.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function ot(T,v,z,te,j,se){let ce=r.convert(z.format,z.colorSpace),$=r.convert(z.type),J=w(z.internalFormat,ce,$,z.normalized,z.colorSpace),ae=n.get(v),P=n.get(z);if(P.__renderTarget=v,!ae.__hasExternalTextures){let Z=Math.max(1,v.width>>se),q=Math.max(1,v.height>>se);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,se,J,Z,q,v.depth,0,ce,$,null):t.texImage2D(j,se,J,Z,q,0,ce,$,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),ue(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,j,P.__webglTexture,0,it(v)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,j,P.__webglTexture,se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function xn(T,v,z){if(i.bindRenderbuffer(i.RENDERBUFFER,T),v.depthBuffer){let te=v.depthTexture,j=te&&te.isDepthTexture?te.type:null,se=x(v.stencilBuffer,j),ce=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ue(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,it(v),se,v.width,v.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,it(v),se,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,se,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,T)}else{let te=v.textures;for(let j=0;j<te.length;j++){let se=te[j],ce=r.convert(se.format,se.colorSpace),$=r.convert(se.type),J=w(se.internalFormat,ce,$,se.normalized,se.colorSpace);ue(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,it(v),J,v.width,v.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,it(v),J,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,J,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function St(T,v,z){let te=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(v.depthTexture);j.__renderTarget=v;let se=te?v.depthTexture.image[0]:v.depthTexture.image;(!j.__webglTexture||se.width!==v.width||se.height!==v.height)&&(se.width=v.width,se.height=v.height,v.depthTexture.needsUpdate=!0),te?me(v.depthTexture,0):pe(v.depthTexture,0);let ce=j.__webglTexture,$=it(v),J=te?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,ae=v.depthTexture.format===Vn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===On)ue(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,J,ce,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,ae,J,ce,0);else if(v.depthTexture.format===Vn)ue(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,J,ce,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,ae,J,ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function en(T){let v=n.get(T),z=T.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==T.depthTexture){let te=T.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),te){let j=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,te.removeEventListener("dispose",j)};te.addEventListener("dispose",j),v.__depthDisposeCallback=j}v.__boundDepthTexture=te}if(T.depthTexture&&!v.__autoAllocateDepthBuffer)if(z)for(let te=0;te<6;te++)St(v.__webglFramebuffer[te],T,te);else T.texture.mipmaps.length>0?St(v.__webglFramebuffer[0],T,0):St(v.__webglFramebuffer,T,0);else if(z){v.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[te]),v.__webglDepthbuffer[te]===void 0)v.__webglDepthbuffer[te]=i.createRenderbuffer(),xn(v.__webglDepthbuffer[te],T,!1);else{let j=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=v.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,se)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),xn(v.__webglDepthbuffer,T,!1);else{let j=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,se)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function tn(T,v,z){let te=n.get(T);v!==void 0&&ot(te.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&en(T)}function nn(T){let v=T.texture,z=n.get(T),te=n.get(v);T.addEventListener("dispose",A),V(T);let j=T.textures,se=T.isWebGLCubeRenderTarget===!0,ce=j.length>1;if(ce||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=v.version,a.memory.textures++),se){z.__webglFramebuffer=[];for(let $=0;$<6;$++)if(v.mipmaps.length>0){z.__webglFramebuffer[$]=[];for(let J=0;J<v.mipmaps.length;J++)z.__webglFramebuffer[$][J]=i.createFramebuffer()}else z.__webglFramebuffer[$]=i.createFramebuffer()}else{if(v.mipmaps.length>0){z.__webglFramebuffer=[];for(let $=0;$<v.mipmaps.length;$++)z.__webglFramebuffer[$]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(ce)for(let $=0,J=j.length;$<J;$++){let ae=n.get(j[$]);ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&ue(T)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let $=0;$<j.length;$++){let J=j[$];z.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[$]);let ae=r.convert(J.format,J.colorSpace),P=r.convert(J.type),Z=w(J.internalFormat,ae,P,J.normalized,J.colorSpace,T.isXRRenderTarget===!0),q=it(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,Z,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,z.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),xn(z.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(se){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),Ye(i.TEXTURE_CUBE_MAP,v);for(let $=0;$<6;$++)if(v.mipmaps.length>0)for(let J=0;J<v.mipmaps.length;J++)ot(z.__webglFramebuffer[$][J],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,J);else ot(z.__webglFramebuffer[$],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);E(v)?b(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(ce){for(let $=0,J=j.length;$<J;$++){let ae=j[$],P=n.get(ae),Z=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Z=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Z,P.__webglTexture),Ye(Z,ae),ot(z.__webglFramebuffer,T,ae,i.COLOR_ATTACHMENT0+$,Z,0),E(ae)&&b(Z)}t.unbindTexture()}else{let $=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&($=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture($,te.__webglTexture),Ye($,v),v.mipmaps.length>0)for(let J=0;J<v.mipmaps.length;J++)ot(z.__webglFramebuffer[J],T,v,i.COLOR_ATTACHMENT0,$,J);else ot(z.__webglFramebuffer,T,v,i.COLOR_ATTACHMENT0,$,0);E(v)?b($):v.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&en(T)}function L(T){let v=T.textures;for(let z=0,te=v.length;z<te;z++){let j=v[z];if(E(j)&&j.mipmapsAutoUpdate===!0){let se=C(T),ce=n.get(j).__webglTexture;t.bindTexture(se,ce),b(se),t.unbindTexture()}}}let sn=[];function nt(T){if(T.samples>0){if(ue(T)===!1){let v=T.textures,z=T.width,te=T.height,j=i.COLOR_BUFFER_BIT,se=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=n.get(T),$=v.length>1;if($)for(let ae=0;ae<v.length;ae++)t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let ae=0;ae<v.length;ae++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ce.__webglColorRenderbuffer[ae]);let P=n.get(v[ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,P,0)}i.blitFramebuffer(0,0,z,te,0,0,z,te,j,i.NEAREST),l===!0&&(sn.length=0,sn.push(i.COLOR_ATTACHMENT0+ae),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&sn.push(se),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,sn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let ae=0;ae<v.length;ae++){t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,ce.__webglColorRenderbuffer[ae]);let P=n.get(v[ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,P,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let v=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function it(T){return Math.min(s.maxSamples,T.samples)}function ue(T){let v=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function _t(T){let v=a.render.frame;h.get(T)!==v&&(h.set(T,v),T.update())}function we(T,v){let z=T.colorSpace,te=T.format,j=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||z!==Us&&z!==Wn&&(ke.getTransfer(z)===qe?(te!==_n||j!==qt)&&Ce("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Pe("WebGLTextures: Unsupported texture color space:",z)),v}function Le(T){return typeof HTMLImageElement!="undefined"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame!="undefined"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=Ie,this.resetTextureUnits=K,this.getTextureUnits=ee,this.setTextureUnits=xe,this.setTexture2D=pe,this.setTexture2DArray=ve,this.setTexture3D=Ae,this.setTextureCube=me,this.rebindTextures=tn,this.setupRenderTarget=nn,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=nt,this.setupDepthRenderbuffer=en,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=ue,this.dispose=k}function _0(i,e){function t(n,s=Wn){let r,a=ke.getTransfer(s);if(n===qt)return i.UNSIGNED_BYTE;if(n===Ua)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ta)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===_l)return i.BYTE;if(n===xl)return i.SHORT;if(n===cs)return i.UNSIGNED_SHORT;if(n===ba)return i.INT;if(n===mn)return i.UNSIGNED_INT;if(n===gn)return i.FLOAT;if(n===Pt)return i.HALF_FLOAT;if(n===Ml)return i.ALPHA;if(n===Sl)return i.RGB;if(n===_n)return i.RGBA;if(n===On)return i.DEPTH_COMPONENT;if(n===Vn)return i.DEPTH_STENCIL;if(n===js)return i.RED;if(n===Ea)return i.RED_INTEGER;if(n===ui)return i.RG;if(n===Aa)return i.RG_INTEGER;if(n===wa)return i.RGBA_INTEGER;if(n===Qs||n===er||n===tr||n===nr)if(a===qe)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Qs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Qs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===er)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===tr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===nr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ra||n===Ca||n===Pa||n===Ia)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ra)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ca)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Pa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ia)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Da||n===La||n===Na||n===Fa||n===Oa||n===ir||n===Ba)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Da||n===La)return a===qe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Na)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Fa)return r.COMPRESSED_R11_EAC;if(n===Oa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ir)return r.COMPRESSED_RG11_EAC;if(n===Ba)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===za||n===ka||n===Ha||n===Ga||n===Va||n===Wa||n===Xa||n===qa||n===$a||n===Ya||n===Ja||n===Za||n===Ka||n===ja)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===za)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ka)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ha)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ga)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Va)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wa)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xa)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qa)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$a)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ya)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ja)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Za)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ka)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ja)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Qa||n===eo||n===to)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Qa)return a===qe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===eo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===to)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===no||n===io||n===sr||n===so)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===no)return r.COMPRESSED_RED_RGTC1_EXT;if(n===io)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===sr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===so)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ri?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var x0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,v0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,ql=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Os(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new dt({vertexShader:x0,fragmentShader:v0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Qe(new Xt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$l=class extends Un{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,m=null,_=typeof XRWebGLBinding!="undefined",p=new ql,g={},S=t.getContextAttributes(),E=null,b=null,C=[],w=[],x=new Ee,U=null,V=null,D=new Ot;D.viewport=new at;let M=new Ot;M.viewport=new at;let A=[D,M],N=new xa,R=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let pe=C[Y];return pe===void 0&&(pe=new Qi,C[Y]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(Y){let pe=C[Y];return pe===void 0&&(pe=new Qi,C[Y]=pe),pe.getGripSpace()},this.getHand=function(Y){let pe=C[Y];return pe===void 0&&(pe=new Qi,C[Y]=pe),pe.getHandSpace()};function H(Y){let pe=w.indexOf(Y.inputSource);if(pe===-1)return;let ve=C[pe];ve!==void 0&&(ve.update(Y.inputSource,Y.frame,c||a),ve.dispatchEvent({type:Y.type,data:Y.inputSource}))}function F(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",Q);for(let Y=0;Y<C.length;Y++){let pe=w[Y];pe!==null&&(w[Y]=null,C[Y].disconnect(pe))}R=null,k=null,p.reset();for(let Y in g)delete g[Y];if(e.setRenderTarget(E),f=null,u=null,d=null,s=null,b=null,Ie.stop(),n.isPresenting=!1,e.setPixelRatio(U),e.setSize(x.width,x.height,!1),V!==null){let Y=V.camera;Y.fov=V.fov,Y.zoom=V.zoom,Y.updateProjectionMatrix(),V=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Ce("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&Ce("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",F),s.addEventListener("inputsourceschange",Q),S.xrCompatible!==!0&&await t.makeXRCompatible(),U=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,Ae=null,me=null;S.depth&&(me=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=S.stencil?Vn:On,Ae=S.stencil?Ri:mn);let Fe={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Fe),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new vt(u.textureWidth,u.textureHeight,{format:_n,type:qt,depthTexture:new kn(u.textureWidth,u.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ve={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ve),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new vt(f.framebufferWidth,f.framebufferHeight,{format:_n,type:qt,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ie.setContext(s),Ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Q(Y){for(let pe=0;pe<Y.removed.length;pe++){let ve=Y.removed[pe],Ae=w.indexOf(ve);Ae>=0&&(w[Ae]=null,C[Ae].disconnect(ve))}for(let pe=0;pe<Y.added.length;pe++){let ve=Y.added[pe],Ae=w.indexOf(ve);if(Ae===-1){for(let Fe=0;Fe<C.length;Fe++)if(Fe>=w.length){w.push(ve),Ae=Fe;break}else if(w[Fe]===null){w[Fe]=ve,Ae=Fe;break}if(Ae===-1)break}let me=C[Ae];me&&me.connect(ve)}}function W(Y,pe){pe===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(pe.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let pe=Y.near,ve=Y.far;p.texture!==null&&(p.depthNear>0&&(pe=p.depthNear),p.depthFar>0&&(ve=p.depthFar)),N.near=M.near=D.near=pe,N.far=M.far=D.far=ve,(R!==N.near||k!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),R=N.near,k=N.far),N.layers.mask=Y.layers.mask|6,D.layers.mask=N.layers.mask&-5,M.layers.mask=N.layers.mask&-3;let Ae=Y.parent,me=N.cameras;W(N,Ae);for(let Fe=0;Fe<me.length;Fe++)W(me[Fe],Ae);N.projectionMatrix.copy(D.projectionMatrix),N.projectionMatrixInverse.copy(D.projectionMatrixInverse),V===null&&Y.isPerspectiveCamera&&(V={camera:Y,fov:Y.fov,zoom:Y.zoom}),K(Y,N,Ae)};function K(Y,pe,ve){ve===null?Y.matrix.copy(pe.matrixWorld):(Y.matrix.copy(ve.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(pe.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(pe.projectionMatrix),Y.projectionMatrixInverse.copy(pe.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ta*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(N)},this.getCameraTexture=function(Y){return g[Y]};let ee=null;function xe(Y,pe){if(h=pe.getViewerPose(c||a),m=pe,h!==null){let ve=h.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let Ae=!1;ve.length!==N.cameras.length&&(N.cameras.length=0,Ae=!0);for(let Re=0;Re<ve.length;Re++){let Ye=ve[Re],Ze=null;if(f!==null)Ze=f.getViewport(Ye);else{let Et=d.getViewSubImage(u,Ye);Ze=Et.viewport,Re===0&&(e.setRenderTargetTextures(b,Et.colorTexture,Et.depthStencilTexture),e.setRenderTarget(b))}let He=A[Re];He===void 0&&(He=new Ot,He.layers.enable(Re),He.viewport=new at,A[Re]=He),He.matrix.fromArray(Ye.transform.matrix),He.matrix.decompose(He.position,He.quaternion,He.scale),He.projectionMatrix.fromArray(Ye.projectionMatrix),He.projectionMatrixInverse.copy(He.projectionMatrix).invert(),He.viewport.set(Ze.x,Ze.y,Ze.width,Ze.height),Re===0&&(N.matrix.copy(He.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ae===!0&&N.cameras.push(He)}let me=s.enabledFeatures;if(me&&me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let Re=d.getDepthInformation(ve[0]);Re&&Re.isValid&&Re.texture&&p.init(Re,s.renderState)}if(me&&me.includes("camera-access")&&_){e.state.unbindTexture(),d=n.getBinding();for(let Re=0;Re<ve.length;Re++){let Ye=ve[Re].camera;if(Ye){let Ze=g[Ye];Ze||(Ze=new Os,g[Ye]=Ze);let He=d.getCameraImage(Ye);Ze.sourceTexture=He}}}}for(let ve=0;ve<C.length;ve++){let Ae=w[ve],me=C[ve];Ae!==null&&me!==void 0&&me.update(Ae,pe,c||a)}ee&&ee(Y,pe),pe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pe}),m=null}let Ie=new iu;Ie.setAnimationLoop(xe),this.setAnimationLoop=function(Y){ee=Y},this.dispose=function(){}}},y0=new tt,fu=new De;fu.set(-1,0,0,0,1,0,0,0,1);function M0(i,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Rl(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,S,E,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),d(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),u(p,g),g.isMeshPhysicalMaterial&&f(p,g,b)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),_(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,S,E):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Gt&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Gt&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let S=e.get(g),E=S.envMap,b=S.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(y0.makeRotationFromEuler(b)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(fu),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,S,E){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*S,p.scale.value=E*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function d(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,S){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Gt&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function _(p,g){let S=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function S0(i,e,t,n){let s={},r={};function a(S,E){let b=E.program;n.uniformBlockBinding(S,b,s[S.id])}function o(S,E){let b=s[S.id];b===void 0&&(m(S),b=l(S),s[S.id]=b,S.addEventListener("dispose",p));let C=E.program;n.updateUBOMapping(S,C);let w=e.render.frame;r[S.id]!==w&&(c(S),r[S.id]=w)}function l(S){let E=i.createBuffer(),b=S.__size,C=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,b,C),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(S){let E=s[S.id],b=S.uniforms,C=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let w=0,x=b.length;w<x;w++){let U=b[w];if(Array.isArray(U))for(let V=0,D=U.length;V<D;V++)h(U[V],w,V,C);else h(U,w,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(S,E,b,C){if(u(S,E,b,C)===!0){let w=S.__offset,x=S.value;if(Array.isArray(x)){let U=0;for(let V=0;V<x.length;V++){let D=x[V],M=_(D,!0);d(D,S.__data,U),U+=M.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,S.__data)}}function d(S,E,b){typeof S=="number"||typeof S=="boolean"?E[b]=S:S.isMatrix3?(E[b]=S.elements[0],E[b+1]=S.elements[1],E[b+2]=S.elements[2],E[b+3]=0,E[b+4]=S.elements[3],E[b+5]=S.elements[4],E[b+6]=S.elements[5],E[b+7]=0,E[b+8]=S.elements[6],E[b+9]=S.elements[7],E[b+10]=S.elements[8],E[b+11]=0):ArrayBuffer.isView(S)?E.set(S.subarray(0,E.length-b),b):S.toArray(E,b)}function u(S,E,b,C){let w=S.value,x=E+"_"+b;if(Array.isArray(w)){C[x]===void 0&&(C[x]=[]);let U=C[x],V=!1;for(let D=0;D<w.length;D++)f(w[D],U,D)===!0&&(V=!0);return V}return f(w,C,x)}function f(S,E,b){if(E[b]===void 0)return typeof S=="number"||typeof S=="boolean"?E[b]=S:ArrayBuffer.isView(S)?E[b]=S.slice():E[b]=S.clone(),!0;{let C=E[b];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return E[b]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(C.equals(S)===!1)return C.copy(S),!0}}return!1}function m(S){let E=S.uniforms,b=0,C=16;for(let x=0,U=E.length;x<U;x++){let V=Array.isArray(E[x])?E[x]:[E[x]];for(let D=0,M=V.length;D<M;D++){let A=V[D],N=Array.isArray(A.value)?A.value:[A.value],R=Array.isArray(E[x])||Array.isArray(A.value),k=b;for(let F=0,Q=N.length;F<Q;F++){let W=N[F],K=_(W,R),ee=b%C,xe=ee%K.boundary,Ie=ee+xe;b+=xe,Ie!==0&&C-Ie<K.storage&&(b+=C-Ie),F===0&&(k=b),b+=K.storage}let H=A.type==="int"?Int32Array:A.type==="uint"?Uint32Array:Float32Array;A.__data=new H((b-k)/Float32Array.BYTES_PER_ELEMENT),A.__offset=k}}let w=b%C;return w>0&&(b+=C-w),S.__size=b,S.__cache={},this}function _(S,E){let b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=16,b.storage=48):S.isMatrix4?(b.boundary=16,b.storage=64):S.isTexture?Ce("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(b.boundary=16,b.storage=S.byteLength):Ce("WebGLRenderer: Unsupported uniform value type.",S),E===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function p(S){let E=S.target;E.removeEventListener("dispose",p),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function g(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:g}}var b0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),wn=null;function U0(){return wn===null&&(wn=new es(b0,16,16,ui,Pt),wn.name="DFG_LUT",wn.minFilter=wt,wn.magFilter=wt,wn.wrapS=Sn,wn.wrapT=Sn,wn.generateMipmaps=!1,wn.needsUpdate=!0),wn}var co=class{constructor(e={}){let{canvas:t=wh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=qt}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let _=f,p=new Set([wa,Aa,Ea]),g=new Set([qt,mn,cs,Ri,Ua,Ta]),S=new Uint32Array(4),E=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},C=null,w=null,x=[],U=[],V=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=An,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,M=!1,A=null,N=null,R=null,k=null;this._outputColorSpace=Ft;let H=0,F=0,Q=null,W=-1,K=null,ee=new at,xe=new at,Ie=null,Y=new Te(0),pe=0,ve=t.width,Ae=t.height,me=1,Fe=null,ft=null,Re=new at(0,0,ve,Ae),Ye=new at(0,0,ve,Ae),Ze=!1,He=new ri,Et=new ra,gt=!1,Wt=!1,ot=new tt,xn=new B,St=new at,en={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tn=!1;function nn(){return Q===null?me:1}let L=n;function sn(y,I){return t.getContext(y,I)}let nt,it,ue,_t,we,Le,T,v,z,te,j,se,ce,$,J,ae,P,Z,q,oe,ie,re,be;try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ue,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",de,!1),L===null){let I="webgl2";if(L=sn(I,y),L===null)throw sn(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Be()}catch(y){throw t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",de,!1),Pe("WebGLRenderer: "+y.message),y}function Be(){nt=new Nm(L),nt.init(),ie=new _0(L,nt),it=new Um(L,nt,e,ie),ue=new m0(L,nt),it.reversedDepthBuffer&&u&&ue.buffers.depth.setReversed(!0),N=L.createFramebuffer(),R=L.createFramebuffer(),k=L.createFramebuffer(),_t=new Bm(L),we=new t0,Le=new g0(L,nt,ue,we,it,ie,_t),T=new Lm(D),v=new zd(L),re=new Sm(L,v),z=new Fm(L,v,_t,re),te=new km(L,z,v,re,_t),Z=new zm(L,it,Le),J=new Tm(we),j=new e0(D,T,nt,it,re,J),se=new M0(D,we),ce=new i0,$=new c0(nt),P=new Mm(D,T,ue,te,m,l),ae=new p0(D,te,it),be=new S0(L,_t,it,ue),q=new bm(L,nt,_t),oe=new Om(L,nt,_t),_t.programs=j.programs,D.capabilities=it,D.extensions=nt,D.properties=we,D.renderLists=ce,D.shadowMap=ae,D.state=ue,D.info=_t}_!==qt&&(V=new Gm(_,t.width,t.height,o,s,r));let ne=new $l(D,L);this.xr=ne,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let y=nt.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=nt.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(y){y!==void 0&&(me=y,this.setSize(ve,Ae,!1))},this.getSize=function(y){return y.set(ve,Ae)},this.setSize=function(y,I,X=!0){if(ne.isPresenting){Ce("WebGLRenderer: Can't change size while VR device is presenting.");return}ve=y,Ae=I,t.width=Math.floor(y*me),t.height=Math.floor(I*me),X===!0&&(t.style.width=y+"px",t.style.height=I+"px"),V!==null&&V.setSize(t.width,t.height),this.setViewport(0,0,y,I)},this.getDrawingBufferSize=function(y){return y.set(ve*me,Ae*me).floor()},this.setDrawingBufferSize=function(y,I,X){ve=y,Ae=I,me=X,t.width=Math.floor(y*X),t.height=Math.floor(I*X),this.setViewport(0,0,y,I)},this.setEffects=function(y){if(_===qt){Pe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let I=0;I<y.length;I++)if(y[I].isOutputPass===!0){Ce("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}V.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(ee)},this.getViewport=function(y){return y.copy(Re)},this.setViewport=function(y,I,X,O){y.isVector4?Re.set(y.x,y.y,y.z,y.w):Re.set(y,I,X,O),ue.viewport(ee.copy(Re).multiplyScalar(nn()).round())},this.getScissor=function(y){return y.copy(Ye)},this.setScissor=function(y,I,X,O){y.isVector4?Ye.set(y.x,y.y,y.z,y.w):Ye.set(y,I,X,O),ue.scissor(xe.copy(Ye).multiplyScalar(nn()).round())},this.getScissorTest=function(){return Ze},this.setScissorTest=function(y){ue.setScissorTest(Ze=y)},this.setOpaqueSort=function(y){Fe=y},this.setTransparentSort=function(y){ft=y},this.getClearColor=function(y){return y.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(y=!0,I=!0,X=!0){let O=0;if(y){let G=!1;if(Q!==null){let he=Q.texture.format;G=p.has(he)}if(G){let he=Q.texture.type,_e=g.has(he),le=P.getClearColor(),ge=P.getClearAlpha(),Se=le.r,Ne=le.g,Ge=le.b;_e?(S[0]=Se,S[1]=Ne,S[2]=Ge,S[3]=ge,L.clearBufferuiv(L.COLOR,0,S)):(E[0]=Se,E[1]=Ne,E[2]=Ge,E[3]=ge,L.clearBufferiv(L.COLOR,0,E))}else O|=L.COLOR_BUFFER_BIT}I&&(O|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(O|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&L.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),A=y},this.dispose=function(){t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",de,!1),P.dispose(),ce.dispose(),$.dispose(),Le.dispose(),we.dispose(),T.dispose(),te.dispose(),z.dispose(),re.dispose(),be.dispose(),j.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",nc),ne.removeEventListener("sessionend",ic),pi.stop()};function Ue(y){y.preventDefault(),Al("WebGLRenderer: Context Lost."),M=!0}function Oe(){Al("WebGLRenderer: Context Restored."),M=!1;let y=_t.autoReset,I=ae.enabled,X=ae.autoUpdate,O=ae.needsUpdate,G=ae.type;Be(),_t.autoReset=y,ae.enabled=I,ae.autoUpdate=X,ae.needsUpdate=O,ae.type=G}function de(y){Pe("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Je(y){let I=y.target;I.removeEventListener("dispose",Je),bt(I)}function bt(y){qn(y),we.remove(y)}function qn(y){let I=we.get(y).programs;I!==void 0&&(I.forEach(function(X){j.releaseProgram(X)}),y.isShaderMaterial&&j.releaseShaderCache(y))}this.renderBufferDirect=function(y,I,X,O,G,he){I===null&&(I=en);let _e=G.isMesh&&G.matrixWorld.determinantAffine()<0,le=Gu(y,I,X,O,G);ue.setMaterial(O,_e);let ge=X.index,Se=1;if(O.wireframe===!0){if(ge=z.getWireframeAttribute(X),ge===void 0)return;Se=2}let Ne=X.drawRange,Ge=X.attributes.position,ye=Ne.start*Se,Ve=(Ne.start+Ne.count)*Se;he!==null&&(ye=Math.max(ye,he.start*Se),Ve=Math.min(Ve,(he.start+he.count)*Se)),ge!==null?(ye=Math.max(ye,0),Ve=Math.min(Ve,ge.count)):Ge!=null&&(ye=Math.max(ye,0),Ve=Math.min(Ve,Ge.count));let pt=Ve-ye;if(pt<0||pt===1/0)return;re.setup(G,O,le,X,ge);let je,Ke=q;if(ge!==null&&(je=v.get(ge),Ke=oe,Ke.setIndex(je)),G.isMesh)O.wireframe===!0?(ue.setLineWidth(O.wireframeLinewidth*nn()),Ke.setMode(L.LINES)):Ke.setMode(L.TRIANGLES);else if(G.isLine){let It=O.linewidth;It===void 0&&(It=1),ue.setLineWidth(It*nn()),G.isLineSegments?Ke.setMode(L.LINES):G.isLineLoop?Ke.setMode(L.LINE_LOOP):Ke.setMode(L.LINE_STRIP)}else G.isPoints?Ke.setMode(L.POINTS):G.isSprite&&Ke.setMode(L.TRIANGLES);if(G.isBatchedMesh)if(nt.get("WEBGL_multi_draw"))Ke.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let It=G._multiDrawStarts,Me=G._multiDrawCounts,kt=G._multiDrawCount,$e=ge?v.get(ge).bytesPerElement:1,mi=we.get(O).currentProgram.getUniforms();for(let Dt=0;Dt<kt;Dt++)mi.setValue(L,"_gl_DrawID",Dt),Ke.render(It[Dt]/$e,Me[Dt])}else if(G.isInstancedMesh)Ke.renderInstances(ye,pt,G.count);else if(X.isInstancedBufferGeometry){let It=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Me=Math.min(X.instanceCount,It);Ke.renderInstances(ye,pt,Me)}else Ke.render(ye,pt)};function tc(y,I,X,O){A!==null&&y.isNodeMaterial&&A.setObject(O,y),gt===!0&&J.setState(y,X,!1),y.transparent===!0&&y.side===Vt&&y.forceSinglePass===!1?(y.side=Gt,y.needsUpdate=!0,ms(y,I,O),y.side=hi,y.needsUpdate=!0,ms(y,I,O),y.side=Vt):ms(y,I,O)}this.compile=function(y,I,X=null){X===null&&(X=y),A!==null&&A.renderStart(y,I,X),w=$.get(X),w.init(I),U.push(w),X.traverseVisible(function(G){G.isLight&&G.layers.test(I.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),y!==X&&y.traverseVisible(function(G){G.isLight&&G.layers.test(I.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),w.setupLights(),A!==null&&A.updateLights(w.state.lightsArray),Wt=this.localClippingEnabled,gt=J.init(this.clippingPlanes,Wt),gt===!0&&J.setGlobalState(this.clippingPlanes,I),A!==null&&ae.render(w.state.shadowsArray,X,I);let O=new Set;return y.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let he=G.material;if(he)if(Array.isArray(he))for(let _e=0;_e<he.length;_e++){let le=he[_e];tc(le,X,I,G),O.add(le)}else tc(he,X,I,G),O.add(he)}),w=U.pop(),A!==null&&A.renderEnd(),O},this.compileAsync=function(y,I,X=null){let O=this.compile(y,I,X);return new Promise(G=>{function he(){if(O.forEach(function(_e){let ge=we.get(_e).currentProgram;(ge===void 0||ge.isReady())&&O.delete(_e)}),O.size===0){G(y);return}setTimeout(he,10)}nt.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let To=null;function ku(y){To&&To(y)}function nc(){pi.stop()}function ic(){pi.start()}let pi=new iu;pi.setAnimationLoop(ku),typeof self!="undefined"&&pi.setContext(self),this.setAnimationLoop=function(y){To=y,ne.setAnimationLoop(y),y===null?pi.stop():pi.start()},ne.addEventListener("sessionstart",nc),ne.addEventListener("sessionend",ic),this.render=function(y,I){if(I!==void 0&&I.isCamera!==!0){Pe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;A!==null&&A.renderStart(y,I);let X=ne.enabled===!0&&ne.isPresenting===!0,O=V!==null&&(Q===null||X)&&V.begin(D,Q);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(V===null||V.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(I),I=ne.getCamera()),y.isScene===!0&&y.onBeforeRender(D,y,I,Q),w=$.get(y,U.length),w.init(I),w.state.textureUnits=Le.getTextureUnits(),U.push(w),ot.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?Et.setFromArrayCamera(I):He.setFromProjectionMatrix(ot,ln,I.reversedDepth),Wt=this.localClippingEnabled,gt=J.init(this.clippingPlanes,Wt),C=ce.get(y,x.length),C.init(),x.push(C),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){let _e=D.xr.getDepthSensingMesh();_e!==null&&Eo(_e,I,-1/0,D.sortObjects)}Eo(y,I,0,D.sortObjects),C.finish(),A!==null&&A.updateLights(w.state.lightsArray),D.sortObjects===!0&&C.sort(Fe,ft),tn=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,tn&&P.addToRenderList(C,y),this.info.autoReset===!0&&this.info.reset(),gt===!0&&J.beginShadows();let G=w.state.shadowsArray;if(ae.render(G,y,I),gt===!0&&J.endShadows(),(O&&V.hasRenderPass())===!1){let _e=C.opaque,le=C.transmissive;if(w.setupLights(),I.isArrayCamera){let ge=I.cameras;if(le.length>0)for(let Se=0,Ne=ge.length;Se<Ne;Se++){let Ge=ge[Se];rc(_e,le,y,Ge)}tn&&P.render(y);for(let Se=0,Ne=ge.length;Se<Ne;Se++){let Ge=ge[Se];sc(C,y,Ge,Ge.viewport)}}else le.length>0&&rc(_e,le,y,I),tn&&P.render(y),sc(C,y,I)}Q!==null&&F===0&&(Le.updateMultisampleRenderTarget(Q),Le.updateRenderTargetMipmap(Q)),O&&V.end(D),y.isScene===!0&&y.onAfterRender(D,y,I),re.resetDefaultState(),W=-1,K=null,U.pop(),U.length>0?(w=U[U.length-1],Le.setTextureUnits(w.state.textureUnits),gt===!0&&J.setGlobalState(D.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?C=x[x.length-1]:C=null,A!==null&&A.renderEnd()};function Eo(y,I,X,O){if(y.visible===!1)return;if(y.layers.test(I.layers)){if(y.isGroup)X=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(I);else if(y.isLight)w.pushLight(y),y.castShadow&&w.pushShadow(y);else if(y.isSprite){let _e=I.isArrayCamera?Et:He;if(!y.frustumCulled||y.intersectsFrustum(_e)){O&&St.setFromMatrixPosition(y.matrixWorld).applyMatrix4(ot);let le=te.update(y),ge=y.material;ge.visible&&C.push(y,le,ge,X,St.z,null,I)}}else if(y.isMesh||y.isLine||y.isPoints){let _e=I.isArrayCamera?Et:He;if(!y.frustumCulled||y.intersectsFrustum(_e)){let le=te.update(y),ge=y.material;if(O&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),St.copy(y.boundingSphere.center)):(le.boundingSphere===null&&le.computeBoundingSphere(),St.copy(le.boundingSphere.center)),St.applyMatrix4(y.matrixWorld).applyMatrix4(ot)),Array.isArray(ge)){let Se=le.groups;for(let Ne=0,Ge=Se.length;Ne<Ge;Ne++){let ye=Se[Ne],Ve=ge[ye.materialIndex];Ve&&Ve.visible&&C.push(y,le,Ve,X,St.z,ye,I)}}else ge.visible&&C.push(y,le,ge,X,St.z,null,I)}}}let he=y.children;for(let _e=0,le=he.length;_e<le;_e++)Eo(he[_e],I,X,O)}function sc(y,I,X,O){let{opaque:G,transmissive:he,transparent:_e}=y;w.setupLightsView(X),gt===!0&&J.setGlobalState(D.clippingPlanes,X),O&&ue.viewport(ee.copy(O)),G.length>0&&dr(G,I,X),he.length>0&&dr(he,I,X),_e.length>0&&dr(_e,I,X),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function rc(y,I,X,O){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[O.id]===void 0){let ye=nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[O.id]=new vt(1,1,{generateMipmaps:!0,type:ye?Pt:qt,minFilter:Gn,samples:Math.max(4,it.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ke.workingColorSpace})}let he=w.state.transmissionRenderTarget[O.id],_e=O.viewport||ee;he.setSize(_e.z*D.transmissionResolutionScale,_e.w*D.transmissionResolutionScale);let le=D.getRenderTarget(),ge=D.getActiveCubeFace(),Se=D.getActiveMipmapLevel();D.setRenderTarget(he),D.getClearColor(Y),pe=D.getClearAlpha(),pe<1&&D.setClearColor(16777215,.5),D.clear(),tn&&P.render(X);let Ne=D.toneMapping;D.toneMapping=An;let Ge=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),w.setupLightsView(O),gt===!0&&J.setGlobalState(D.clippingPlanes,O),dr(y,X,O),Le.updateMultisampleRenderTarget(he),Le.updateRenderTargetMipmap(he),nt.has("WEBGL_multisampled_render_to_texture")===!1){let ye=!1;for(let Ve=0,pt=I.length;Ve<pt;Ve++){let je=I[Ve],{object:Ke,geometry:It,material:Me,group:kt}=je;if(Me.side===Vt&&Ke.layers.test(O.layers)){let $e=Me.side;Me.side=Gt,Me.needsUpdate=!0,ac(Ke,X,O,It,Me,kt),Me.side=$e,Me.needsUpdate=!0,ye=!0}}ye===!0&&(Le.updateMultisampleRenderTarget(he),Le.updateRenderTargetMipmap(he))}D.setRenderTarget(le,ge,Se),D.setClearColor(Y,pe),Ge!==void 0&&(O.viewport=Ge),D.toneMapping=Ne}function dr(y,I,X){let O=I.isScene===!0?I.overrideMaterial:null;for(let G=0,he=y.length;G<he;G++){let _e=y[G],{object:le,geometry:ge,group:Se}=_e,Ne=_e.material;Ne.allowOverride===!0&&O!==null&&(Ne=O),le.layers.test(X.layers)&&ac(le,I,X,ge,Ne,Se)}}function ac(y,I,X,O,G,he){A!==null&&G.isNodeMaterial&&A.setObject(y,G),y.onBeforeRender(D,I,X,O,G,he),y.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),G.onBeforeRender(D,I,X,O,y,he),G.transparent===!0&&G.side===Vt&&G.forceSinglePass===!1?(G.side=Gt,G.needsUpdate=!0,D.renderBufferDirect(X,I,O,G,y,he),G.side=hi,G.needsUpdate=!0,D.renderBufferDirect(X,I,O,G,y,he),G.side=Vt):D.renderBufferDirect(X,I,O,G,y,he),y.onAfterRender(D,I,X,O,G,he)}function oc(y){let I=0;for(let X of y)X.texture!==null&&I++;return I}function ms(y,I,X){I.isScene!==!0&&(I=en);let O=we.get(y),G=w.state.lights,he=w.state.shadowsArray,_e=G.state.version,le=j.getParameters(y,G.state,he,I,X,w.state.lightProbeGridArray),ge=j.getProgramCacheKey(le),Se=O.programs;O.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?I.environment:null,O.fog=I.fog;let Ne=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;O.envMap=T.get(y.envMap||O.environment,Ne),O.envMapRotation=O.environment!==null&&y.envMap===null?I.environmentRotation:y.envMapRotation,Se===void 0&&(y.addEventListener("dispose",Je),Se=new Map,O.programs=Se,O.programVariants=new Map);let Ge=Se.get(ge);if(Ge!==void 0){if(O.currentProgram===Ge&&O.lightsStateVersion===_e)return cc(y,le),Ge}else le.uniforms=j.getUniforms(y),A!==null&&y.isNodeMaterial&&A.build(y,X,le),y.onBeforeCompile(le,D),Ge=j.acquireProgram(le,ge),Se.set(ge,Ge),O.uniforms=le.uniforms;let ye=O.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(ye.clippingPlanes=J.uniform),cc(y,le),O.needsLights=Wu(y),O.lightsStateVersion=_e,O.needsLights&&(ye.ambientLightColor.value=G.state.ambient,ye.lightProbe.value=G.state.probe,ye.sunLights.value=G.state.sun,ye.sunLightShadows.value=G.state.sunShadow,ye.directionalLights.value=G.state.directional,ye.directionalLightShadows.value=G.state.directionalShadow,ye.spotLights.value=G.state.spot,ye.spotLightShadows.value=G.state.spotShadow,ye.rectAreaLights.value=G.state.rectArea,ye.ltc_1.value=G.state.rectAreaLTC1,ye.ltc_2.value=G.state.rectAreaLTC2,ye.pointLights.value=G.state.point,ye.pointLightShadows.value=G.state.pointShadow,ye.hemisphereLights.value=G.state.hemi,ye.sunShadowMatrix.value=G.state.sunShadowMatrix,ye.sunShadowCascade.value=G.state.sunShadowCascade,ye.directionalShadowMatrix.value=G.state.directionalShadowMatrix,ye.spotLightMatrix.value=G.state.spotLightMatrix,ye.spotLightMap.value=G.state.spotLightMap,ye.pointShadowMatrix.value=G.state.pointShadowMatrix),O.numLightProbeGrids=oc(w.state.lightProbeGridArray),O.currentProgram=Ge,O.uniformsList=null,Ge}function Hu(y,I,X,O,G){let he=we.get(y),_e=he.currentProgram.id+","+O+","+G,le=he.programVariants.get(_e);return le===void 0?(le=ms(y,I,X),he.programVariants.set(_e,le)):(he.currentProgram=le,he.uniformsList=null,he.outputColorSpace=O,he.toneMapping=G),le}function lc(y){if(y.uniformsList===null){let I=y.currentProgram.getUniforms();y.uniformsList=hs.seqWithValue(I.seq,y.uniforms)}return y.uniformsList}function cc(y,I){let X=we.get(y);X.outputColorSpace=I.outputColorSpace,X.batching=I.batching,X.batchingColor=I.batchingColor,X.instancing=I.instancing,X.instancingColor=I.instancingColor,X.instancingMorph=I.instancingMorph,X.skinning=I.skinning,X.morphTargets=I.morphTargets,X.morphNormals=I.morphNormals,X.morphColors=I.morphColors,X.morphTargetsCount=I.morphTargetsCount,X.numClippingPlanes=I.numClippingPlanes,X.numIntersection=I.numClipIntersection,X.vertexAlphas=I.vertexAlphas,X.vertexTangents=I.vertexTangents,X.toneMapping=I.toneMapping}function Gu(y,I,X,O,G){I.isScene!==!0&&(I=en),Le.resetTextureUnits();let he=I.fog,_e=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?I.environment:null,le=Q===null?D.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:ke.workingColorSpace,ge=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,Se=T.get(O.envMap||_e,ge),Ne=O.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Ge=!!X.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),ye=!!X.morphAttributes.position,Ve=!!X.morphAttributes.normal,pt=!!X.morphAttributes.color,je=An;O.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(je=D.toneMapping);let Ke=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,It=Ke!==void 0?Ke.length:0,Me=we.get(O),kt=w.state.lights;if(gt===!0&&(Wt===!0||y!==K)){let lt=y===K&&O.id===W;J.setState(O,y,lt)}let $e=!1,mi=!1;O.version===Me.__version?Me.needsLights&&Me.lightsStateVersion!==kt.state.version||G.isBatchedMesh&&Me.batching===!1||!G.isBatchedMesh&&Me.batching===!0||G.isBatchedMesh&&Me.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Me.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Me.instancing===!1||!G.isInstancedMesh&&Me.instancing===!0||G.isSkinnedMesh&&Me.skinning===!1||!G.isSkinnedMesh&&Me.skinning===!0||G.isInstancedMesh&&Me.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Me.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Me.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Me.instancingMorph===!1&&G.morphTexture!==null||Me.envMap!==Se||O.fog===!0&&Me.fog!==he||Me.numClippingPlanes!==void 0&&(Me.numClippingPlanes!==J.numPlanes||Me.numIntersection!==J.numIntersection)||Me.vertexAlphas!==Ne||Me.vertexTangents!==Ge||Me.morphTargets!==ye||Me.morphNormals!==Ve||Me.morphColors!==pt||Me.morphTargetsCount!==It||Me.numLightProbeGrids!==oc(w.state.lightProbeGridArray)?$e=!0:(Me.outputColorSpace!==le||Me.toneMapping!==je)&&(mi=!0):($e=!0,Me.__version=O.version);let Dt=Me.currentProgram;($e===!0||mi===!0)&&(Dt=mi===!0?Hu(O,I,G,le,je):ms(O,I,G),A&&O.isNodeMaterial&&A.onUpdateProgram(O,Dt,Me));let fr=!1,$n=!1,gi=!1,Xe=Dt.getUniforms(),At=Me.uniforms;if(ue.useProgram(Dt.program)&&(fr=!0,$n=!0,gi=!0),O.id!==W&&(W=O.id,$n=!0),fr||K!==y){ue.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),Xe.setValue(L,"projectionMatrix",y.projectionMatrix),Xe.setValue(L,"viewMatrix",y.matrixWorldInverse);let Ut=Xe.map.cameraPosition;Ut!==void 0&&Ut.setValue(L,xn.setFromMatrixPosition(y.matrixWorld)),it.logarithmicDepthBuffer&&Xe.setValue(L,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&Xe.setValue(L,"isOrthographic",y.isOrthographicCamera===!0),K!==y&&(K=y,$n=!0,gi=!0)}if(Me.needsLights&&(kt.state.sunShadowMap.length>0&&Xe.setValue(L,"sunShadowMap",kt.state.sunShadowMap,Le),kt.state.directionalShadowMap.length>0&&Xe.setValue(L,"directionalShadowMap",kt.state.directionalShadowMap,Le),kt.state.spotShadowMap.length>0&&Xe.setValue(L,"spotShadowMap",kt.state.spotShadowMap,Le),kt.state.pointShadowMap.length>0&&Xe.setValue(L,"pointShadowMap",kt.state.pointShadowMap,Le)),G.isSkinnedMesh){Xe.setOptional(L,G,"bindMatrix"),Xe.setOptional(L,G,"bindMatrixInverse");let lt=G.skeleton;lt&&(lt.boneTexture===null&&lt.computeBoneTexture(),Xe.setValue(L,"boneTexture",lt.boneTexture,Le))}G.isBatchedMesh&&(Xe.setOptional(L,G,"batchingTexture"),Xe.setValue(L,"batchingTexture",G._matricesTexture,Le),Xe.setOptional(L,G,"batchingIdTexture"),Xe.setValue(L,"batchingIdTexture",G._indirectTexture,Le),Xe.setOptional(L,G,"batchingColorTexture"),G._colorsTexture!==null&&Xe.setValue(L,"batchingColorTexture",G._colorsTexture,Le));let cn=X.morphAttributes;if((cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)&&Z.update(G,X,Dt),($n||Me.receiveShadow!==G.receiveShadow)&&(Me.receiveShadow=G.receiveShadow,Xe.setValue(L,"receiveShadow",G.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&I.environment!==null&&(At.envMapIntensity.value=I.environmentIntensity),At.dfgLUT!==void 0&&(At.dfgLUT.value=U0()),$n){if(Xe.setValue(L,"toneMappingExposure",D.toneMappingExposure),Me.needsLights&&Vu(At,gi),he&&O.fog===!0&&se.refreshFogUniforms(At,he),se.refreshMaterialUniforms(At,O,me,Ae,w.state.transmissionRenderTarget[y.id]),Me.needsLights&&Me.numLightProbeGrids>0){let lt=b,Ut=0;for(let Cn of w.state.lightProbeGridArray)Cn.texture!==null&&(lt.textures[Ut]=Cn.texture,lt.min[Ut]=Cn.boundingBox.min,lt.max[Ut]=Cn.boundingBox.max,lt.resolution[Ut]=Cn.resolution,Ut++);for(let Cn in lt)lt[Cn].length=Ut;At.probesSH.value=lt.textures,At.probesMin.value=lt.min,At.probesMax.value=lt.max,At.probesResolution.value=lt.resolution}hs.upload(L,lc(Me),At,Le)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(hs.upload(L,lc(Me),At,Le),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&Xe.setValue(L,"center",G.center),Xe.setValue(L,"modelViewMatrix",G.modelViewMatrix),Xe.setValue(L,"normalMatrix",G.normalMatrix),Xe.setValue(L,"modelMatrix",G.matrixWorld),O.uniformsGroups!==void 0){let lt=O.uniformsGroups;for(let Ut=0,Cn=lt.length;Ut<Cn;Ut++){let uc=lt[Ut];be.update(uc,Dt),be.bind(uc,Dt)}}return Dt}function Vu(y,I){y.ambientLightColor.needsUpdate=I,y.lightProbe.needsUpdate=I,y.sunLights.needsUpdate=I,y.sunLightShadows.needsUpdate=I,y.directionalLights.needsUpdate=I,y.directionalLightShadows.needsUpdate=I,y.pointLights.needsUpdate=I,y.pointLightShadows.needsUpdate=I,y.spotLights.needsUpdate=I,y.spotLightShadows.needsUpdate=I,y.rectAreaLights.needsUpdate=I,y.hemisphereLights.needsUpdate=I}function Wu(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(y,I,X){let O=we.get(y);O.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),we.get(y.texture).__webglTexture=I,we.get(y.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:X,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,I){let X=we.get(y);X.__webglFramebuffer=I,X.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(y,I=0,X=0){Q=y,H=I,F=X;let O=null,G=!1,he=!1;if(y){let le=we.get(y);if(le.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(L.FRAMEBUFFER,le.__webglFramebuffer),ee.copy(y.viewport),xe.copy(y.scissor),Ie=y.scissorTest,ue.viewport(ee),ue.scissor(xe),ue.setScissorTest(Ie),W=-1;return}else if(le.__webglFramebuffer===void 0)Le.setupRenderTarget(y);else if(le.__hasExternalTextures)Le.rebindTextures(y,we.get(y.texture).__webglTexture,we.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Ne=y.depthTexture;if(le.__boundDepthTexture!==Ne){if(Ne!==null&&we.has(Ne)&&(y.width!==Ne.image.width||y.height!==Ne.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Le.setupDepthRenderbuffer(y)}}let ge=y.texture;(ge.isData3DTexture||ge.isDataArrayTexture||ge.isCompressedArrayTexture)&&(he=!0);let Se=we.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Se[I])?O=Se[I][X]:O=Se[I],G=!0):y.samples>0&&Le.useMultisampledRTT(y)===!1?O=we.get(y).__webglMultisampledFramebuffer:Array.isArray(Se)?O=Se[X]:O=Se,ee.copy(y.viewport),xe.copy(y.scissor),Ie=y.scissorTest}else ee.copy(Re).multiplyScalar(me).floor(),xe.copy(Ye).multiplyScalar(me).floor(),Ie=Ze;if(X!==0&&(O=N),ue.bindFramebuffer(L.FRAMEBUFFER,O)&&ue.drawBuffers(y,O),ue.viewport(ee),ue.scissor(xe),ue.setScissorTest(Ie),G){let le=we.get(y.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+I,le.__webglTexture,X)}else if(he){let le=I;for(let ge=0;ge<y.textures.length;ge++){let Se=we.get(y.textures[ge]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+ge,Se.__webglTexture,X,le)}}else if(y!==null&&X!==0){let le=we.get(y.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,le.__webglTexture,X)}W=-1};function hc(y){let I=we.get(y);return(I.__readFormat!==y.format||I.__readType!==y.type)&&(I.__readFormat=y.format,I.__readType=y.type,I.__formatReadable=it.textureFormatReadable(y.format),I.__typeReadable=it.textureTypeReadable(y.type)),I}this.readRenderTargetPixels=function(y,I,X,O,G,he,_e,le=0){if(!(y&&y.isWebGLRenderTarget)){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ge=we.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&_e!==void 0&&(ge=ge[_e],Array.isArray(ge)&&(ge=ge[0])),ge){ue.bindFramebuffer(L.FRAMEBUFFER,ge);try{let Se=y.textures[le],Ne=Se.format,Ge=Se.type;y.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+le);let ye=hc(Se);if(ye.__formatReadable===!1){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ye.__typeReadable===!1){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=y.width-O&&X>=0&&X<=y.height-G&&L.readPixels(I,X,O,G,ie.convert(Ne),ie.convert(Ge),he)}finally{let Se=Q!==null?we.get(Q).__webglFramebuffer:null;ue.bindFramebuffer(L.FRAMEBUFFER,Se)}}},this.readRenderTargetPixelsAsync=async function(y,I,X,O,G,he,_e,le=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=we.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&_e!==void 0&&(ge=ge[_e],Array.isArray(ge)&&(ge=ge[0])),ge)if(I>=0&&I<=y.width-O&&X>=0&&X<=y.height-G){ue.bindFramebuffer(L.FRAMEBUFFER,ge);let Se=y.textures[le],Ne=Se.format,Ge=Se.type;y.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+le);let ye=hc(Se);if(ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ve=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ve),L.bufferData(L.PIXEL_PACK_BUFFER,he.byteLength,L.STREAM_READ),L.readPixels(I,X,O,G,ie.convert(Ne),ie.convert(Ge),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);let pt=Q!==null?we.get(Q).__webglFramebuffer:null;ue.bindFramebuffer(L.FRAMEBUFFER,pt);let je=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Ch(L,je,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ve),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,he),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(Ve),L.deleteSync(je),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,I=null,X=0){let O=Math.pow(2,-X),G=Math.floor(y.image.width*O),he=Math.floor(y.image.height*O),_e=I!==null?I.x:0,le=I!==null?I.y:0;Le.setTexture2D(y,0),L.copyTexSubImage2D(L.TEXTURE_2D,X,0,0,_e,le,G,he),ue.unbindTexture()},this.copyTextureToTexture=function(y,I,X=null,O=null,G=0,he=0){let _e,le,ge,Se,Ne,Ge,ye,Ve,pt,je=y.isCompressedTexture?y.mipmaps[he]:y.image;if(X!==null)_e=X.max.x-X.min.x,le=X.max.y-X.min.y,ge=X.isBox3?X.max.z-X.min.z:1,Se=X.min.x,Ne=X.min.y,Ge=X.isBox3?X.min.z:0;else{let Xe=Math.pow(2,-G);_e=Math.floor(je.width*Xe),le=Math.floor(je.height*Xe),y.isDataArrayTexture?ge=je.depth:y.isData3DTexture?ge=Math.floor(je.depth*Xe):ge=1,Se=0,Ne=0,Ge=0}O!==null?(ye=O.x,Ve=O.y,pt=O.z):(ye=0,Ve=0,pt=0);let Ke=ie.convert(I.format),It=ie.convert(I.type),Me;I.isData3DTexture?(Le.setTexture3D(I,0),Me=L.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Le.setTexture2DArray(I,0),Me=L.TEXTURE_2D_ARRAY):(Le.setTexture2D(I,0),Me=L.TEXTURE_2D),ue.activeTexture(L.TEXTURE0),ue.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,I.flipY),ue.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),ue.pixelStorei(L.UNPACK_ALIGNMENT,I.unpackAlignment);let kt=ue.getParameter(L.UNPACK_ROW_LENGTH),$e=ue.getParameter(L.UNPACK_IMAGE_HEIGHT),mi=ue.getParameter(L.UNPACK_SKIP_PIXELS),Dt=ue.getParameter(L.UNPACK_SKIP_ROWS),fr=ue.getParameter(L.UNPACK_SKIP_IMAGES);ue.pixelStorei(L.UNPACK_ROW_LENGTH,je.width),ue.pixelStorei(L.UNPACK_IMAGE_HEIGHT,je.height),ue.pixelStorei(L.UNPACK_SKIP_PIXELS,Se),ue.pixelStorei(L.UNPACK_SKIP_ROWS,Ne),ue.pixelStorei(L.UNPACK_SKIP_IMAGES,Ge);let $n=y.isDataArrayTexture||y.isData3DTexture,gi=I.isDataArrayTexture||I.isData3DTexture;if(y.isDepthTexture){let Xe=we.get(y),At=we.get(I),cn=we.get(Xe.__renderTarget),lt=we.get(At.__renderTarget);ue.bindFramebuffer(L.READ_FRAMEBUFFER,cn.__webglFramebuffer),ue.bindFramebuffer(L.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let Ut=0;Ut<ge;Ut++)$n&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,we.get(y).__webglTexture,G,Ge+Ut),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,we.get(I).__webglTexture,he,pt+Ut)),L.blitFramebuffer(Se,Ne,Se+_e,Ne+le,ye,Ve,ye+_e,Ve+le,L.DEPTH_BUFFER_BIT,L.NEAREST);ue.bindFramebuffer(L.READ_FRAMEBUFFER,null),ue.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(G!==0||y.isRenderTargetTexture||we.has(y)){let Xe=we.get(y),At=we.get(I);ue.bindFramebuffer(L.READ_FRAMEBUFFER,R),ue.bindFramebuffer(L.DRAW_FRAMEBUFFER,k);for(let cn=0;cn<ge;cn++)$n?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Xe.__webglTexture,G,Ge+cn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Xe.__webglTexture,G),gi?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,At.__webglTexture,he,pt+cn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,At.__webglTexture,he),G!==0?L.blitFramebuffer(Se,Ne,Se+_e,Ne+le,ye,Ve,ye+_e,Ve+le,L.COLOR_BUFFER_BIT,L.NEAREST):gi?L.copyTexSubImage3D(Me,he,ye,Ve,pt+cn,Se,Ne,_e,le):L.copyTexSubImage2D(Me,he,ye,Ve,Se,Ne,_e,le);ue.bindFramebuffer(L.READ_FRAMEBUFFER,null),ue.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else gi?y.isDataTexture||y.isData3DTexture?L.texSubImage3D(Me,he,ye,Ve,pt,_e,le,ge,Ke,It,je.data):I.isCompressedArrayTexture?L.compressedTexSubImage3D(Me,he,ye,Ve,pt,_e,le,ge,Ke,je.data):L.texSubImage3D(Me,he,ye,Ve,pt,_e,le,ge,Ke,It,je):y.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,he,ye,Ve,_e,le,Ke,It,je.data):y.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,he,ye,Ve,je.width,je.height,Ke,je.data):L.texSubImage2D(L.TEXTURE_2D,he,ye,Ve,_e,le,Ke,It,je);ue.pixelStorei(L.UNPACK_ROW_LENGTH,kt),ue.pixelStorei(L.UNPACK_IMAGE_HEIGHT,$e),ue.pixelStorei(L.UNPACK_SKIP_PIXELS,mi),ue.pixelStorei(L.UNPACK_SKIP_ROWS,Dt),ue.pixelStorei(L.UNPACK_SKIP_IMAGES,fr),he===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&L.generateMipmap(Me),ue.unbindTexture()},this.initRenderTarget=function(y){we.get(y).__webglFramebuffer===void 0&&Le.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Le.setTextureCube(y,0):y.isData3DTexture?Le.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Le.setTexture2DArray(y,0):Le.setTexture2D(y,0),ue.unbindTexture()},this.resetState=function(){H=0,F=0,Q=null,ue.reset(),re.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=ke._getUnpackColorSpace()}};var ds={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var jt=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},E0=new Ui(-1,1,1,-1,0,1),Yl=class extends Ht{constructor(){super(),this.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ct([0,2,0,0,2,0],2))}},A0=new Yl,di=class{constructor(e){this._mesh=new Qe(A0,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,E0)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var fi=class extends jt{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof dt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Xn.clone(e.uniforms),this.material=new dt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new di(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var hr=class extends jt{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},fo=class extends jt{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var po=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Ee);this._width=n.width,this._height=n.height,t=new vt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Pt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new fi(ds),this.copyPass.material.blending=Hn,this.timer=new Ws}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}hr!==void 0&&(a instanceof hr?n=!0:a instanceof fo&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Ee);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var mo=class extends jt{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Te}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var pu={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Te(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var fs=class i extends jt{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Ee(e.x,e.y):new Ee(256,256),this.clearColor=new Te(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new vt(r,a,{type:Pt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new vt(r,a,{type:Pt,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let u=new vt(r,a,{type:Pt,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let o=pu;this.highPassUniforms=Xn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new dt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Ee(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Xn.clone(ds.uniforms),this.blendMaterial=new dt({uniforms:this.copyUniforms,vertexShader:ds.vertexShader,fragmentShader:ds.fragmentShader,premultipliedAlpha:!0,blending:En,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Te,this._oldClearAlpha=1,this._basic=new Bt,this._fsQuad=new di(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ee(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new dt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ee(.5,.5)},direction:{value:new Ee(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new dt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};fs.BlurDirectionX=new Ee(1,0);fs.BlurDirectionY=new Ee(0,1);var ur={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var go=class extends jt{constructor(){super(),this.isOutputPass=!0,this.uniforms=Xn.clone(ur.uniforms),this.material=new ts({name:ur.name,uniforms:this.uniforms,vertexShader:ur.vertexShader,fragmentShader:ur.fragmentShader}),this._fsQuad=new di(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ke.getTransfer(this._outputColorSpace)===qe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Xs?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===qs?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===$s?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ai?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Js?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Zs?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ys&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var $t={cell:18,w:512,h:128,frames:{bois:[0,0],bois2:[1,0],parquet:[2,0],parquet2:[3,0],dalle:[4,0],dalle2:[5,0],marbre:[6,0],marbre2:[7,0],brique:[8,0],brique2:[9,0],m_pierre:[10,0],m_pierre2:[11,0],m_creme:[12,0],m_creme2:[13,0],m_bois:[14,0],m_bois2:[15,0],plat_bois:[0,1],plat_pierre:[1,1],tapisR0:[2,1],tapisR1:[3,1],tapisR2:[4,1],tapisR3:[5,1],tapisR4:[6,1],tapisR5:[7,1],tapisR6:[8,1],tapisR7:[9,1],tapisR8:[10,1],tapisV0:[11,1],tapisV1:[12,1],tapisV2:[13,1],tapisV3:[14,1],tapisV4:[15,1],tapisV5:[0,2],tapisV6:[1,2],tapisV7:[2,2],tapisV8:[3,2],tapisB0:[4,2],tapisB1:[5,2],tapisB2:[6,2],tapisB3:[7,2],tapisB4:[8,2],tapisB5:[9,2],tapisB6:[10,2],tapisB7:[11,2],tapisB8:[12,2],m_cap:[13,2],bague:[14,2],bourse:[15,2],coffret:[0,3],bijou:[1,3],grimoire:[2,3],parchemin:[3,3],statuette:[4,3],tableau:[5,3],lingots:[6,3],orbe:[7,3],tresor:[8,3],caillou:[9,3],fiole:[10,3],caisse:[11,3],caisse_top:[12,3],lampe_on:[13,3],lampe_off:[14,3],torche_off:[15,3],torche_on1:[0,4],torche_on2:[1,4],lustre:[2,4],porte:[3,4],porte_fer:[4,4],etagere:[5,4],etagere2:[6,4],table:[7,4],tab1:[8,4],tab2:[9,4],tab3:[10,4],tab4:[11,4],ban1:[12,4],ban2:[13,4],plante:[14,4],grille:[15,4],cle:[0,5],voleur:[1,5],voleur_dos:[2,5],voleur_cote:[3,5],garde:[4,5],garde_dos:[5,5],garde_cote:[6,5],gardecle:[7,5],gardecle_dos:[8,5],gardecle_cote:[9,5],bulle_q:[10,5],bulle_x:[11,5],bulle_z:[12,5],chevron:[13,5],blanc:[14,5]}};var mu=52*Math.PI/180,gu=26*Math.PI/180,_u=.3,Jl=.92,_o=4;function Kl(i){let e=$t.frames[i];if(!e)throw new Error("image inconnue : "+i);let t=.03,n=e[0]*$t.cell+1,s=e[1]*$t.cell+1;return[(n+t)/$t.w,1-(s+16-t)/$t.h,(n+16-t)/$t.w,1-(s+t)/$t.h]}var ps=class{constructor(){this.p=[],this.n=[],this.u=[],this.i=[]}quad(e,t,n,s,r,a,o=1,l=0){let c=this.p.length/3;this.p.push(...e,...t,...n,...s);for(let p=0;p<4;p++)this.n.push(...r);let[h,d,u,f]=Kl(a),m=d+(f-d)*o,_=[[h,d],[u,d],[u,m],[h,m]];for(let p=0;p<4;p++)this.u.push(..._[(p+l)%4]);this.i.push(c,c+1,c+2,c,c+2,c+3)}boite(e,t,n,s,r,a,o,l=1){o.py&&this.quad([e,a,s],[n,a,s],[n,a,t],[e,a,t],[0,1,0],o.py),o.pz&&this.quad([e,r,s],[n,r,s],[n,a,s],[e,a,s],[0,0,1],o.pz,l),o.nz&&this.quad([n,r,t],[e,r,t],[e,a,t],[n,a,t],[0,0,-1],o.nz,l),o.px&&this.quad([n,r,s],[n,r,t],[n,a,t],[n,a,s],[1,0,0],o.px,l),o.nx&&this.quad([e,r,t],[e,r,s],[e,a,s],[e,a,t],[-1,0,0],o.nx,l)}geo(){let e=new Ht;return e.setAttribute("position",new ct(this.p,3)),e.setAttribute("normal",new ct(this.n,3)),e.setAttribute("uv",new ct(this.u,2)),e.setIndex(this.i),e}};function xu(i,e,t,n){let s=new ai(i,e,t),r=s.attributes.uv,a=["px","nx","py","ny","pz","nz"];for(let o=0;o<6;o++){let[l,c,h,d]=Kl(n[a[o]]||n.all);for(let u=0;u<4;u++){let f=o*4+u;r.setXY(f,l+(h-l)*r.getX(f),c+(d-c)*r.getY(f))}}return s}var Qt=(i,e,t=0)=>{let n=i*374761393+e*668265263+t*2147483647|0;return n=(n^n>>>13)*1274126177,((n^n>>>16)>>>0)/4294967296},xo=i=>i*i*(3-2*i),Zl={uniforms:{tDiffuse:{value:null},uDir:{value:new Ee(1,0)},uMax:{value:2.2}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform vec2 uDir; uniform float uMax; varying vec2 vUv;
    void main(){
      float a = smoothstep(0.17, 0.46, abs(vUv.y - 0.5)) * uMax;
      vec4 c = texture2D(tDiffuse, vUv) * 0.227;
      c += (texture2D(tDiffuse, vUv + uDir * a * 1.0) + texture2D(tDiffuse, vUv - uDir * a * 1.0)) * 0.1945;
      c += (texture2D(tDiffuse, vUv + uDir * a * 2.0) + texture2D(tDiffuse, vUv - uDir * a * 2.0)) * 0.1216;
      c += (texture2D(tDiffuse, vUv + uDir * a * 3.0) + texture2D(tDiffuse, vUv - uDir * a * 3.0)) * 0.0541;
      c += (texture2D(tDiffuse, vUv + uDir * a * 4.0) + texture2D(tDiffuse, vUv - uDir * a * 4.0)) * 0.0162;
      gl_FragColor = c;
    }`},w0={uniforms:{tDiffuse:{value:null},uAlerte:{value:0},uFondu:{value:1}},vertexShader:Zl.vertexShader,fragmentShader:`uniform sampler2D tDiffuse; uniform float uAlerte; uniform float uFondu; varying vec2 vUv;
    void main(){
      vec3 c = texture2D(tDiffuse, vUv).rgb;
      float l = dot(c, vec3(0.299, 0.587, 0.114));
      c = mix(c, c * vec3(0.92, 0.98, 1.12), smoothstep(0.25, 0.0, l));   // ombres froides
      c = mix(c, c * vec3(1.08, 1.0, 0.9), smoothstep(0.3, 0.9, l));      // lumi\xE8res chaudes
      vec2 q = vUv - 0.5;
      float v = smoothstep(0.85, 0.25, length(q * vec2(1.05, 1.25)));
      c *= mix(0.42, 1.0, v);
      c = mix(c, vec3(l * 1.3, l * 0.25, l * 0.2), uAlerte * (0.35 + 0.65 * (1.0 - v)));
      gl_FragColor = vec4(c * uFondu, 1.0);
    }`},vo=class{constructor(e,t){this.canvas=e;let n=this.renderer=new co({canvas:e,antialias:!1,powerPreference:"high-performance"});n.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),n.shadowMap.enabled=!0,n.shadowMap.type=Ti,n.shadowMap.autoUpdate=!1,n.toneMapping=Ai,n.toneMappingExposure=1.15,this.scene=new Rs,this.scene.background=new Te(329227),this.camera=new Ot(26,1,.5,200),this.cible=new B,this.regard=new B;let s=this.atlas=new Rt(t);s.magFilter=ut,s.minFilter=ut,s.generateMipmaps=!1,s.colorSpace=Ft,s.needsUpdate=!0,this.U={map:{value:s},uLightA:{value:null},uLightB:{value:null},uMix:{value:1},uGrid:{value:new Ee(1,1)},uTime:{value:0}},this.matDecor=this.patch(new bi({map:s,roughness:.92,metalness:0,alphaTest:.5})),this.matTapis=this.patch(new bi({map:s,roughness:1,metalness:0,alphaTest:.5,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),this.matDehors=new bi({map:s,color:4871544,roughness:1,metalness:0}),this.matOmbre=new ns({map:s,alphaTest:.5}),this.matNu=new Bt({map:s,alphaTest:.5,toneMapped:!1,side:Vt}),this.halo=this.texHalo(),this.scene.add(new ks(8361958,1843254,1.25));let r=new Vs(9414399,.22);r.position.set(-3,6,4),this.scene.add(r);let a=this.composer=new po(n);a.addPass(new mo(this.scene,this.camera)),this.bloom=new fs(new Ee(256,256),.34,.6,.95),a.addPass(this.bloom),this.flouH=new fi(Zl),this.flouV=new fi(Zl),a.addPass(this.flouH),a.addPass(this.flouV),this.etalon=new fi(w0),a.addPass(this.etalon),a.addPass(new go),this.tweens=[],this.fx=[],this.niv=null,this.t=0,this.ombres=3,this.alerte=0,this.alerteCible=0,this.fondu=0,this.fonduCible=1,this.resize()}texHalo(){let e=document.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d"),n=t.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.35,"rgba(255,255,255,0.35)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.fillRect(0,0,64,64);let s=new Ns(e);return s.colorSpace=Ft,s}patch(e){let t=this.U;return e.onBeforeCompile=n=>{n.uniforms.uLightA=t.uLightA,n.uniforms.uLightB=t.uLightB,n.uniforms.uMix=t.uMix,n.uniforms.uGrid=t.uGrid,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWPos;
varying vec3 vWNrm;`).replace("#include <project_vertex>",`#include <project_vertex>
vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
vWNrm = normalize(mat3(modelMatrix) * objectNormal);`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uLightA;
uniform sampler2D uLightB;
uniform float uMix;
uniform vec2 uGrid;
varying vec3 vWPos;
varying vec3 vWNrm;`).replace("#include <opaque_fragment>",`
          vec2 lp = (vWPos.xz + vWNrm.xz * 0.45) / uGrid;
          float lit = smoothstep(0.25, 0.75, mix(texture2D(uLightA, lp).r, texture2D(uLightB, lp).r, uMix));
          vec3 nuit = pow(diffuseColor.rgb, vec3(0.65)) * vec3(0.040, 0.058, 0.115);
          outgoingLight = outgoingLight * mix(0.20, 1.0, lit) + nuit * (1.0 - 0.6 * lit) + diffuseColor.rgb * vec3(0.26, 0.19, 0.10) * lit;
          #include <opaque_fragment>`)},e}matSprite(e=0){let t=this.U;return new dt({uniforms:{map:t.map,uLightA:t.uLightA,uLightB:t.uLightB,uMix:t.uMix,uGrid:t.uGrid,uMin:{value:e},uTint:{value:new Te(1,1,1)},uFlash:{value:0}},vertexShader:`uniform vec2 uGrid; varying vec2 vUv; varying vec2 vLp;
        void main(){ vUv = uv; vLp = vec2(modelMatrix[3].x, modelMatrix[3].z) / uGrid; gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform sampler2D map; uniform sampler2D uLightA; uniform sampler2D uLightB; uniform float uMix; uniform float uMin; uniform vec3 uTint; uniform float uFlash;
        varying vec2 vUv; varying vec2 vLp;
        void main(){
          vec4 t = texture2D(map, vUv);
          if (t.a < 0.5) discard;
          float l = smoothstep(0.25, 0.75, mix(texture2D(uLightA, vLp).r, texture2D(uLightB, vLp).r, uMix));
          l = max(l, uMin);
          vec3 c = t.rgb * mix(vec3(0.15, 0.20, 0.38), vec3(0.98, 0.90, 0.78), l) * uTint;
          gl_FragColor = vec4(mix(c, vec3(1.5, 1.4, 1.2), uFlash), 1.0);
        }`,side:Vt})}sprite(e,t=1,n={}){let s=new Xt(1,1);s.translate(0,.5,0);let r=new Qe(s,n.nu?this.matNu:this.matSprite(n.min||0));return r.scale.set(t,t,1),r.rotation.x=-gu,r.userData.frame=null,n.ombre!==!1&&!n.nu&&(r.castShadow=!0,r.customDistanceMaterial=this.matOmbre),this.cadre(r,e,!1),r}cadre(e,t,n){let s=t+(n?"<":"");if(e.userData.frame===s)return;e.userData.frame=s;let[r,a,o,l]=Kl(t);n&&([r,o]=[o,r]);let c=e.geometry.attributes.uv;c.setXY(0,r,l),c.setXY(1,o,l),c.setXY(2,r,a),c.setXY(3,o,a),c.needsUpdate=!0}charger(e){if(this.niv){this.scene.remove(this.niv.g),this.niv.g.traverse(M=>{M.geometry&&M.geometry.dispose(),M.isLight&&M.shadow&&M.shadow.map&&M.shadow.map.dispose()});for(let M of[this.U.uLightA.value,this.U.uLightB.value])M&&M.dispose()}this.tweens.length=0,this.fx.length=0;let t=e.def,n=t.deco||{},s=new bn,r=this.niv={L:e,g:s,portes:[],lampes:[],caisses:[],butin:[],objets:[],gardes:[],joueur:null},a=M=>e.X[M]+.5,o=M=>e.Y[M]+.5,l=(M,A)=>M<0||A<0||M>=e.w||A>=e.h?-1:A*e.w+M,c=(M,A)=>{let N=l(M,A);return N>=0&&e.inside[N]===1},h=(M,A)=>{let N=l(M,A);if(N<0)return!1;let R=e.ch[N];return R==="#"||R===" "||R==="t"||R==="u"},d=(M,A)=>h(M,A)&&e.ch[l(M,A)]!==" ",u=(M,A)=>c(M,A-1)?_u:Jl;r.hMur=M=>u(e.X[M],e.Y[M]);let f=(n.zones||[]).map(([M,A])=>{let[N,R,k,H]=M.split(",").map(Number);return{x1:N,y1:R,x2:k,y2:H,nom:A}}),m=new ps,_=new ps,p=new ps,g={creme:["marbre","marbre2"],brique:["brique","brique2"],pierre:["dalle","dalle2"],boiserie:["m_bois","m_bois2"]}[n.mur||"pierre"];for(let M=0;M<e.h;M++)for(let A=0;A<e.w;A++){let N=l(A,M);if(e.inside[N]){let k=n.sol||"dalle",H=null;for(let Q of f)A>=Q.x1&&A<=Q.x2&&M>=Q.y1&&M<=Q.y2&&(H=Q);H&&!H.nom.startsWith("tapis")&&(k=H.nom);let F=Qt(A,M,1)<.5?k:k+"2";if(m.quad([A,0,M+1],[A+1,0,M+1],[A+1,0,M],[A,0,M],[0,1,0],F,1,Math.floor(Qt(A,M,2)*2)*2),H&&H.nom.startsWith("tapis")){let Q=H.x1===H.x2?1:A===H.x1?0:A===H.x2?2:1,W=H.y1===H.y2?1:M===H.y1?0:M===H.y2?2:1;_.quad([A,.004,M+1],[A+1,.004,M+1],[A+1,.004,M],[A,.004,M],[0,1,0],H.nom+(W*3+Q))}}else if(d(A,M)){let k=u(A,M),H={py:"m_cap"},F=(W,K)=>!d(A+W,M+K)||u(A+W,M+K)<k,Q=g[Qt(A,M,3)<.6?0:1];if(F(0,1)&&(H.pz=Q),F(0,-1)&&(H.nz=Q),F(1,0)&&(H.px=Q),F(-1,0)&&(H.nx=Q),p.boite(A,M,A+1,M+1,0,k,H,Math.min(1,k)),k===Jl&&c(A,M+1)&&e.ch[N]==="#"&&Qt(A,M,7)<.3){let W=n.murs||["tab1","tab3","tab2","tab4"],K=W[Math.floor(Qt(A,M,8)*W.length)];p.quad([A+.2,.22,M+1.012],[A+.8,.22,M+1.012],[A+.8,.82,M+1.012],[A+.2,.82,M+1.012],[0,0,1],K)}}let R=e.ch[N];R==="B"?p.boite(A+.04,M+.08,A+.96,M+.92,0,1.05,{py:"caisse_top",pz:"etagere",nz:"etagere2",px:"m_bois",nx:"m_bois"}):R==="T"?p.boite(A+.08,M+.12,A+.92,M+.88,0,.42,{py:"table",pz:"m_bois",nz:"m_bois",px:"m_bois",nx:"m_bois"},.42):R==="="?p.boite(A,M+.44,A+1,M+.56,0,.85,{pz:"grille",nz:"grille"}):(R==="M"||R==="%")&&p.boite(A+.24,M+.24,A+.76,M+.76,0,.42,{py:"plat_pierre",pz:"m_pierre",nz:"m_pierre",px:"m_pierre",nx:"m_pierre"},.5)}let S=(M,A,N)=>{let R=new Qe(M.geo(),A);return R.receiveShadow=!0,R.castShadow=N,s.add(R),R};S(m,this.matDecor,!1),_.i.length&&S(_,this.matTapis,!1),S(p,this.matDecor,!0);let E=new ps;for(let M=-7;M<e.h+7;M++)for(let A=-10;A<e.w+10;A++){let N=l(A,M);N>=0&&(e.inside[N]||d(A,M))||E.quad([A,-.01,M+1],[A+1,-.01,M+1],[A+1,-.01,M],[A,-.01,M],[0,1,0],Qt(A,M,4)<.5?"dalle":"dalle2",1,Math.floor(Qt(A,M,6)*4))}let b=new Qe(E.geo(),this.matDehors);b.receiveShadow=!0,s.add(b);let C=new Qe(new Xt(200,200),new Bt({color:395021}));C.rotation.x=-Math.PI/2,C.position.set(e.w/2,-.02,e.h/2),s.add(C);for(let M of e.exits){let A=2;for(let R=0;R<4;R++){let k=e.nb[M*4+R];k>=0&&e.inside[k]&&(A=(R+2)%4)}let N=new Qe(new Xt(.7,.7),new Bt({map:this.atlas,transparent:!0,opacity:.5,color:10479792,depthWrite:!1,toneMapped:!1}));this.cadre(N,"chevron",!1),N.rotation.set(-Math.PI/2,0,-A*Math.PI/2),N.position.set(a(M),.012,o(M)),N.userData.pulse=!0,s.add(N),r.sortie=r.sortie||[],r.sortie.push(N)}e.doors.forEach(M=>{let A=e.X[M.i],N=e.Y[M.i],R=!(h(A,N-1)&&h(A,N+1)),k=M.init===2,H=k?"porte_fer":"porte",F=[];for(let Q of[0,1]){let W=new bn,K=xu(.41,.8,R?.17:.3,{all:H,py:H,px:k?"plat_pierre":"caisse_top",nx:k?"plat_pierre":"caisse_top"});K.translate(.205,.4,0);let ee=new Qe(K,this.matDecor);ee.castShadow=!0,ee.receiveShadow=!0,W.add(ee);let xe=Q?.91:.09;R?W.position.set(A+xe,0,N+.5):W.position.set(A+.5,0,N+xe);let Ie=R?Q?Math.PI:0:Q?Math.PI/2:-Math.PI/2,Y=R?Math.PI/2:0;s.add(W),F.push({piv:W,ferme:Ie,ouvert:Y})}r.portes.push({vantaux:F,a:0})}),e.crates.forEach(()=>{let M=new Qe(xu(.86,.8,.86,{all:"caisse",py:"caisse_top"}),this.matDecor);M.castShadow=!0,M.receiveShadow=!0,s.add(M),r.caisses.push({m:M,x:0,z:0})}),e.lamps.forEach(M=>{let A={lp:M,k:0,cible:0,sprite:null,flamme:null,base:3.2*(.75+.22*Math.sqrt(M.r2)),ph:Qt(e.X[M.at],e.Y[M.at],5)*10},N=A.light=new ss(16757865,0,Math.sqrt(M.r2)+2.2,1.5);N.castShadow=!0,N.shadow.mapSize.set(512,512),N.shadow.bias=-.003,N.shadow.normalBias=.03,N.shadow.camera.near=.08,N.shadow.camera.far=14;let R=a(M.at),k=.72,H=o(M.at);if(M.fixed)A.sprite=this.sprite("lustre",.85,{min:.8,ombre:!1}),A.sprite.position.set(R,1.25,H+.1),N.position.set(R,1.2,H),k=1.55,H+=.12;else if(M.wall){let Q=r.hMur(M.at)===_u;R+=vn[M.dir]*.58,H+=yn[M.dir]*.58,A.sprite=this.sprite("torche_off",.8,{min:.5,ombre:!1}),A.sprite.position.set(R,Q?.05:.22,H),N.position.set(a(M.at)+vn[M.dir]*.75,Q?.75:.9,o(M.at)+yn[M.dir]*.75),k=Q?.62:.8}else A.sprite=this.sprite("lampe_off",.95,{min:.45}),A.sprite.position.set(R,0,H+.1),N.position.set(R,1,H+.05),k=.84,H+=.1;let F=A.flamme=new Qe(new Xt(1,1),new Bt({map:this.halo,color:new Te(2.6,1.5,.55),transparent:!0,opacity:0,blending:En,depthWrite:!1,toneMapped:!1}));F.position.set(R,k,H+.04),F.rotation.x=-gu,s.add(A.sprite,N,F),r.lampes.push(A)});let w=t.butin||{main:"bague",bonus:"bourse"};e.loot.forEach(M=>{let A=this.sprite(M.main?w.main:w.bonus,M.main?.72:.6,{min:M.main?.8:.6}),N=M.solid?.42:.02;A.position.set(a(M.i),N,o(M.i)+.08);let R=new Qe(new Xt(1.5,1.5),new Bt({map:this.halo,color:M.main?new Te(.9,.75,.3):new Te(.45,.4,.25),transparent:!0,opacity:.5,blending:En,depthWrite:!1,toneMapped:!1}));R.rotation.x=-Math.PI/2,R.position.set(a(M.i),N+.02,o(M.i)),s.add(A,R),r.butin.push({m:A,halo:R,y0:N,vis:1,ph:Qt(e.X[M.i],e.Y[M.i],9)*6})}),e.items.forEach(M=>{let A=this.sprite(M.kind==="stone"?"caillou":M.kind==="key"?"cle":"fiole",.55,{min:.5});A.position.set(a(M.i),.02,o(M.i)+.08),s.add(A),r.objets.push({m:A,vis:1})}),e.guards.forEach(M=>{let A={base:M.key?"gardecle":"garde",m:null,x:0,z:0,hop:0,ko:0};A.m=this.sprite(A.base,1.06),A.lanterne=new ss(16761466,1.5,3.4,1.4),A.bulle=this.sprite("bulle_q",.5,{nu:!0}),A.bulle.visible=!1,A.chev=new Qe(new Xt(.5,.5),new Bt({map:this.atlas,transparent:!0,opacity:.9,color:16765066,depthWrite:!1,toneMapped:!1})),this.cadre(A.chev,"chevron",!1),A.chev.rotation.x=-Math.PI/2,s.add(A.m,A.lanterne,A.bulle,A.chev),r.gardes.push(A)});let x=r.joueur={m:this.sprite("voleur",1.02),x:0,z:0,hop:0,d:0,vis:1};s.add(x.m),x.fleches=[];for(let M=0;M<4;M++){let A=new Qe(new Xt(.5,.5),new Bt({map:this.atlas,transparent:!0,opacity:.9,color:16771496,depthWrite:!1,toneMapped:!1}));this.cadre(A,"chevron",!1),A.rotation.set(-Math.PI/2,0,-M*Math.PI/2),A.visible=!1,s.add(A),x.fleches.push(A)}{let M=Math.round(e.w*e.h*.8),A=new Float32Array(M*3),N=new Float32Array(M);for(let F=0;F<M;F++)A[F*3]=Qt(F,1,11)*e.w,A[F*3+1]=.15+Qt(F,2,11)*1.3,A[F*3+2]=Qt(F,3,11)*e.h,N[F]=Qt(F,4,11)*6.28;let R=new Ht;R.setAttribute("position",new Zt(A,3)),R.setAttribute("ph",new Zt(N,1));let k=this.U,H=new dt({uniforms:{uLightA:k.uLightA,uLightB:k.uLightB,uMix:k.uMix,uGrid:k.uGrid,uTime:k.uTime,uPx:{value:1}},vertexShader:`uniform sampler2D uLightA; uniform sampler2D uLightB; uniform float uMix; uniform vec2 uGrid; uniform float uTime; uniform float uPx; attribute float ph; varying float vA;
          void main(){ vec3 p = position; p.x += sin(uTime * 0.21 + ph) * 0.35; p.y += sin(uTime * 0.33 + ph * 1.7) * 0.18; p.z += cos(uTime * 0.17 + ph * 0.6) * 0.3;
            vec2 lp = p.xz / uGrid; float l = mix(texture2D(uLightA, lp).r, texture2D(uLightB, lp).r, uMix);
            vA = smoothstep(0.45, 0.95, l) * (0.16 + 0.14 * sin(uTime * 0.8 + ph * 3.0));
            vec4 mv = viewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = uPx * 34.0 / -mv.z; }`,fragmentShader:"varying float vA; void main(){ float d = length(gl_PointCoord - 0.5); if (d > 0.5) discard; gl_FragColor = vec4(vec3(1.6, 1.3, 0.9) * vA * smoothstep(0.5, 0.1, d), 1.0); }",transparent:!0,blending:En,depthWrite:!1});r.poussiere=new Ds(R,H),r.poussiere.frustumCulled=!1,s.add(r.poussiere)}let U=e.w*_o,V=e.h*_o,D=()=>{let M=new es(new Uint8Array(U*V),U,V,js);return M.magFilter=M.minFilter=wt,M.needsUpdate=!0,M};this.U.uLightA.value=D(),this.U.uLightB.value=D(),this.U.uGrid.value.set(e.w,e.h),r.tw=U,r.th=V,this.scene.add(s),this.cible.set(e.w/2,0,e.h/2),this.regard.copy(this.cible),this.cadrer(),this.fondu=0,this.fonduCible=1,this.alerte=0,this.alerteCible=0}carteLumiere(e){let t=this.niv,n=t.L,s=vc(n,e),r=n.w,a=n.h,o=new Uint8Array(r*a);for(let m=0;m<n.n;m++){if(n.inside[m]){o[m]=s[m];continue}let _=n.X[m],p=n.Y[m],g=0;for(let S=-1;S<=1&&!g;S++)for(let E=-1;E<=1;E++){let b=_+E,C=p+S;if(b>=0&&C>=0&&b<r&&C<a&&n.inside[C*r+b]&&s[C*r+b]){g=1;break}}o[m]=g}let l=t.tw,c=t.th,h=new Float32Array(l*c),d=new Float32Array(l*c),u=new Uint8Array(l*c);for(let m=0;m<c;m++)for(let _=0;_<l;_++)h[m*l+_]=o[(m/_o|0)*r+(_/_o|0)];let f=[1,2,3,2,1];for(let m=0;m<c;m++)for(let _=0;_<l;_++){let p=0;for(let g=-2;g<=2;g++)p+=f[g+2]*h[m*l+Math.min(l-1,Math.max(0,_+g))];d[m*l+_]=p/9}for(let m=0;m<c;m++)for(let _=0;_<l;_++){let p=0;for(let g=-2;g<=2;g++)p+=f[g+2]*d[Math.min(c-1,Math.max(0,m+g))*l+_];u[m*l+_]=Math.round(p/9*255)}return u}majLumiere(e,t){let n=this.U.uLightA.value,s=this.U.uLightB.value,r=this.carteLumiere(e);if(t)n.image.data.set(r),s.image.data.set(r),this.U.uMix.value=1;else{let a=this.U.uMix.value,o=n.image.data,l=s.image.data;for(let c=0;c<o.length;c++)o[c]=o[c]+(l[c]-o[c])*a;l.set(r),this.U.uMix.value=0}n.needsUpdate=!0,s.needsUpdate=!0}tween(e,t,n=0){this.tweens.push({t0:this.t+n,dur:Math.max(1,e),fn:t})}finir(){for(let e of this.tweens)e.fn(1);this.tweens.length=0}poser(e){let t=this.niv,n=t.L;this.finir();for(let s of this.fx)this.niv.g.remove(s.m);this.fx.length=0,t.joueur.x=n.X[e.p]+.5,t.joueur.z=n.Y[e.p]+.5,t.joueur.hop=0,t.joueur.d=2,t.joueur.vis=1,t.joueur.dx=0,t.joueur.dz=0,t.gardes.forEach((s,r)=>{let a=e.g[r*rt+st];s.x=n.X[a]+.5,s.z=n.Y[a]+.5,s.hop=0,s.ko=e.g[r*rt+xt]===rn?1:0,s.signe=null,s.flash=0}),t.caisses.forEach((s,r)=>{s.x=n.X[e.cr[r]]+.5,s.z=n.Y[e.cr[r]]+.5}),t.portes.forEach((s,r)=>{s.a=e.doors[r]===1?1:0}),t.lampes.forEach((s,r)=>{s.k=s.cible=e.lamps>>r&1}),t.butin.forEach((s,r)=>{s.vis=e.loot>>r&1?0:1}),t.objets.forEach((s,r)=>{s.vis=e.items>>r&1?0:1}),this.S=e,this.majLumiere(e,!0),this.alerteCible=e.status===1?1:0,this.viser(!1),this.ombres=4}jouer(e,t,n){let s=this.niv,r=s.L;this.finir();let a=s.joueur,o=u=>r.X[u]+.5,l=u=>r.Y[u]+.5,c=(u,f,m,_)=>{let p=u.x,g=u.z;p===f&&g===m||this.tween(n,S=>{let E=xo(S);u.x=p+(f-p)*E,u.z=g+(m-g)*E,u.hop=_*Math.sin(Math.PI*S)})},h=(u,f=.22)=>{a.d=u,this.tween(n,m=>{let _=Math.sin(Math.PI*m)*f;a.dx=vn[u]*_,a.dz=yn[u]*_})};for(let u of t)switch(u.type){case"move":a.d=u.dir;break;case"nope":h(u.dir,.12);break;case"ko":h(u.dir,.3),s.gardes[u.gi].flash=1,this.tween(n*2,f=>{s.gardes[u.gi].flash=1-f});break;case"unlock":case"loot":case"push":u.dir!==void 0&&u.type!=="push"&&h(u.dir);break;case"door":u.by==="p"&&h(u.dir,.15);break;case"lamp":u.by==="p"&&h(u.dir,.2);break;case"throw":{a.d=u.dir;let f=this.sprite("caillou",.4,{min:.6});s.g.add(f);let m=o(u.from),_=l(u.from),p=o(u.to),g=l(u.to),S={m:f};this.fx.push(S),this.tween(n*1.3,E=>{f.position.set(m+(p-m)*E,.45+Math.sin(Math.PI*E)*.8-.4*E,_+(g-_)*E),E>=1&&(s.g.remove(f),this.fx.splice(this.fx.indexOf(S),1))});break}case"noise":this.onde(o(u.at),l(u.at),u.r,n);for(let f of u.heard)this.signe(f,"bulle_q",900);break;case"notice":this.signe(u.gi,"bulle_x",900);break;case"wake":s.gardes[u.gi].flash=.7,this.tween(400,f=>{s.gardes[u.gi].flash=.7*(1-f)});break;case"caught":this.rayon(u.gi,e),this.signe(u.gi,"bulle_x",1e9);break;default:break}c(a,o(e.p),l(e.p),.1),s.gardes.forEach((u,f)=>{let m=e.g[f*rt+st];c(u,o(m),l(m),.06);let _=e.g[f*rt+xt]===rn?1:0;if(_!==u.ko){let p=u.ko;this.tween(n*1.5,g=>{u.ko=p+(_-p)*xo(g)})}}),s.caisses.forEach((u,f)=>{let m=o(e.cr[f]),_=l(e.cr[f]),p=u.x,g=u.z;(p!==m||g!==_)&&this.tween(n,S=>{let E=xo(S);u.x=p+(m-p)*E,u.z=g+(_-g)*E})}),s.portes.forEach((u,f)=>{let m=e.doors[f]===1?1:0,_=u.a;_!==m&&this.tween(n*1.4,p=>{u.a=_+(m-_)*xo(p)})}),s.lampes.forEach((u,f)=>{u.cible=e.lamps>>f&1}),s.butin.forEach((u,f)=>{(e.loot>>f&1?0:1)!==u.vis&&this.tween(n*1.6,_=>{u.vis=1-_})}),s.objets.forEach((u,f)=>{(e.items>>f&1?0:1)!==u.vis&&this.tween(n,_=>{u.vis=1-_})}),e.status===2&&this.tween(n*2.5,u=>{a.vis=1-u},n*.6),this.S=e,this.majLumiere(e,!1);let d=0;this.tween(n,u=>{this.U.uMix.value=d+(1-d)*u}),this.alerteCible=e.status===1?1:0,this.ombres=3}signe(e,t,n){let s=this.niv.gardes[e];s.signe=t,s.signeFin=this.t+n}onde(e,t,n,s){let r=this.niv,a=new Qe(new Bs(.82,1,48),new Bt({color:new Te(1.2,1.1,.8),transparent:!0,opacity:.8,depthWrite:!1,toneMapped:!1,side:Vt}));a.rotation.x=-Math.PI/2,a.position.set(e,.03,t),r.g.add(a);let o={m:a};this.fx.push(o);let l=.6+n*.42;this.tween(Math.max(520,s*3),c=>{let h=.2+l*Math.sqrt(c);if(a.scale.set(h,h,h),a.material.opacity=.75*(1-c),c>=1){r.g.remove(a),a.geometry.dispose();let d=this.fx.indexOf(o);d>=0&&this.fx.splice(d,1)}})}rayon(e,t){let n=this.niv,s=n.L,r=t.g[e*rt+st],a=new B(s.X[r]+.5,.62,s.Y[r]+.5),o=new B(s.X[t.p]+.5,.5,s.Y[t.p]+.5),l=Math.max(.01,a.distanceTo(o)),c=new Qe(new Xt(1,.09),new Bt({color:new Te(3,.9,.5),transparent:!0,opacity:.9,blending:En,depthWrite:!1,depthTest:!1,toneMapped:!1,side:Vt}));c.position.copy(a).add(o).multiplyScalar(.5),c.scale.x=l,c.rotation.order="YXZ",c.rotation.y=-Math.atan2(o.z-a.z,o.x-a.x),c.rotation.x=-Math.PI/2+.6,n.g.add(c),this.fx.push({m:c})}viser(e){let t=this.niv&&this.niv.joueur;t&&(t.vise=!!e)}cadrer(){if(!this.niv)return;let e=this.niv.L,t=this.camera,n=new B(0,Math.sin(mu),Math.cos(mu)),s=new B(e.w/2,0,e.h/2+.2),r=[];for(let u of[0,e.w])for(let f of[0,e.h])r.push(new B(u,0,f)),r.push(new B(u,Jl+.3,f));let a=.95,o=.64,l=-.62,c=u=>{t.position.copy(s).addScaledVector(n,u),t.lookAt(s),t.updateMatrixWorld(),t.updateProjectionMatrix();for(let f of r){let m=f.clone().project(t);if(Math.abs(m.x)>a||m.y>o||m.y<l)return!1}return!0},h=4,d=120;for(let u=0;u<30;u++){let f=(h+d)/2;c(f)?d=f:h=f}this.dist=d,this.dirCam=n,this.centre=s,this.regard.copy(s)}resize(){let e=this.canvas.clientWidth||window.innerWidth,t=this.canvas.clientHeight||window.innerHeight;this.renderer.setSize(e,t,!1),this.composer.setSize(e,t),this.camera.aspect=e/t,this.camera.updateProjectionMatrix();let n=this.renderer.getPixelRatio();this.flouH.uniforms.uDir.value.set(1/(e*n),0),this.flouV.uniforms.uDir.value.set(0,1/(t*n)),this.flouH.uniforms.uMax.value=this.flouV.uniforms.uMax.value=2.3*n*Math.max(.6,t/900),this.pxScale=t*n/900,this.cadrer(),this.ombres=3}frame(e){let t=Math.min(.1,(e-this.t)/1e3||0);this.t=e;let n=this.niv;if(!n||!this.S)return;let s=n.L,r=this.S,a=e/1e3;this.U.uTime.value=a;let o=this.tweens.length>0;for(let h=0;h<this.tweens.length;h++){let d=this.tweens[h],u=(e-d.t0)/d.dur;if(!(u<0)&&(d.fn(Math.min(1,u)),u>=1)){let f=this.tweens.indexOf(d);f>=0&&this.tweens.splice(f,1),h--}}let l=n.joueur;if(l.m.position.set(l.x+(l.dx||0),l.hop,l.z+.1+(l.dz||0)),this.cadre(l.m,l.d===0?"voleur_dos":l.d===2?"voleur":"voleur_cote",l.d===3),l.m.visible=l.vis>.02,l.m.scale.set(1.02*(.4+.6*l.vis),1.02*l.vis,1),l.fleches.forEach((h,d)=>{if(h.visible=!!l.vise,l.vise){let u=.72+.06*Math.sin(a*7);h.position.set(l.x+vn[d]*u,.03,l.z+yn[d]*u)}}),n.gardes.forEach((h,d)=>{let u=r.g[d*rt+an],f=r.g[d*rt+xt],m=h.m;this.cadre(m,h.base+(u===0?"_dos":u===2?"":"_cote"),u===3),m.rotation.z=-h.ko*Math.PI/2,m.position.set(h.x-h.ko*.42,h.hop+h.ko*.34,h.z+.1),m.material.uniforms.uFlash.value=h.flash||0,m.material.uniforms.uTint.value.setScalar(1-.25*h.ko),h.lanterne.position.set(h.x+vn[u]*.2,.7,h.z+.2+yn[u]*.2),h.lanterne.intensity=(1-h.ko)*(1.5+.12*Math.sin(a*9+d*2)),h.chev.visible=h.ko<.5,h.chev.position.set(h.x+vn[u]*.46,.02,h.z+yn[u]*.46),h.chev.rotation.z=-u*Math.PI/2;let _=null;h.signe&&e<h.signeFin?_=h.signe:f===rn?_="bulle_z":f===gs?_="bulle_q":(f===xr||f===vr)&&(_="bulle_x"),h.bulle.visible=!!_,_&&(this.cadre(h.bulle,_,!1),h.bulle.position.set(h.x-h.ko*.2,.95-h.ko*.35+.05*Math.sin(a*4+d),h.z-.25))}),n.caisses.forEach(h=>h.m.position.set(h.x,.4,h.z)),n.portes.forEach(h=>{for(let d of h.vantaux)d.piv.rotation.y=d.ferme+(d.ouvert-d.ferme)*h.a*.96}),n.lampes.forEach(h=>{h.k+=(h.cible-h.k)*Math.min(1,t*12);let d=.9+.07*Math.sin(a*11+h.ph)+.05*Math.sin(a*23.7+h.ph*2)+.03*Math.sin(a*5.3+h.ph);h.light.intensity=h.base*h.k*d;let u=h.cible>.5;h.lp.wall?this.cadre(h.sprite,u?Math.floor(a*7+h.ph)%2?"torche_on1":"torche_on2":"torche_off",!1):h.lp.fixed||this.cadre(h.sprite,u?"lampe_on":"lampe_off",!1),h.sprite.material.uniforms.uMin.value=h.lp.fixed?.8:.35+.55*h.k,h.flamme.material.opacity=(h.lp.fixed?.32:.5)*h.k*d;let f=(h.lp.fixed?1.1:.8)*(.9+.2*d);h.flamme.scale.set(f,f,1)}),n.butin.forEach(h=>{h.m.visible=h.vis>.02,h.m.position.y=h.y0+.05+.04*Math.sin(a*2.2+h.ph)+(1-h.vis)*.7,h.halo.material.opacity=(.32+.12*Math.sin(a*2.2+h.ph))*h.vis}),n.objets.forEach(h=>{h.m.visible=h.vis>.02,h.m.scale.setScalar(.55*h.vis)}),n.sortie)for(let h of n.sortie)h.material.opacity=.32+.2*Math.sin(a*2.6);n.poussiere.material.uniforms.uPx.value=this.pxScale*(26/this.dist)*3.2,this.regard.lerp(new B(this.centre.x+(l.x-this.centre.x)*.08,0,this.centre.z+(l.z-this.centre.z)*.08),Math.min(1,t*3));let c=this.alerte>.02&&this.alerte<.9?(1-this.alerte)*.05:0;this.camera.position.copy(this.regard).addScaledVector(this.dirCam,this.dist),this.camera.position.x+=Math.sin(a*61)*c,this.camera.position.y+=Math.cos(a*53)*c,this.camera.lookAt(this.regard),this.alerte+=(this.alerteCible-this.alerte)*Math.min(1,t*6),this.fondu+=(this.fonduCible-this.fondu)*Math.min(1,t*5),this.etalon.uniforms.uAlerte.value=this.alerte*.55,this.etalon.uniforms.uFondu.value=this.fondu,(o||this.ombres>0)&&(this.renderer.shadowMap.needsUpdate=!0,o||this.ombres--),this.composer.render()}};var vu="data:audio/mpeg;base64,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";var yu="data:audio/mpeg;base64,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";var Mu="data:audio/mpeg;base64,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";var Su="data:audio/mpeg;base64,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";var bu="data:audio/mpeg;base64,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sPUIVmv+q6caQyXkV3XCHWJmivhL1TAAAAATwATs6lMlQAswyiaxYv4JGSGTOQ4p8qxEYmANPYJB79xiVOKzVvnTTNsy9kDPhQ0Pw6+geALhBCDOcSgsBFuJpcpCzBoJaKoXX8E+2tR2z/b/0Sr/+1LE54ALmN9Np5h20X+U5/T0jtDV/k/qigSBCHABTSmjbAuaNobLueqHQg7TWRCB6+oNDGrRRKU6cBrscZk+zXlpFkQ0tx1D2NEW1NtjIhEj172Z90UQmKNOpLptjviJTTLcTqkmRUHBMHz1Ag6zIlRfwC02QAAAowA5IYuReHIZ6wOQVisVvGqyRbyQ70A+StqfT0OjammJsqbA2yeiCsFQLSNyTmTUaBEwkFkegljIAdiiaGJrXj0n82UcN9Eumxrz85tUVGctF5WIQnkplv/7UsTnAQuY90VHsKvRcZWmaPMiwbRjmIIAFeqzxxHUcgAgPCUDaIqk0xBqOo9ILC1hUVVLR0AoAziocR9HoCQjGT1j2AhVUMAqTGTGtUBElh4LA0DSn1qDpbWMOkdTzv8Oyy53K//+wTf/881MQU1FMy4xMDCqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqEEOhSJw9kglmB2ngZXJUy+vJE/T+L6XYwSqKMmBRlCZxmnYA4IBsSE59lEQlipwu//tSxOgBi9DpMUfgZ8FpkuVph5qIUOLqLwNAyEhIHgZBoJCwOGjISFhYXmRYWFWGVC4qz/FRUV4qKC3ULf9QsL9QqK9YqzioqKVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+1LE6YIL0K8m5+DJgVIOpGTGDPhVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/7UsTUA8yUZLAGPSzAAAA0gAAABFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV";var Uu="data:audio/mpeg;base64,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";var Tu="data:audio/mpeg;base64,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";var Eu="data:audio/mpeg;base64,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";var Au="data:audio/mpeg;base64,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+9DlVSVWdoiDAAAA8P/7UsQEgIokxz38NIABOpmlIDSOcRidER9rDlCgJNCnqf2qmsaRFkRM/GdQoRSSkset/KUrTIRCKg0RItmqhjvvI3///1pSlXU75JVs7mktFpEs0CqTx3N94WAhV4kFaAIZiQwq/xiunSoDWPEJF5UFmzyZbMJioGclxTN6rJweCwLkqEHwiRGj5XJfpocalL7sWYrTTJbk1pKmxAsrZCCLB0hzYVGlYfXPf+kBJyNwAAIGRgtQggnV1dbn5VDFCHZUqjKj7EwxspFrCPCwGIBC//tSxBKACJDRK6EEZEEvmmPkYI+AjwVvVrE6pvYg9jf0kNPghVM1JmNg4JM3dCHU///V4cAACgAAZSo+kCpi/5h9tv7MWqUaN5DyD6UUaRGnhKrRh7ZCWetG1aUDlMg8FeA2HRgJk2pS1wwdFIaqM18uhBlzFiN3+r/rS0v1//0qCc6PpFSRhe6qXZn+3tQg23UNRxLIgvOoWmGpNscIRVaID1VpKYC0pFBY9b6W4M09cFfamGMSEgqNJDQOkopt8sTkHufq/R6z9Y0NVho0RjL/+1LEKAIJQL8aJJhpwSyaI1STDPh1zS/M8TcvtZ7ZPMZCRK46Hs89nJtDUUpOLAFUs8dmPum4UMMhObPDbWdIiZ+lQTVJhDYYKYZu3zPUm7hX93f0149nIYpVIg2IR8uG2JL3f5WV0RYV1ChHZOjb64ulGFkAcv/0uCOBSNjgozmeZY+gJztLnv1KUi/zkjm+opoQGkGSRZLLH6HxX6fJP9pD+V/0gttKLGo4ceIXtUW6OqOBVIESYDBQa6gjDal1UOZCsjlNulGgpQNGjQNElv/7UsQ7AglkzRgEmGuBBI+jpGKM6OfEpUOqTPB0skrNfxKxD/+//6bP6msVEAGapARYYkWJqsao1JQTky6sCDwVGAUWNBXCoCJAySfX6AkBSP6yISHlRG6EgSJPi5Yk+LGmVpFgL/CpkJdDPj3ckFQElUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//tSxFKDyLA4/kGYYkAAADSAAAAEVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU=";var wu="data:audio/mpeg;base64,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";var Ru="data:audio/mpeg;base64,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";var Cu="data:audio/mpeg;base64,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qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqr/+1LErYMJeIMYR7BpgRSL4wjEjZCqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqv/7UsTDA8h4NPREpGGAAAA0gAAABKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq";var Pu="data:audio/mpeg;base64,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";var Iu="data:audio/mpeg;base64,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/qolAAMyAzBwZE8HIWJMpLEE4aWsooopVHTM7JQgzp2GMODj7jpUdqbiYfwOKgRqj+TykmUHkFCNDN7C//tSxF8CCYybFk0kZQDcimQpkIyoPo9YU5BHQaD39NQvf9btTKAekeTmIHJseV8OHBr6P9xZUYvXJgVyDWXYGIAA5vCK7b0ORsllEop5hrmDXWEHnWBO2JF+rY3L3vmE9PJxeTud8C2e3KUABW3HGi0g46eQwZ4oiSKS28nYcjSFXZFcYKO9Mczyc9MydOSH0GwsgqPCR0309n13/TZPIf6ft6Lf9X6y0AQ4ymVU8WJyECwxyZd3B+35FKYM+wr5eCUDeuHFIBVRgEMhcFFioTD/+1LEewNJLIsYTKRhARkQIwmTDHjw4XPJqS9EwejyK2vRHHnjBKar2+1urm5tC1hse7f/+4PKUABjERQfGRtEC7All0m1UhS42hXtQoz7w7RRhBOGcExggIsBQgQOjQk1YeBUuEzgpDD1JDZUKDkOetiCKL7XNjY6lSVX9Bi6NDiks3q9e0q8IKG48Kib7VsgiGgtM84d2UX1edN0/VWoKnmKdL1H7Z+ZqlKNLaaGPEpk+Y9e9kW/7WGi0qihvtRW9LW7q/3+6+SqADdq1AZzwP/7UsSRAgeQhSNMCGHBK4ziyZMMaCQVi6RIq5B3RKZkcS3kpb6dPfgwvBgHBOwa8HgQC4gBQnRayoZjble1n6Eop2/Z9dzG9S9nmgBaoICIyCQ7JSaUFWdRqLJCUaEgqGhEIipYedDQdEoiLLnjp0igsW507qzuV8iSI/pR7G05485iEexsqtT/UVXVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//tSxKsDCgRZEi0kYUEIjiLJgZi4VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+1LEv4IHoFUczCRggQCD4cj2GAhVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVQ==";var Du="data:audio/mpeg;base64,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";var Lu="data:audio/mpeg;base64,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8Odd29no9/in3ot+5v/7UsSDgglUeyNMMa7BCw/kKDwhYP6vQLWaPZT7aglJuJqMj0DHEAAyQ3uVAK4I0T3Smq/LJLH2ob1NJNoCsTlVun/J7uLxi41jD8yJCxO3jblW7F7PjtHo6v/V//8sZCIJ0Rc1wTwYjPGvhzrZ6IeDpxNmRADC9fOoIML0WAzlqJilBbOkmzk8e/C4Q+40PcIcvTFbwgaTWQgRqccQSCw3DnQp3q/+v/v///gkAABggtkuB6x5IxH2421tcGIlXZUxJgTv7aDLi4LMU6J1y1HC//tSxJqDCCB7GkTlqkEEDeLJlZngZ9/2dSZmZll1CgJKwUYCpkt+W52j//63f9yv//6gAKkIaRgt50I9KKpDREWOljpRGomWEQ2SH2ZahIiIqcTUXSKjQ0Rkj2QZWSeziqcqKiooHjQ8VFn/xVP//9Yp/ULs///1CtVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+1LEt4AIOIke4ckJgTST4wTHmDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/7UsTOAggwmyFFmHKBGopdSPSk4FVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV";var Nu="data:audio/mpeg;base64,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qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqv/7UsS+AghMWx1MPMMBKpBjGZSN2Kqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//tSxNWCDCSFHSywzMEwiiKA9JnBqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqo=";var Fu="data:audio/mpeg;base64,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";var $0={pas1:vu,pas2:yu,pas3:Mu,porte_o:Su,porte_g:bu,porte_f:Uu,verrou:Tu,lampe:Eu,butin:Au,butin2:wu,objet:Ru,lancer:Cu,caillou:Pu,chute:Iu,coup:Du,caisse:Lu,alerte:Nu,refus:Fu};function Y0(i){let e=atob(i.slice(i.indexOf(",")+1)),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t.buffer}var yo=class{constructor(){this.ctx=null,this.buf={},this.muet=!1,this.pas=0}reveil(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(e)try{this.ctx=new e,this.gain=this.ctx.createGain(),this.gain.gain.value=.8,this.gain.connect(this.ctx.destination);for(let[t,n]of Object.entries($0))try{this.ctx.decodeAudioData(Y0(n),s=>{this.buf[t]=s},()=>{})}catch{}}catch{this.ctx=null}}jouer(e,t=1,n=0,s=1){if(this.muet||!this.ctx||!this.buf[e])return;let r=this.ctx.createBufferSource();r.buffer=this.buf[e],r.playbackRate.value=s;let a=this.ctx.createGain();a.gain.value=t,r.connect(a),a.connect(this.gain),r.start(this.ctx.currentTime+n/1e3)}marche(){this.pas=(this.pas+1)%3,this.jouer("pas"+(this.pas+1),.55,0,.95+.1*this.pas)}note(e,t,n,s="triangle",r=.16){if(this.muet||!this.ctx)return;let a=this.ctx.createOscillator(),o=this.ctx.createGain(),l=this.ctx.currentTime+t;a.type=s,a.frequency.value=e,o.gain.setValueAtTime(0,l),o.gain.linearRampToValueAtTime(r,l+.015),o.gain.exponentialRampToValueAtTime(8e-4,l+n),a.connect(o),o.connect(this.gain),a.start(l),a.stop(l+n+.05)}victoire(){[392,494,587,784,988].forEach((e,t)=>this.note(e,t*.09,.5)),this.note(1175,.5,.9,"sine",.12)}repere(){this.jouer("alerte",.7),this.note(196,0,.7,"sawtooth",.1),this.note(207.6,.02,.8,"sawtooth",.1),this.note(98,.05,1,"square",.07)}doute(){this.note(660,0,.12,"sine",.1),this.note(880,.09,.18,"sine",.1)}eveil(){this.note(880,0,.1,"square",.05),this.note(1320,.07,.16,"square",.05)}menu(){this.note(520,0,.08,"sine",.07)}};var Ou="le-casse.v1",Bu=()=>({v:1,debloque:1,cat:"any",dernier:0,muet:!1,niveaux:{}}),Mo=class{constructor(){this.d=Bu();try{let e=window.localStorage.getItem(Ou);if(e){let t=JSON.parse(e);t&&t.v===1&&(this.d=Object.assign(Bu(),t))}}catch{}}save(){try{window.localStorage.setItem(Ou,JSON.stringify(this.d))}catch{}}fiche(e,t){let n=this.d.niveaux[e]=this.d.niveaux[e]||{};return n[t]=n[t]||{best:null,code:"",n:0,hist:[]}}essai(e,t,n,s,r){let a=this.fiche(e,t);a.n++,a.hist.push({n:a.n,r:n,t:s}),a.hist.length>60&&a.hist.splice(0,a.hist.length-60);let o=!1;return n==="ok"&&((a.best===null||s<a.best)&&(a.best=s,a.code=r,o=!0),e+1>this.d.debloque&&(this.d.debloque=e+1)),this.save(),o}best(e,t){let n=this.d.niveaux[e];return n&&n[t]?n[t].best:null}total(e,t){let n=0,s=0;for(let r=1;r<=t;r++){let a=this.best(r,e);a!==null&&(n+=a,s++)}return{somme:n,faits:s,complet:s===t}}};var ht=i=>document.getElementById(i),So={any:"any%",cent:"100 %"};function bo(i,e=""){let t=$t.frames[i],n=-(t[0]*$t.cell+1)*2,s=-(t[1]*$t.cell+1)*2;return`<i class="ic ${e}" style="background-position:${n}px ${s}px"></i>`}var Uo=class{constructor(e,t,n){this.niveaux=t,this.store=n;let s=document.createElement("style");s.textContent=`.ic{background-image:url(${e});background-size:${$t.w*2}px ${$t.h*2}px}`,document.head.appendChild(s),ht("touches").innerHTML=[["Fl\xE8ches / ZQSD","se d\xE9placer"],["Espace","attendre"],["Maj + direction","agir"],["F puis direction","lancer"],["R","recommencer"],["Tab","any% \u2194 100 %"],["\xC9chap","menu"],["M","son"]].map(([r,a])=>`<span><kbd>${r}</kbd> ${a}</span>`).join("")}hud(e){let{def:t,L:n,S:s,cat:r}=e,a=this.store,o=this.niveaux.length;ht("titre").textContent=`Casse ${t.id} / ${o}`,ht("nom").textContent=t.nom,ht("lieu").textContent=t.lieu,ht("tours").textContent=s.t,ht("cat").textContent=So[r],ht("cat").className="badge "+r;let l=a.best(t.id,r);ht("record").textContent=l===null?"record \u2014":`record ${l}`;let c="";n.loot.forEach((d,u)=>{let f=s.loot>>u&1,m=d.main||r==="cent";c+=`<span class="obj ${f?"pris":""} ${m?"":"hors"}">${bo(d.main?t.butin.main:t.butin.bonus)}</span>`}),ht("butin").innerHTML=c;let h="";s.st>0&&(h+=`<span class="inv">${bo("caillou")}<b>${s.st}</b></span>`),s.k>0&&(h+=`<span class="inv">${bo("cle")}<b>${s.k}</b></span>`),s.ko>0&&(h+=`<span class="inv">${bo("fiole")}<b>${s.ko}</b></span>`),ht("sac").innerHTML=h,ht("vise").style.display=e.vise?"block":"none",this.panneau(e)}panneau(e){let{def:t,cat:n}=e,s=this.store,r=this.niveaux.length,a=s.fiche(t.id,n),o=s.best(t.id,"any"),l=s.best(t.id,"cent"),c=s.total("any",r),h=s.total("cent",r),d=m=>m.faits===0?"\u2014":m.somme+(m.complet?"":` <small>(${m.faits}/${r})</small>`),u=`<div class="bloc"><h3>Ce casse</h3>
      <table><tr><th></th><th>en cours</th><th>record</th></tr>
      <tr class="${n==="any"?"actif":""}"><td>any%</td><td>${n==="any"?e.S.t:"\xB7"}</td><td>${o===null?"\u2014":o}</td></tr>
      <tr class="${n==="cent"?"actif":""}"><td>100 %</td><td>${n==="cent"?e.S.t:"\xB7"}</td><td>${l===null?"\u2014":l}</td></tr></table></div>
      <div class="bloc"><h3>Total des ${r} casses</h3>
      <table><tr><th></th><th>record</th></tr><tr><td>any%</td><td>${d(c)}</td></tr><tr><td>100 %</td><td>${d(h)}</td></tr></table></div>
      <div class="bloc"><h3>Essais sur ce casse \u2014 ${So[n]}${a.n?` (${a.n})`:""}</h3><ol class="essais">`,f=a.hist.slice(-8).reverse();f.length||(u+='<li class="rien">aucun essai termin\xE9</li>');for(let m of f){let _=m.r==="ok"?`r\xE9ussi en <b>${m.t}</b>`:m.r==="pris"?`rep\xE9r\xE9 au tour ${m.t}`:`abandon au tour ${m.t}`;u+=`<li class="${m.r}${m.r==="ok"&&m.t===a.best?" top":""}"><span>n\xB0 ${m.n}</span> ${_}</li>`}u+="</ol></div>",ht("panneau").innerHTML=u}cacher(){ht("ecran").className="",ht("ecran").innerHTML="",ht("bandeau").className=""}bandeau(e,t){ht("bandeau").innerHTML=`<b>${e}</b><span>${t}</span>`,ht("bandeau").className="vu"}victoire(e,t,n,s){let{def:r,cat:a,S:o}=e,l=s?"":"<span><kbd>Entr\xE9e</kbd> casse suivant</span>";ht("ecran").innerHTML=`<div class="carte gagne">
      <h2>Casse r\xE9ussi</h2>
      <p class="lieu">${r.nom}</p>
      <p class="score"><b>${o.t}</b> tours <em class="badge ${a}">${So[a]}</em></p>
      <p class="rec">${t?n===null?"Premier temps enregistr\xE9":`Nouveau record ! (ancien : ${n})`:`Record : ${this.store.best(r.id,a)}`}</p>
      <p class="aide">${l}<span><kbd>R</kbd> rejouer</span><span><kbd>Tab</kbd> any% \u2194 100 %</span><span><kbd>\xC9chap</kbd> menu</span></p></div>`,ht("ecran").className="vu leger"}menu(e,t,n){let s=this.store,r=this.niveaux.length,a=s.total("any",r),o=s.total("cent",r),l=d=>d.faits===0?"\u2014":`${d.somme}${d.complet?"":` (${d.faits}/${r})`}`,c=`<div class="carte menu"><h1>Le Casse</h1><p class="sous">six casses \xB7 au tour par tour</p><table class="niveaux">
      <tr><th></th><th></th><th>any%</th><th>100 %</th></tr>`;this.niveaux.forEach((d,u)=>{let f=d.id<=s.d.debloque,m=s.best(d.id,"any"),_=s.best(d.id,"cent");c+=`<tr data-i="${u}" class="${f?"ouvert":"ferme"} ${u===e?"sel":""}"><td class="num">${d.id}</td>
        <td class="nm">${f?`${d.nom}<small>${d.lieu}</small>`:"\xB7 \xB7 \xB7<small>verrouill\xE9</small>"}</td>
        <td>${m===null?"\u2014":m}</td><td>${_===null?"\u2014":_}</td></tr>`}),c+=`<tr class="total"><td></td><td class="nm">Total</td><td>${l(a)}</td><td>${l(o)}</td></tr></table>
      <p class="aide"><span><kbd>\u2191</kbd><kbd>\u2193</kbd> choisir</span><span><kbd>Entr\xE9e</kbd> jouer</span><span><kbd>Tab</kbd> cat\xE9gorie : <em class="badge ${t}">${So[t]}</em></span></p></div>`;let h=ht("ecran");h.innerHTML=c,h.className="vu",h.querySelectorAll("tr.ouvert").forEach(d=>d.addEventListener("click",()=>n(parseInt(d.dataset.i,10))))}erreur(e){ht("ecran").innerHTML=`<div class="carte"><h2>Impossible de d\xE9marrer</h2><p>${e}</p></div>`,ht("ecran").className="vu"}};var jl="data:image/png;base64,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";var Ql=150,zu={ArrowUp:0,KeyW:0,ArrowRight:1,KeyD:1,ArrowDown:2,KeyS:2,ArrowLeft:3,KeyA:3};function Z0(i){let e=new Mo,t=new Uo(jl,hn,e),n;try{n=new vo(document.getElementById("scene"),i)}catch{t.erreur("WebGL est indisponible dans ce navigateur.");return}let s=new yo;s.muet=!!e.d.muet;let r=hn.map(_=>xc(_)),a={mode:"menu",idx:Math.min(e.d.dernier||0,hn.length-1),sel:0,cat:e.d.cat==="cent"?"cent":"any",def:null,L:null,S:null,code:"",vise:!1,dernierCoup:0};a.sel=a.idx;function o(_){a.idx=_,a.def=hn[_],a.L=r[_],e.d.dernier=_,e.save(),n.charger(a.L),a.mode="jeu",l()}function l(){a.S=yr(a.L),a.code="",a.vise=!1,a.mode="jeu",n.poser(a.S),t.cacher(),t.hud(a)}function c(){a.S&&a.S.status===0&&a.S.t>0&&e.essai(a.def.id,a.cat,"abandon",a.S.t,a.code),l()}function h(){a.S&&a.S.status===0&&a.S.t>0&&(e.essai(a.def.id,a.cat,"abandon",a.S.t,a.code),a.S=yr(a.L),n.poser(a.S),t.hud(a)),a.mode="menu",a.sel=a.idx,a.vise=!1,t.cacher(),t.menu(a.sel,a.cat,_=>{s.reveil(),o(_)})}function d(){a.cat=a.cat==="any"?"cent":"any",e.d.cat=a.cat,e.save(),a.mode==="menu"?t.menu(a.sel,a.cat,_=>{s.reveil(),o(_)}):c()}function u(_){for(let p of _)switch(p.type){case"move":s.marche();break;case"door":s.jouer(p.open?p.by==="p"?"porte_o":"porte_g":"porte_f",p.by==="p"?.8:.5);break;case"unlock":s.jouer("verrou",.9);break;case"lamp":s.jouer("lampe",p.by==="p"?.9:.5);break;case"loot":s.jouer(p.main?"butin":"butin2",.9);break;case"item":s.jouer("objet",.9);break;case"throw":s.jouer("lancer",.8),s.jouer("caillou",1,Ql*1.3);break;case"ko":s.jouer("coup",.9),s.jouer("chute",.9,120);break;case"push":s.jouer("caisse",.8);break;case"noise":p.heard.length&&s.doute();break;case"notice":s.eveil();break;case"wake":s.eveil();break;case"nope":s.jouer("refus",.6);break;default:break}}function f(_){if(a.mode!=="jeu"||a.S.status!==0)return;let p=[],g=bc(a.L,a.S,_,a.cat==="cent",p);if(a.vise=!1,n.viser(!1),!g){if(p.length||p.push({type:"nope",dir:_<4?_:_>=Li?_-Li:_>=_s?_-_s:2}),_===gr)return;u(p),n.jouer(a.S,p,Ql),t.hud(a);return}if(a.S=g,a.code+=_c[_],u(p),n.jouer(g,p,Ql),g.status===2){let S=e.best(a.def.id,a.cat),E=e.essai(a.def.id,a.cat,"ok",g.t,a.code);a.cat==="any"&&g.loot===a.L.allMask&&e.essai(a.def.id,"cent","ok",g.t,a.code),a.mode="gagne",s.victoire(),t.hud(a),t.victoire(a,E,S,a.idx===hn.length-1)}else g.status===1?(e.essai(a.def.id,a.cat,"pris",g.t,a.code),a.mode="pris",s.repere(),t.hud(a),t.bandeau("Rep\xE9r\xE9 !","<kbd>R</kbd> recommencer")):t.hud(a)}window.addEventListener("keydown",_=>{if(_.ctrlKey||_.metaKey||_.altKey)return;let p=_.code;if(s.reveil(),p==="Tab"){_.preventDefault(),_.repeat||d();return}if(p==="KeyM"&&!_.repeat){s.muet=!s.muet,e.d.muet=s.muet,e.save();return}if(a.mode==="menu"){if(p==="ArrowDown"||p==="KeyS"||p==="ArrowUp"||p==="KeyW"){_.preventDefault();let S=Math.min(hn.length,e.d.debloque)-1;a.sel=Math.max(0,Math.min(S,a.sel+(p==="ArrowDown"||p==="KeyS"?1:-1))),s.menu(),t.menu(a.sel,a.cat,E=>{s.reveil(),o(E)})}else if((p==="Enter"||p==="NumpadEnter"||p==="Space")&&!_.repeat)_.preventDefault(),o(a.sel);else if(/^Digit[1-9]$/.test(p)){let S=parseInt(p.slice(5),10)-1;S<hn.length&&hn[S].id<=e.d.debloque&&o(S)}else p==="Escape"&&a.L&&l();return}if(p==="Escape"){_.preventDefault(),a.vise?(a.vise=!1,n.viser(!1),t.hud(a)):h();return}if(p==="KeyR"){_.repeat||c();return}if((p==="Enter"||p==="NumpadEnter")&&a.mode==="gagne"){!_.repeat&&a.idx<hn.length-1&&o(a.idx+1);return}if(a.mode!=="jeu")return;let g=performance.now();if(_.repeat&&g-a.dernierCoup<95){_.preventDefault();return}if(p in zu){_.preventDefault(),a.dernierCoup=g;let S=zu[p];f(a.vise?Li+S:_.shiftKey?_s+S:S)}else p==="Space"||p==="Period"||p==="Numpad5"?(_.preventDefault(),a.dernierCoup=g,f(gr)):p==="KeyF"&&!_.repeat&&(a.vise?a.vise=!1:a.S.st>0?a.vise=!0:s.jouer("refus",.6),n.viser(a.vise),t.hud(a))}),window.addEventListener("resize",()=>n.resize()),window.addEventListener("pointerdown",()=>s.reveil()),window.LeCasse={etat:()=>({mode:a.mode,niveau:a.def?a.def.id:0,cat:a.cat,tours:a.S?a.S.t:0,statut:a.S?a.S.status:0,code:a.code,debloque:e.d.debloque}),ouvrir:_=>o(_-1),store:e},t.menu(a.sel,a.cat,_=>{s.reveil(),o(_)}),a.def=hn[a.idx],a.L=r[a.idx],n.charger(a.L),a.S=yr(a.L),n.poser(a.S),t.hud(a);let m=_=>{n.frame(_),requestAnimationFrame(m)};requestAnimationFrame(m)}var ec=new Image;ec.onload=()=>Z0(ec);ec.src=jl;})();
