import"./disclose-version.BHrU7uVB.js";import{$ as De,B as ze,D as k,F as v,G as ue,H as L,I as Z,J as ge,K as ye,M as E,N as Ie,O as ae,P as Ve,Q as Re,R as q,S as He,T as U,V as n,W as Be,X as ee,Y as ce,Z as te,_ as qe,b as we,c as H,d as F,et as Fe,f as Ae,g as Ne,h as Ke,j as O,k as P,p as ke,r as Xe,t as $,tt as g,u as pe,v as B,y as Pe,z as h}from"./client.cJNbAS3i.js";import{t as z}from"./Icon.CZB9zCd7.js";import{n as me}from"./config.DdCx6BxG.js";import{n as je,t as b}from"./musicPlayerStore.Dp9KCvoZ.js";import{a as ve,c as Ue,i as Ye,l as Oe,n as We,o as Ge,r as Je,s as Qe,t as Ze}from"./SidebarTrackInfo.BdLN9O_e.js";import{n as J,t as Q}from"./translation.D_P8W8pl.js";Re();function $e(l){const e=l-1;return e*e*e+1}function Ce(l){const e=l-1;return e*e*e+1}function be(l){const e=typeof l=="string"&&l.match(/^\s*(-?[\d.]+)([^\s]*)\s*$/);return e?[parseFloat(e[1]),e[2]||"px"]:[l,"px"]}function ne(l,e,t){return Number.isNaN(e)?"":`${l}: ${t*e}px;`}function et(l,{delay:e=0,duration:t=400,easing:a=Ce,x:o=0,y:r=0,opacity:x=0}={}){const d=getComputedStyle(l),p=+d.opacity,i=d.transform==="none"?"":d.transform,u=p*(1-x),[m,f]=be(o),[_,C]=be(r);return{delay:e,duration:t,easing:a,css:(c,S)=>`
			transform: ${i} translate(${(1-c)*m}${f}, ${(1-c)*_}${C});
			opacity: ${p-u*S}`}}function tt(l,{delay:e=0,duration:t=400,easing:a=Ce,axis:o="y"}={}){const r=getComputedStyle(l),x=+r.opacity,d=o==="y"?"height":"width",p=parseFloat(r[d]),i=o==="y"?["top","bottom"]:["left","right"],u=i.map(y=>`${y[0].toUpperCase()}${y.slice(1)}`),m=parseFloat(r[`padding${u[0]}`]),f=parseFloat(r[`padding${u[1]}`]),_=parseFloat(r[`margin${u[0]}`]),C=parseFloat(r[`margin${u[1]}`]),c=parseFloat(r[`border${u[0]}Width`]),S=parseFloat(r[`border${u[1]}Width`]);return{delay:e,duration:t,easing:a,css:y=>`overflow: hidden;opacity: ${Math.min(y*20,1)*x};`+ne(d,p,y)+ne(`padding-${i[0]}`,m,y)+ne(`padding-${i[1]}`,f,y)+ne(`margin-${i[0]}`,_,y)+ne(`margin-${i[1]}`,C,y)+ne(`border-${i[0]}-width`,c,y)+ne(`border-${i[1]}-width`,S,y)+`min-${d}: 0`}}var nt=P('<div class="fab-music-panel card-base shadow-xl rounded-2xl p-4 w-[20rem] max-w-[80vw] svelte-1lty5dg"><div class="fab-music-header svelte-1lty5dg"><!> <!></div> <!> <!> <!></div>');function it(l,e){te(e,!0);let t=ye(ze(b.getState())),a=ye(!1),o;function r(D){const ie=D;ie.detail&&ue(t,ie.detail,!0)}we(()=>{o=b.subscribe(D=>{ue(t,D,!0)}),window.addEventListener("music-sidebar:state",r),b.initialize()}),Pe(()=>{o&&(o(),o=void 0),typeof window<"u"&&window.removeEventListener("music-sidebar:state",r)});function x(){b.toggle()}function d(){b.prev()}function p(){b.next()}function i(){b.toggleMode()}function u(){ue(a,!n(a))}function m(D){b.playIndex(D)}function f(D){b.seek(D)}function _(){b.toggleMute()}function C(D){b.setVolume(D)}var c=nt(),S=v(c),y=v(S);Ye(y,{get currentSong(){return n(t).currentSong},get isPlaying(){return n(t).isPlaying},get isLoading(){return n(t).isLoading}});var V=h(y,2);Ze(V,{get currentSong(){return n(t).currentSong},get currentTime(){return n(t).currentTime},get duration(){return n(t).duration},get volume(){return n(t).volume},get isMuted(){return n(t).isMuted},onToggleMute:_,onSetVolume:C}),g(S);var s=h(S,2);We(s,{get currentTime(){return n(t).currentTime},get duration(){return n(t).duration},onSeek:f});var I=h(s,2);Ge(I,{get isPlaying(){return n(t).isPlaying},get isShuffled(){return n(t).isShuffled},get repeatMode(){return n(t).isRepeating},onToggleMode:i,onPrev:d,onNext:p,onTogglePlay:x,onTogglePlaylist:u});var A=h(I,2);Je(A,{get playlist(){return n(t).playlist},get currentIndex(){return n(t).currentIndex},get isPlaying(){return n(t).isPlaying},get show(){return n(a)},onClose:u,onPlaySong:m}),g(c),k(l,c),ee()}var rt=P('<div class="flex-1 min-w-0"><div class="text-sm font-medium text-90 truncate"> </div> <div class="text-xs text-50 truncate"> </div></div>'),at=P('<div class="text-xs text-30 mt-1"> </div>'),ot=P('<div class="flex-1 min-w-0"><div class="song-title text-lg font-bold text-90 truncate mb-1"> </div> <div class="song-artist text-sm text-50 truncate"> </div> <!></div>');function he(l,e){te(e,!0);const t=$(e,"showTime",3,!1),a=$(e,"size",3,"mini");function o(i){return!Number.isFinite(i)||i<0?"0:00":`${Math.floor(i/60)}:${Math.floor(i%60).toString().padStart(2,"0")}`}var r=ae(),x=Z(r),d=i=>{var u=rt(),m=v(u),f=q(m,!0),_=h(m,2),C=q(_,!0);g(u),L(()=>{U(f,e.song.title),U(C,e.song.artist)}),k(i,u)},p=i=>{var u=ot(),m=v(u),f=q(m,!0),_=h(m,2),C=q(_,!0),c=h(_,2),S=y=>{var V=at(),s=q(V);L((I,A)=>U(s,`${I??""} / ${A??""}`),[()=>o(e.currentTime),()=>o(e.duration)]),k(y,V)};B(c,y=>{t()&&y(S)}),g(u),L(()=>{U(f,e.song.title),U(C,e.song.artist)}),k(i,u)};B(x,i=>{a()==="mini"?i(d):i(p,-1)}),k(l,r),ee()}var lt=P('<!> <div class="flex-1 min-w-0 cursor-pointer" role="button" tabindex="0"><!></div> <div class="flex items-center gap-1"><button class="btn-plain w-8 h-8 rounded-lg flex items-center justify-center"><!></button> <button class="btn-plain w-8 h-8 rounded-lg flex items-center justify-center"><!></button></div>',1),st=P('<div class="flex items-center gap-1"><button class="btn-plain w-8 h-8 rounded-lg flex items-center justify-center"><!></button> <button><!></button></div>'),ut=P("<!> <!> <!>",1),ct=P("<div><!></div>");function Se(l,e){te(e,!0);const t=$(e,"size",3,"mini"),a=$(e,"showControls",3,!1),o=$(e,"showPlaylist",3,!1);var r=ct(),x=v(r),d=i=>{var u=lt(),m=Z(u);ve(m,{get cover(){return e.song.cover},get isPlaying(){return e.isPlaying},get isLoading(){return e.isLoading},size:"mini",interactive:!0,get onclick(){return e.onCoverClick}});var f=h(m,2),_=v(f);he(_,{get song(){return e.song},get currentTime(){return e.currentTime},get duration(){return e.duration},size:"mini"}),g(f);var C=h(f,2),c=v(C),S=v(c);z(S,{icon:"material-symbols:visibility-off",class:"text-lg"}),g(c);var y=h(c,2),V=v(y);z(V,{icon:"material-symbols:expand-less",class:"text-lg"}),g(y),g(C),L((s,I)=>{H(f,"aria-label",s),H(c,"title",I)},[()=>Q(J.musicPlayerExpand),()=>Q(J.musicPlayerHide)]),E("click",f,function(...s){e.onInfoClick?.apply(this,s)}),E("keydown",f,s=>{(s.key==="Enter"||s.key===" ")&&(s.preventDefault(),e.onInfoClick?.())}),E("click",c,s=>{s.stopPropagation(),e.onHideClick?.()}),E("click",y,s=>{s.stopPropagation(),e.onExpandClick?.()}),k(i,u)},p=i=>{var u=ut(),m=Z(u);ve(m,{get cover(){return e.song.cover},get isPlaying(){return e.isPlaying},get isLoading(){return e.isLoading},size:"expanded"});var f=h(m,2);he(f,{get song(){return e.song},get currentTime(){return e.currentTime},get duration(){return e.duration},showTime:!0,size:"expanded"});var _=h(f,2),C=c=>{var S=st(),y=v(S),V=v(y);z(V,{icon:"material-symbols:visibility-off",class:"text-lg"}),g(y);var s=h(y,2);let I;var A=v(s);z(A,{icon:"material-symbols:queue-music",class:"text-lg"}),g(s),g(S),L((D,ie)=>{H(y,"title",D),I=F(s,1,"btn-plain w-8 h-8 rounded-lg flex items-center justify-center",null,I,{"text-[var(--primary)]":o()}),H(s,"title",ie)},[()=>Q(J.musicPlayerHide),()=>Q(J.musicPlayerPlaylist)]),E("click",y,function(...D){e.onHideClick?.apply(this,D)}),E("click",s,function(...D){e.onPlaylistClick?.apply(this,D)}),k(c,S)};B(_,c=>{a()&&c(C)}),k(i,u)};B(x,i=>{t()==="mini"?i(d):i(p,-1)}),g(r),L(()=>F(r,1,qe(t()==="mini"?"flex items-center gap-3 mb-0":"flex items-center gap-4 mb-4"))),k(l,r),ee()}O(["click","keydown"]);var dt=P("<div><!></div>");function gt(l,e){var t=dt();let a;var o=v(t);Se(o,{get song(){return e.song},get currentTime(){return e.currentTime},get duration(){return e.duration},get isPlaying(){return e.isPlaying},get isLoading(){return e.isLoading},size:"mini",get onCoverClick(){return e.onCoverClick},get onInfoClick(){return e.onInfoClick},get onHideClick(){return e.onHideClick},get onExpandClick(){return e.onExpandClick}}),g(t),L(()=>a=F(t,1,"mini-player card-base shadow-xl rounded-2xl p-3 absolute bottom-0 right-0 w-70 svelte-g9ac72",null,a,{"mini-enter":!e.isHidden,"mini-leave":e.isHidden,"pointer-events-none":e.isHidden})),k(l,t)}var xe=P("<button><!></button>");function _e(l,e){const t=$(e,"repeatMode",3,0),a=$(e,"disabled",3,!1);var o=ae(),r=Z(o),x=p=>{var i=xe();let u;var m=v(i);z(m,{icon:"material-symbols:shuffle",class:"text-lg"}),g(i),L(()=>{u=F(i,1,"w-10 h-10 rounded-lg",null,u,{"btn-regular":e.isActive,"btn-plain":!e.isActive}),i.disabled=a()}),E("click",i,function(...f){e.onclick?.apply(this,f)}),k(p,i)},d=p=>{var i=xe();let u;var m=v(i),f=c=>{z(c,{icon:"material-symbols:repeat-one",class:"text-lg"})},_=c=>{z(c,{icon:"material-symbols:repeat",class:"text-lg"})},C=c=>{z(c,{icon:"material-symbols:repeat",class:"text-lg opacity-50"})};B(m,c=>{t()===1?c(f):t()===2?c(_,1):c(C,-1)}),g(i),L(()=>u=F(i,1,"w-10 h-10 rounded-lg",null,u,{"btn-regular":e.isActive,"btn-plain":!e.isActive})),E("click",i,function(...c){e.onclick?.apply(this,c)}),k(p,i)};B(r,p=>{e.mode==="shuffle"?p(x):p(d,-1)}),k(l,o)}O(["click"]);var mt=P('<div class="controls flex items-center justify-center gap-2 mb-4"><!> <!> <!> <!> <!></div>');function vt(l,e){var t=mt(),a=v(t);_e(a,{mode:"shuffle",get isActive(){return e.isShuffled},get onclick(){return e.onShuffleClick}});var o=h(a,2);Qe(o,{get onclick(){return e.onPrevClick},disabled:!1});var r=h(o,2);Ue(r,{get isPlaying(){return e.isPlaying},get isLoading(){return e.isLoading},get onclick(){return e.onPlayClick}});var x=h(r,2);Oe(x,{get onclick(){return e.onNextClick},disabled:!1});var d=h(x,2);{let p=ce(()=>e.isRepeating>0);_e(d,{mode:"repeat",get isActive(){return n(p)},get repeatMode(){return e.isRepeating},get onclick(){return e.onRepeatClick}})}g(t),k(l,t)}var ft=P('<div class="progress-bar flex-1 h-2 bg-(--btn-regular-bg) rounded-full cursor-pointer" role="slider" tabindex="0" aria-valuemin="0" aria-valuemax="100"><div class="h-full bg-(--primary) rounded-full transition-all duration-100"></div></div>');function yt(l,e){te(e,!0);var t=ft(),a=q(t);L(o=>{H(t,"aria-label",o),H(t,"aria-valuenow",e.duration>0?e.currentTime/e.duration*100:0),pe(a,`width: ${e.duration>0?e.currentTime/e.duration*100:0}%`)},[()=>Q(J.musicPlayerProgress)]),E("click",t,function(...o){e.onclick?.apply(this,o)}),E("keydown",t,function(...o){e.onkeydown?.apply(this,o)}),k(l,t),ee()}O(["click","keydown"]);var bt=P('<div class="progress-section mb-4"><!></div>');function ht(l,e){var t=bt(),a=v(t);yt(a,{get currentTime(){return e.currentTime},get duration(){return e.duration},get onclick(){return e.onProgressClick},get onkeydown(){return e.onProgressKeyDown}}),g(t),k(l,t)}var xt=P('<button class="btn-plain w-8 h-8 rounded-lg"><!></button>');function _t(l,e){var t=xt(),a=v(t),o=d=>{z(d,{icon:"material-symbols:volume-off",class:"text-lg"})},r=d=>{z(d,{icon:"material-symbols:volume-down",class:"text-lg"})},x=d=>{z(d,{icon:"material-symbols:volume-up",class:"text-lg"})};B(a,d=>{e.isMuted||e.volume===0?d(o):e.volume<.5?d(r,1):d(x,-1)}),g(t),E("click",t,function(...d){e.onclick?.apply(this,d)}),k(l,t)}O(["click"]);var wt=P('<div class="flex-1 h-2 bg-(--btn-regular-bg) rounded-full cursor-pointer touch-none" role="slider" tabindex="0" aria-valuemin="0" aria-valuemax="100"><div></div></div>');function kt(l,e){var t=wt(),a=v(t);let o;g(t),Ae(t,r=>e.volumeBarRef?.(r)),L(()=>{H(t,"aria-label",e.ariaLabel),H(t,"aria-valuenow",e.volume*100),o=F(a,1,"h-full bg-(--primary) rounded-full transition-all",null,o,{"duration-100":!e.isVolumeDragging,"duration-0":e.isVolumeDragging}),pe(a,`width: ${e.volume*100}%`)}),E("pointerdown",t,function(...r){e.onpointerdown?.apply(this,r)}),E("keydown",t,function(...r){e.onkeydown?.apply(this,r)}),k(l,t)}O(["pointerdown","keydown"]);var pt=P('<div class="bottom-controls flex items-center gap-2"><!> <!> <!></div>');function Pt(l,e){var t=pt(),a=v(t);_t(a,{get volume(){return e.volume},get isMuted(){return e.isMuted},get onclick(){return e.onVolumeButtonClick}});var o=h(a,2);{let x=ce(()=>e.isMuted?0:e.volume);kt(o,{get volume(){return n(x)},get isVolumeDragging(){return e.isVolumeDragging},get volumeBarRef(){return e.volumeBarRef},get onpointerdown(){return e.onSliderPointerDown},get onkeydown(){return e.onSliderKeyDown},get ariaLabel(){return e.ariaLabel}})}var r=h(o,2);He(r,()=>e.children??De),g(t),k(l,t)}var Ct=P('<button class="btn-plain w-8 h-8 rounded-lg flex items-center justify-center"><!></button>'),St=P("<div><!> <!> <!> <!></div>");function Tt(l,e){te(e,!0);var t=St();let a;var o=v(t);Se(o,{get song(){return e.song},get currentTime(){return e.currentTime},get duration(){return e.duration},get isPlaying(){return e.isPlaying},get isLoading(){return e.isLoading},size:"expanded",showControls:!0,get showPlaylist(){return e.showPlaylist},get onHideClick(){return e.onHideClick},get onPlaylistClick(){return e.onPlaylistClick}});var r=h(o,2);ht(r,{get currentTime(){return e.currentTime},get duration(){return e.duration},get onProgressClick(){return e.onProgressClick},get onProgressKeyDown(){return e.onProgressKeyDown}});var x=h(r,2);vt(x,{get isPlaying(){return e.isPlaying},get isLoading(){return e.isLoading},get isShuffled(){return e.isShuffled},get isRepeating(){return e.isRepeating},get canSkip(){return e.canSkip},get onPlayClick(){return e.onPlayClick},get onPrevClick(){return e.onPrevClick},get onNextClick(){return e.onNextClick},get onShuffleClick(){return e.onShuffleClick},get onRepeatClick(){return e.onRepeatClick}});var d=h(x,2);{let p=ce(()=>Q(J.musicPlayerVolume));Pt(d,{get volume(){return e.volume},get isMuted(){return e.isMuted},get isVolumeDragging(){return e.isVolumeDragging},get volumeBarRef(){return e.volumeBarRef},get onVolumeButtonClick(){return e.onVolumeButtonClick},get onSliderPointerDown(){return e.onSliderPointerDown},get onSliderKeyDown(){return e.onSliderKeyDown},get ariaLabel(){return n(p)},children:(i,u)=>{var m=Ct(),f=v(m);z(f,{icon:"material-symbols:expand-more",class:"text-lg"}),g(m),L(_=>H(m,"title",_),[()=>Q(J.musicPlayerCollapse)]),E("click",m,function(..._){e.onCollapseClick?.apply(this,_)}),k(i,m)},$$slots:{default:!0}})}g(t),L(()=>a=F(t,1,"expanded-player card-base shadow-xl rounded-2xl p-4 transition-all duration-500 ease-in-out absolute bottom-0 right-0 w-80",null,a,{"opacity-0":e.isHidden,"scale-95":e.isHidden,"pointer-events-none":e.isHidden})),k(l,t),ee()}O(["click"]);var Mt=P('<span class="text-sm text-[var(--content-meta)]"> </span>'),Et=P('<div role="button" tabindex="0"><div class="w-6 h-6 flex items-center justify-center"><!></div> <div class="w-10 h-10 rounded-lg overflow-hidden bg-[var(--btn-regular-bg)] flex-shrink-0"><img decoding="async" class="w-full h-full object-cover"/></div> <div class="flex-1 min-w-0"><div> </div> <div> </div></div></div>');function Lt(l,e){te(e,!0);const t=$(e,"lazy",3,!0);var a=Et();let o;var r=v(a),x=v(r),d=s=>{z(s,{icon:"material-symbols:graphic-eq",class:"text-[var(--primary)] animate-pulse"})},p=s=>{z(s,{icon:"material-symbols:pause",class:"text-[var(--primary)]"})},i=s=>{var I=Mt(),A=q(I,!0);L(()=>U(A,e.index+1)),k(s,I)};B(x,s=>{e.isCurrent&&e.isPlaying?s(d):e.isCurrent?s(p,1):s(i,-1)}),g(r);var u=h(r,2),m=q(u),f=h(u,2),_=v(f);let C;var c=q(_,!0),S=h(_,2);let y;var V=q(S,!0);g(f),g(a),L(s=>{o=F(a,1,"playlist-item flex items-center gap-3 p-3 hover:bg-[var(--btn-plain-bg-hover)] cursor-pointer transition-colors",null,o,{"bg-[var(--btn-plain-bg)]":e.isCurrent,"text-[var(--primary)]":e.isCurrent}),H(a,"aria-label",`播放 ${e.song.title??""} - ${e.song.artist??""}`),H(m,"src",s),H(m,"alt",e.song.title),H(m,"loading",t()?"lazy":"eager"),C=F(_,1,"font-medium truncate",null,C,{"text-[var(--primary)]":e.isCurrent,"text-90":!e.isCurrent}),U(c,e.song.title),y=F(S,1,"text-sm text-[var(--content-meta)] truncate",null,y,{"text-[var(--primary)]":e.isCurrent}),U(V,e.song.artist)},[()=>je(e.song.cover||"/favicon/favicon.ico")]),E("click",a,function(...s){e.onclick?.apply(this,s)}),E("keydown",a,s=>{(s.key==="Enter"||s.key===" ")&&(s.preventDefault(),e.onclick())}),k(l,a),ee()}O(["click","keydown"]);var Dt=P('<div class="playlist-panel card-base-transparent fixed bottom-70 right-4 w-80 max-h-96 overflow-hidden z-50 svelte-1v267om"><div class="playlist-header flex items-center justify-between p-4 border-b border-(--line-divider)"><h3 class="text-lg font-semibold text-90"> </h3> <button class="btn-plain w-8 h-8 rounded-lg"><!></button></div> <div class="playlist-content overflow-y-auto max-h-80 hide-scrollbar" role="presentation"></div></div>');function zt(l,e){te(e,!0);var t=ae(),a=Z(t),o=r=>{var x=Dt(),d=v(x),p=v(d),i=q(p,!0),u=h(p,2),m=v(u);z(m,{icon:"material-symbols:close",class:"text-lg"}),g(u),g(d);var f=h(d,2);Ke(f,21,()=>e.playlist,Ne,(_,C,c)=>{{let S=ce(()=>c===e.currentIndex);Lt(_,{get song(){return n(C)},index:c,get isCurrent(){return n(S)},get isPlaying(){return e.isPlaying},onclick:()=>e.onPlaySong(c),lazy:c!==0})}}),g(f),g(x),L(_=>U(i,_),[()=>Q(J.musicPlayerPlaylist)]),E("click",u,function(..._){e.onClose?.apply(this,_)}),ke(3,x,()=>tt,()=>({duration:300,axis:"y"})),k(r,x)};B(a,r=>{e.show&&r(o)}),k(l,t),ee()}O(["click"]);var It=P('<div class="fixed bottom-20 right-4 z-60 max-w-sm"><div class="bg-red-500 text-white px-4 py-3 rounded-lg shadow-lg flex items-center gap-3 animate-slide-up"><!> <span class="text-sm flex-1"> </span> <button class="text-white/80 hover:text-white transition-colors"><!></button></div></div>'),Vt=P('<div class="music-player-fab-anchor fixed z-55"><div class="music-player-fab-shell"><!></div></div>'),Rt=P("<div><div><!></div> <!> <!> <!></div>"),Ht=P(`<!> <!> <style>.music-player-fab-anchor {
			right: var(--fab-group-right, 1.5rem);
			bottom: calc(
				var(--fab-group-bottom, 10rem) +
					(
						var(--fab-button-size, 3rem) *
							var(--fab-visible-count, 1)
					) +
					(
						var(--fab-group-gap, 0.5rem) *
							(var(--fab-visible-count, 1) - 1)
					)
			);
			width: 0;
			height: 0;
			pointer-events: none;
		}

		.music-player-fab-shell {
			position: absolute;
			right: 0;
			bottom: 0.75rem;
			transform-origin: bottom right;
			pointer-events: auto;
			will-change: transform, opacity;
		}

		.orb-player-container {
			position: absolute;
			bottom: 0;
			right: 0;
		}

		.orb-enter {
			animation: orbElasticIn 460ms cubic-bezier(0.22, 1.25, 0.36, 1)
				forwards;
		}

		.orb-leave {
			animation: orbElasticOut 360ms cubic-bezier(0.4, 0, 1, 1) forwards;
		}

		@keyframes orbElasticIn {
			0% {
				opacity: 0;
				transform: translateX(0) scale(0.55);
			}
			70% {
				opacity: 1;
				transform: translateX(0) scale(1.12);
			}
			100% {
				opacity: 1;
				transform: translateX(0) scale(1);
			}
		}

		@keyframes orbElasticOut {
			0% {
				opacity: 1;
				transform: translateX(0) scale(1);
			}
			100% {
				opacity: 0;
				transform: translateX(0) scale(0.6);
			}
		}

		.music-player.hidden-mode {
			width: 3rem;
			height: 3rem;
		}

		.music-player {
			width: 20rem;
			max-width: 20rem;
			min-width: 20rem;
			user-select: none;
		}

		:global(.mini-player) {
			position: absolute;
			bottom: 0;
			right: 0;
		}

		:global(.expanded-player) {
			position: absolute;
			bottom: 0;
			right: 0;
		}

		:global(.orb-player) {
			position: relative;
			backdrop-filter: blur(10px);
			-webkit-backdrop-filter: blur(10px);
		}

		:global(.orb-player::before) {
			content: "";
			position: absolute;
			inset: -0.125rem;
			background: linear-gradient(
				45deg,
				var(--primary),
				transparent,
				var(--primary)
			);
			border-radius: 50%;
			z-index: -1;
			opacity: 0;
			transition: opacity 0.3s ease;
		}

		:global(.orb-player:hover::before) {
			opacity: 0.3;
			animation: rotate 2s linear infinite;
		}

		:global(.orb-player .animate-pulse) {
			animation: musicWave 1.5s ease-in-out infinite;
		}

		@keyframes rotate {
			from {
				transform: rotate(0deg);
			}
			to {
				transform: rotate(360deg);
			}
		}

		@keyframes musicWave {
			0%,
			100% {
				transform: scaleY(0.5);
			}
			50% {
				transform: scaleY(1);
			}
		}

		:global(.animate-pulse) {
			animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
		}

		@keyframes pulse {
			0%,
			100% {
				opacity: 1;
			}
			50% {
				opacity: 0.5;
			}
		}

		:global(.progress-section div:hover),
		:global(.bottom-controls > div:hover) {
			transform: scaleY(1.2);
			transition: transform 0.2s ease;
		}

		@media (width < 768px) {
			.music-player-fab-anchor {
				right: var(--fab-group-right, 0.75rem) !important;
				bottom: calc(
					var(--fab-group-bottom, 5rem) +
						(
							var(--fab-button-size, 2.75rem) *
								var(--fab-visible-count, 1)
						) +
						(
							var(--fab-group-gap, 0.5rem) *
								(var(--fab-visible-count, 1) - 1)
						)
				) !important;
			}

			.music-player-fab-shell {
				right: 0 !important;
				bottom: 0.75rem !important;
			}

			.music-player {
				width: 280px !important;
				min-width: 280px !important;
				max-width: 280px !important;
				bottom: 0.5rem !important;
				right: 0.5rem !important;
			}
			:global(.mini-player) {
				width: 280px !important;
			}
			:global(.expanded-player) {
				width: 280px !important;
				max-width: 280px !important;
			}
			.music-player.expanded {
				width: 280px !important;
				min-width: 280px !important;
				max-width: 280px !important;
				right: 0.5rem !important;
			}
			:global(.playlist-panel) {
				width: 280px !important;
				right: 0.5rem !important;
				max-width: 280px !important;
			}
			:global(.controls) {
				gap: 8px;
			}
			:global(.controls button) {
				width: 36px;
				height: 36px;
			}
			:global(.controls button:nth-child(3)) {
				width: 44px;
				height: 44px;
			}
		}

		@media (width < 480px) {
			.music-player-fab-anchor {
				right: var(--fab-group-right, 0.5rem) !important;
				bottom: calc(
					var(--fab-group-bottom, 4.5rem) +
						(
							var(--fab-button-size, 2.5rem) *
								var(--fab-visible-count, 1)
						) +
						(
							var(--fab-group-gap, 0.5rem) *
								(var(--fab-visible-count, 1) - 1)
						)
				) !important;
			}

			.music-player-fab-shell {
				right: 0 !important;
				bottom: 0.75rem !important;
			}

			.music-player {
				width: 260px !important;
				min-width: 260px !important;
				max-width: 260px !important;
			}
			:global(.expanded-player) {
				width: 260px !important;
				max-width: 260px !important;
			}
			:global(.playlist-panel) {
				width: 260px !important;
				max-width: 260px !important;
				right: 0.5rem !important;
			}
			:global(.song-title) {
				font-size: 14px;
			}
			:global(.song-artist) {
				font-size: 12px;
			}
			:global(.controls) {
				gap: 6px;
				margin-bottom: 12px;
			}
			:global(.controls button) {
				width: 32px;
				height: 32px;
			}
			:global(.controls button:nth-child(3)) {
				width: 40px;
				height: 40px;
			}
			:global(.playlist-item) {
				padding: 8px 12px;
			}
			:global(.playlist-item .w-10) {
				width: 32px;
				height: 32px;
			}
		}

		@keyframes slide-up {
			from {
				transform: translateY(100%);
				opacity: 0;
			}
			to {
				transform: translateY(0);
				opacity: 1;
			}
		}

		.animate-slide-up {
			animation: slide-up 0.3s ease-out;
		}

		@media (hover: none) and (pointer: coarse) {
			:global(.music-player button),
			:global(.playlist-item) {
				min-height: 44px;
			}
			:global(.progress-section > div),
			:global(.bottom-controls > div:nth-child(2)) {
				height: 12px;
			}
		}

		@keyframes spin-continuous {
			from {
				transform: rotate(0deg);
			}
			to {
				transform: rotate(360deg);
			}
		}

		:global(.cover-container img) {
			animation: spin-continuous 3s linear infinite;
			animation-play-state: paused;
		}

		:global(.cover-container img.spinning) {
			animation-play-state: running;
		}

		:global(button.bg-\\\\[var\\\\(--primary\\\\)\\\\]) {
			box-shadow: 0 0 0 2px var(--primary);
			border: none;
		}</style>`,1);function Yt(l,e){te(e,!1);let t=Be(b.getState());const a=me.showFloatingPlayer,o=(me.floatingEntryMode??"default")==="fab",r=a&&me.enable;let x;function d(){b.toggle()}function p(){b.prev()}function i(){b.next()}function u(){b.toggleShuffle()}function m(){b.toggleRepeat()}function f(w){b.playIndex(w)}function _(w){const T=w.currentTarget;if(!T)return;const Y=T.getBoundingClientRect(),X=(w.clientX-Y.left)/Y.width;b.setProgress(X)}function C(w){(w.key==="Enter"||w.key===" ")&&(w.preventDefault(),b.setProgress(.5))}function c(){b.toggleMute()}function S(){b.toggleMute()}function y(w){const T=w.currentTarget;if(!T)return;const Y=M=>{const N=T.getBoundingClientRect();if(N.width<=0)return;const K=Math.max(0,Math.min(1,(M-N.left)/N.width));b.setVolume(K)};Y(w.clientX);const X=w.pointerId;T.setPointerCapture(X);const oe=M=>{M.pointerId===X&&Y(M.clientX)},le=()=>{T.removeEventListener("pointermove",oe),T.removeEventListener("pointerup",se),T.removeEventListener("pointercancel",R),T.hasPointerCapture(X)&&T.releasePointerCapture(X)},se=M=>{M.pointerId===X&&(Y(M.clientX),le())},R=M=>{M.pointerId===X&&le()};T.addEventListener("pointermove",oe),T.addEventListener("pointerup",se),T.addEventListener("pointercancel",R)}function V(w){const T=w.target;if(!(T?.tagName==="INPUT"||T?.tagName==="TEXTAREA"||T?.contentEditable==="true")){if(w.key==="ArrowLeft"||w.key==="ArrowDown"){w.preventDefault(),b.setVolume(n(t).volume-.05);return}if(w.key==="ArrowRight"||w.key==="ArrowUp"){w.preventDefault(),b.setVolume(n(t).volume+.05);return}(w.key==="Enter"||w.key===" "||w.key==="m"||w.key==="M")&&(w.preventDefault(),c())}}function s(){b.togglePlaylist()}function I(){b.toggleExpanded()}function A(){b.toggleHidden()}function D(){b.hideError()}function ie(w){}function Te(){return b.canSkip()}we(()=>{x=b.subscribe(w=>{ue(t,w)}),b.initialize()}),Pe(()=>{x&&x(),b.destroy()}),Xe();var fe=ae();Ie("keydown",Ve,V);var Me=Z(fe),Ee=w=>{var T=Ht(),Y=Z(T),X=R=>{var M=It(),N=v(M),K=v(N);z(K,{icon:"material-symbols:error",class:"text-xl shrink-0"});var W=h(K,2),G=q(W,!0),j=h(W,2),re=v(j);z(re,{icon:"material-symbols:close",class:"text-lg"}),g(j),g(N),g(M),L(()=>U(G,n(t).errorMessage)),E("click",j,D),k(R,M)};B(Y,R=>{n(t).showError&&R(X)});var oe=h(Y,2),le=R=>{var M=ae(),N=Z(M),K=W=>{var G=Vt(),j=v(G),re=v(j);it(re,{}),g(j),g(G),ke(3,j,()=>et,()=>({y:16,duration:280,opacity:.12,easing:$e})),k(W,G)};B(N,W=>{n(t).isExpanded&&W(K)}),k(R,M)},se=R=>{var M=Rt();let N;var K=v(M),W=v(K);ve(W,{get cover(){return n(t).currentSong.cover},get isPlaying(){return n(t).isPlaying},get isLoading(){return n(t).isLoading},size:"orb",onclick:A}),g(K);var G=h(K,2);{let de=ge(()=>n(t).isExpanded||n(t).isHidden);gt(G,{get song(){return n(t).currentSong},get currentTime(){return n(t).currentTime},get duration(){return n(t).duration},get isPlaying(){return n(t).isPlaying},get isLoading(){return n(t).isLoading},get isHidden(){return n(de)},onCoverClick:d,onInfoClick:I,onHideClick:A,onExpandClick:I})}var j=h(G,2);{let de=ge(Te),Le=ge(()=>!n(t).isExpanded);Tt(j,{get song(){return n(t).currentSong},get currentTime(){return n(t).currentTime},get duration(){return n(t).duration},get isPlaying(){return n(t).isPlaying},get isLoading(){return n(t).isLoading},get isShuffled(){return n(t).isShuffled},get isRepeating(){return n(t).isRepeating},get showPlaylist(){return n(t).showPlaylist},get canSkip(){return n(de)},get volume(){return n(t).volume},get isMuted(){return n(t).isMuted},isVolumeDragging:!1,get isHidden(){return n(Le)},volumeBarRef:ie,onPlayClick:d,onPrevClick:p,onNextClick:()=>i(),onShuffleClick:u,onRepeatClick:m,onProgressClick:_,onProgressKeyDown:C,onVolumeButtonClick:S,onSliderPointerDown:y,onSliderKeyDown:V,onHideClick:A,onPlaylistClick:s,onCollapseClick:I})}var re=h(j,2);zt(re,{get playlist(){return n(t).playlist},get currentIndex(){return n(t).currentIndex},get isPlaying(){return n(t).isPlaying},get show(){return n(t).showPlaylist},onClose:s,onPlaySong:f}),g(M),L(()=>{N=F(M,1,"music-player fixed bottom-4 right-4 z-50 transition-all duration-300 ease-in-out",null,N,{expanded:n(t).isExpanded,"hidden-mode":n(t).isHidden}),F(K,1,`orb-player-container ${n(t).isHidden?"orb-enter pointer-events-auto":"orb-leave pointer-events-none"}`)}),k(R,M)};B(oe,R=>{o?R(le):R(se,-1)}),Fe(2),k(w,T)};B(Me,w=>{r&&w(Ee)}),k(l,fe),ee()}O(["click"]);export{Yt as default};
