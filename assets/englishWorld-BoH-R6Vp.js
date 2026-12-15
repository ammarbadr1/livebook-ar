import{i as e,r as t}from"./three.module-BO4kRx1M.js";import{H as n,Qi as r,U as i,Yt as a,do as o,ea as s,kr as c,no as l,or as u,qa as d,ro as f,ta as p}from"./three.core-BpTuu3Bw.js";import{G as m,J as ee,K as h,X as g,Y as _,q as te}from"./index-beBp_bqH.js";var ne=class extends _{constructor(e,t,n=null,r=null,a=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new i}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},v={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new i(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`},y=class e extends _{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new l(256,256):new l(e.x,e.y),this.clearColor=new i(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),c=Math.round(this.resolution.y/2);this.renderTargetBright=new o(s,c,{type:a,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new o(s,c,{type:a,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new o(s,c,{type:a,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),s=Math.round(s/2),c=Math.round(c/2)}let m=v;this.highPassUniforms=d.clone(m.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new p({uniforms:this.highPassUniforms,vertexShader:m.vertexShader,fragmentShader:m.fragmentShader}),this.separableBlurMaterials=[];let h=[6,10,14,18,22];s=Math.round(this.resolution.x/2),c=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(h[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new l(1/s,1/c),s=Math.round(s/2),c=Math.round(c/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let _=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=_,this.bloomTintColors=[new f(1,1,1),new f(1,1,1),new f(1,1,1),new f(1,1,1),new f(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=d.clone(g.uniforms),this.blendMaterial=new p({uniforms:this.copyUniforms,vertexShader:g.vertexShader,fragmentShader:g.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new i,this._oldClearAlpha=1,this._basic=new u,this._fsQuad=new ee(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new l(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new p({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new l(.5,.5)},direction:{value:new l(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new p({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};y.BlurDirectionX=new l(1,0),y.BlurDirectionY=new l(0,1);var re=`
.ew-root{position:fixed;inset:0;z-index:60;background:#05070d;color:#f4efe6;font-family:"PingFang SC","Hiragino Sans GB",sans-serif;overflow:hidden;user-select:none;-webkit-user-select:none}
.ew-canvas{position:absolute;inset:0;width:100%;height:100%;display:block;outline:none}
.ew-top{position:absolute;left:0;right:0;top:0;display:flex;align-items:flex-start;gap:14px;padding:16px 24px;z-index:5;pointer-events:none;background:linear-gradient(rgba(3,5,10,.45),rgba(3,5,10,0))}
.ew-top>*{pointer-events:auto}
.ew-crumb{font:500 13px/1.3 "PingFang SC",sans-serif;color:rgba(244,239,230,.72);background:none;border:0;padding:0;cursor:pointer;text-align:left}
.ew-crumb:hover{color:#ffd59a}
.ew-title{font:600 18px/1.25 Georgia,"Songti SC",serif;color:#fff;margin-top:3px}
.ew-back{margin-left:auto;font:600 14px "PingFang SC",sans-serif;color:#fff;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.28);border-radius:20px;padding:7px 15px;cursor:pointer;backdrop-filter:blur(6px)}
.ew-back:hover{background:rgba(255,255,255,.18)}
.ew-labels{position:absolute;inset:0;pointer-events:none;z-index:3}
.ew-label{position:absolute;left:0;top:0;will-change:transform;white-space:nowrap}
.ew-cap{position:absolute;left:50%;bottom:96px;transform:translateX(-50%);width:min(1100px,84vw);text-align:center;z-index:4;pointer-events:none;transition:opacity .5s}
.ew-cap .hd{font:600 13px/1.4 "PingFang SC",sans-serif;letter-spacing:.14em;color:rgba(255,213,154,.85);text-transform:uppercase;margin-bottom:8px}
.ew-cap .en{font:500 clamp(22px,2.15vw,38px)/1.4 Georgia,"Times New Roman",serif;color:#fff;text-shadow:0 2px 18px rgba(0,0,0,.65)}
.ew-cap .en .k{color:#ffcf86}
.ew-cap .keys{font:600 clamp(24px,2.4vw,42px)/1.35 Georgia,serif;color:#ffcf86;text-shadow:0 2px 18px rgba(0,0,0,.65)}
.ew-cap .keys span+span::before{content:"·";margin:0 .6em;color:rgba(255,255,255,.45)}
.ew-cap .zh{font:500 clamp(13px,1.05vw,17px)/1.6 "PingFang SC",sans-serif;color:rgba(244,239,230,.78);margin-top:8px;text-shadow:0 1px 10px rgba(0,0,0,.7)}
.ew-ctl{position:absolute;right:24px;bottom:24px;display:flex;align-items:center;gap:8px;z-index:6;padding:6px;border-radius:30px;background:rgba(8,10,16,.42);border:1px solid rgba(255,255,255,.14);backdrop-filter:blur(10px)}
.ew-ctl button{height:44px;min-width:44px;padding:0 14px;border-radius:22px;border:0;background:rgba(255,255,255,.08);color:#fff;font:600 14px "PingFang SC",sans-serif;cursor:pointer}
.ew-ctl button:hover{background:rgba(255,255,255,.16)}
.ew-ctl button.main{background:#e0913a;padding:0 20px}
.ew-ctl button.main:hover{background:#eba154}
.ew-ctl button:disabled{opacity:.3;cursor:default}
.ew-ctl .sub{font-weight:500;color:rgba(255,255,255,.82)}
.ew-ctl[hidden],.ew-cap[hidden]{display:none}
`,b=[`整句`,`关键词`,`不显示`],x=0,S=(e,t,n)=>{let r=document.createElement(e);return t&&(r.className=t),n!=null&&(r.innerHTML=n),r};function ie(){let e=document.getElementById(`ew-curtain`);if(!e){e=S(`div`),e.id=`ew-curtain`,e.style.cssText=`position:fixed;inset:0;z-index:2147483000;background:radial-gradient(ellipse at 50% 40%,#0f1830 0%,#05070d 70%);opacity:0;transition:opacity .45s ease;pointer-events:none`,document.body.appendChild(e);let t=S(`style`);t.id=`ew-curtain-style`,t.textContent=`#ew-curtain::before{content:"";position:absolute;inset:-25%;background-image:${Array.from({length:70},()=>`radial-gradient(${(Math.random()*1.4+.6).toFixed(1)}px ${(Math.random()*1.4+.6).toFixed(1)}px at ${(Math.random()*100).toFixed(1)}% ${(Math.random()*100).toFixed(1)}%, rgba(255,255,255,${(Math.random()*.6+.3).toFixed(2)}) 50%, transparent 51%)`).join(`,`)};animation:ew-warp 2.6s linear infinite}@keyframes ew-warp{from{transform:scale(1);opacity:0}25%{opacity:.85}to{transform:scale(1.5);opacity:0}}#ew-curtain:not(.on)::before{animation-play-state:paused}`,document.head.appendChild(t)}return e}var C=(e,t)=>{e.classList.toggle(`on`,t),e.style.opacity=t?`1`:`0`,e.style.pointerEvents=t?`auto`:`none`};function ae(i,u={}){var d;let{crumb:p=``,title:ee=``,unit:g=`u6open`,director:_=!0,bloom:v={},exposure:ae=1}=u,w=S(`style`);w.textContent=re,document.head.appendChild(w);let T=S(`div`,`ew-root`),E=S(`canvas`,`ew-canvas`);E.tabIndex=0;let D=S(`div`,`ew-top`),O=S(`button`,`ew-crumb`,p);O.title=`回到单元首页`;let k=S(`div`);k.append(O,S(`div`,`ew-title`,ee));let A=S(`button`,`ew-back`,`返回课本`);D.append(k,A),globalThis.__LB_EXPORT&&(A.hidden=!0,O.style.cursor=`default`,O.title=``);let j=S(`div`,`ew-labels`),M=S(`div`,`ew-cap`);M.hidden=!0;let N=S(`div`,`ew-ctl`);N.hidden=!_;let P=S(`button`,``,`◀`);P.title=`上一步（← / PageUp）`;let F=S(`button`,`main`,`下一步 ▶`);F.title=`下一步（→ / 空格 / PageDown）`;let I=S(`button`,`sub`,`字幕：${b[x]}`);I.title=`字幕三档：整句 / 只留关键词 / 不显示`,N.append(P,F,I),T.append(E,j,M,D,N),document.body.appendChild(T);let L=i==null?void 0:i.el,oe=L==null?void 0:L.style.display;L&&(L.style.display=`none`);let R=(d=window.__lb)==null?void 0:d.stage;R&&(R.hold=!0);let z=new t({canvas:E,antialias:!0,powerPreference:`high-performance`});z.setPixelRatio(Math.min(devicePixelRatio||1,1.6)),z.outputColorSpace=r,z.toneMapping=4,z.toneMappingExposure=ae;let B=new s,V=new c(45,1,.5,2e5),H=new h(z,new o(4,4,{type:a,samples:4}));H.addPass(new ne(B,V));let U=new y(new l(512,512),v.strength??.9,v.radius??.55,v.threshold??.72);H.addPass(U);let W=new te({uniforms:{tDiffuse:{value:null},uTime:{value:0},uVig:{value:u.vignette??.32},uGrain:{value:u.grain??.018}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform sampler2D tDiffuse; uniform float uTime; uniform float uVig; uniform float uGrain; varying vec2 vUv;
      void main(){ vec4 c = texture2D(tDiffuse, vUv); vec2 q = vUv - 0.5; float v = smoothstep(0.82, 0.22, length(q * vec2(1.0, 0.86)));
        c.rgb *= mix(1.0 - uVig, 1.0, v);
        float n = fract(sin(dot(floor(vUv * vec2(1600.0, 1000.0)) + floor(uTime * 24.0) * 7.31, vec2(12.9898, 78.233))) * 43758.5453);
        c.rgb += (n - 0.5) * uGrain * (0.4 + dot(c.rgb, vec3(0.3)));
        gl_FragColor = c; }`});H.addPass(W),H.addPass(new m);let G=()=>{let e=innerWidth,t=innerHeight;z.setSize(e,t,!1),H.setSize(e,t),U.resolution.set(Math.round(e/2),Math.round(t/2)),V.aspect=e/t,V.updateProjectionMatrix();for(let n of $.onResize)n(e,t)},K=new l,q=new l(-1e4,-1e4),J=e=>{K.set(e.clientX/innerWidth*2-1,e.clientY/innerHeight*2-1),q.set(e.clientX,e.clientY)};addEventListener(`pointermove`,J);let Y=new Set,X=new f,se=()=>{let e=innerWidth,t=innerHeight;for(let n of Y){let r=typeof n.at==`function`?n.at():n.at;if(!r||n.hidden){n.el.style.display=`none`;continue}X.copy(r).project(V);let i=X.z>1||X.z<-1,a=(X.x*.5+.5)*e,o=(-X.y*.5+.5)*t;i||a<-200||a>e+200||o<-200||o>t+200?n.el.style.display=`none`:(n.el.style.display=``,n.el.style.transform=`translate(${a+(n.dx||0)}px,${o+(n.dy||0)}px)`,n.screen={x:a,y:o})}},Z={level:0,n:0,t0:0},ce=e=>{if(!(e<=Z.level)){if(Z.level=Math.min(2,e),Z.level>=1){for(let e of[H.renderTarget1,H.renderTarget2])e.samples=0,e.dispose();z.setPixelRatio(Math.min(devicePixelRatio||1,1))}Z.level>=2&&(U.enabled=!1,z.shadowMap.enabled=!1,B.traverse(e=>{let t=e.material;if(t)for(let e of Array.isArray(t)?t:[t])e.needsUpdate=!0}),z.setPixelRatio(Math.min(devicePixelRatio||1,.85))),G(),T.dataset.q=Z.level;for(let e of $.onQuality)try{e(Z.level)}catch(e){console.error(e)}}},le=e=>{if(!(Z.level>=2||e<2.5||e>40)){if(!Z.t0)Z.t0=e,Z.n=0;else if(Z.n++,e-Z.t0>=2){let t=Z.n/(e-Z.t0);Z.t0=e,Z.n=0,t<40&&ce(Z.level+1)}}},Q=0,ue=!1,de=0,fe=new n,pe=()=>{if(ue)return;Q=requestAnimationFrame(pe);let e=Math.min(fe.getDelta(),1/20),t=fe.elapsedTime;le(t);for(let n of $.updaters)try{n(e,t)}catch(e){console.error(e)}W.uniforms.uTime.value=t,H.render(e),se(),++de===3&&me()},me=()=>{let e=document.getElementById(`ew-curtain`);e!=null&&e.classList.contains(`on`)&&(C(e,!1),clearTimeout(e._safety))},$={THREE:e,scene:B,camera:V,renderer:z,composer:H,bloomPass:U,lens:W,root:T,canvas:E,pointer:K,pointerPx:q,updaters:new Set,onResize:new Set,onQuality:new Set,get quality(){return Z.level},tick(e){return $.updaters.add(e),()=>$.updaters.delete(e)},tag(e,t,{cls:n=``,dx:r=0,dy:i=0,click:a}={}){let o=S(`div`,`ew-label ${n}`,e),s={el:o,at:t,dx:r,dy:i,hidden:!1};return a&&(o.style.pointerEvents=`auto`,o.style.cursor=`pointer`,o.addEventListener(`click`,a)),j.append(o),Y.add(s),s},untag(e){e==null||e.el.remove(),Y.delete(e)},caption(e){if($._cap=e,!e||x===2){M.hidden=!0;return}M.hidden=!1;let t=e.head?`<div class="hd">${e.head}</div>`:``;x===0?M.innerHTML=`${t}<div class="en">${e.en}</div>${e.zh?`<div class="zh">${e.zh}</div>`:``}`:M.innerHTML=`${t}<div class="keys">${(e.keys||[]).map(e=>`<span>${e}</span>`).join(``)}</div>`},nav({onPrev:e,onNext:t,canPrev:n=!0,canNext:r=!0,nextText:i=`下一步 ▶`}={}){$._onPrev=e,$._onNext=t,P.disabled=!n,F.disabled=!r,F.textContent=i},go(e){let t=ie();C(t,!0),clearTimeout(t._safety),t._safety=setTimeout(()=>C(t,!1),9e3),setTimeout(()=>{var t;L==null||(t=L.querySelector(`.p-close`))==null||t.click(),setTimeout(()=>{history.replaceState(null,``,`${location.pathname}${location.search}#live=${e}`),dispatchEvent(new HashChangeEvent(`hashchange`))},650)},460)},curtainDown(){let e=ie();C(e,!0),clearTimeout(e._safety),e._safety=setTimeout(()=>C(e,!1),9e3)},dispose(){var e,t;ue=!0,cancelAnimationFrame(Q),removeEventListener(`pointermove`,J),removeEventListener(`resize`,G),removeEventListener(`keydown`,he),(e=H.dispose)==null||e.call(H),z.dispose(),(t=z.forceContextLoss)==null||t.call(z),T.remove(),w.remove(),R&&(R.hold=!1),L&&(L.style.display=oe||``)}},he=e=>{var t,n;if(!((t=e.target)!=null&&(n=t.closest)!=null&&n.call(t,`input,textarea,[contenteditable]`))){if([`ArrowRight`,`PageDown`,` `].includes(e.key)){var r;e.preventDefault(),F.disabled||N.hidden||(r=$._onNext)==null||r.call($)}else if([`ArrowLeft`,`PageUp`].includes(e.key)){var i;e.preventDefault(),P.disabled||N.hidden||(i=$._onPrev)==null||i.call($)}}};return addEventListener(`keydown`,he),P.onclick=()=>{var e;return(e=$._onPrev)==null?void 0:e.call($)},F.onclick=()=>{var e;return(e=$._onNext)==null?void 0:e.call($)},I.onclick=()=>{x=(x+1)%3,I.textContent=`字幕：${b[x]}`,$.caption($._cap)},A.onclick=()=>{var e;return L==null||(e=L.querySelector(`.p-close`))==null?void 0:e.click()},O.onclick=()=>{g&&!globalThis.__LB_EXPORT&&$.go(g)},addEventListener(`resize`,G),G(),/[?&]q=low\b/.test(location.search)&&setTimeout(()=>ce(2),0),Q=requestAnimationFrame(pe),$}function w(e,t,n){return new Promise(r=>{let i=0,a=e.tick(e=>{i=Math.min(t,i+e);let o=i/t;n(o<.5?4*o*o*o:1-(-2*o+2)**3/2,o),i>=t&&(a(),r())})})}export{w as n,ae as t};