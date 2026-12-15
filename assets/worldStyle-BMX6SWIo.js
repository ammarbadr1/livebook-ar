var e=new Set(`map.alphaMap.aoMap.lightMap.emissiveMap.bumpMap.normalMap.displacementMap.roughnessMap.metalnessMap.envMap.specularMap.specularColorMap.specularIntensityMap.clearcoatMap.clearcoatNormalMap.clearcoatRoughnessMap.iridescenceMap.iridescenceThicknessMap.sheenColorMap.sheenRoughnessMap.anisotropyMap.transmissionMap.thicknessMap.gradientMap.matcap.dfgLUT.transmissionSamplerMap.ltc_1.ltc_2`.split(`.`)),t={ink:3811872,paper:16117471,sat:.72,lift:.16,mid:.82,deep:.66,lit:.2,dark:.05,ambient:.1,hatch:4.2,hatchWidth:.8,hatchInk:.8,hatchMid:.85,hatchCurv:.07,grain:.05,crease:1,creaseAngle:40,line:1.5,lineVar:.45,lineLight:.35,lineBias:.6,rimBand:.45,rimMix:.55,rimAdd:.12,texKeep:0,lightDir:null,keyLight:null,prewarm:!0,redKeep:0,fgKeep:0,bgLine:1,brush:0};function n(n,r={}){var i;let a={...t,...r},o=n.Vector3,s=n.Vector4,c={lbwInk:{value:new n.Color(a.ink)},lbwPaper:{value:new n.Color(a.paper)},lbwPal:{value:new s(a.sat,a.lift,a.mid,a.deep)},lbwBand:{value:new s(a.lit,a.dark,a.hatchCurv/2,a.ambient)},lbwHatchP:{value:new s(a.hatch*2,a.hatchWidth*2,a.hatchInk,a.grain)},lbwHatchQ:{value:new s(a.hatchMid,a.crease*2,a.redKeep,a.fgKeep)},lbwRimP:{value:new s(a.rimBand,a.rimMix,2,a.rimAdd)},lbwBg:{value:new s(a.bgLine,a.brush,0,0)},lbwSkyF:{value:new o(1,1,1)},lbwSkyB:{value:new o(1,1,1)},lbwAcc:{value:new s(1,0,0,0)},lbwHA:{value:new o(-.29,.86,.42).normalize()},lbwHB:{value:new o(1,0,0)},lbwHC:{value:new o(0,0,1)}},l={lbwRes:{value:new n.Vector2(1,1)},lbwLineP:{value:new s(a.line*2,a.lineVar,a.lineLight,0)}},u=`
float lbwLuma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
float lbwHash3(vec3 p) { p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float lbwNoise3(vec3 p) {
  vec3 i = floor(p); vec3 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  float a = mix(lbwHash3(i), lbwHash3(i + vec3(1.0, 0.0, 0.0)), f.x);
  float b = mix(lbwHash3(i + vec3(0.0, 1.0, 0.0)), lbwHash3(i + vec3(1.0, 1.0, 0.0)), f.x);
  float c = mix(lbwHash3(i + vec3(0.0, 0.0, 1.0)), lbwHash3(i + vec3(1.0, 0.0, 1.0)), f.x);
  float d = mix(lbwHash3(i + vec3(0.0, 1.0, 1.0)), lbwHash3(i + vec3(1.0, 1.0, 1.0)), f.x);
  return mix(mix(a, b, f.y), mix(c, d, f.y), f.z);
}
`,d=`
uniform vec3 lbwInk;
uniform vec3 lbwPaper;
uniform vec4 lbwPal;
uniform vec4 lbwBand;
uniform vec4 lbwHatchP;
uniform vec4 lbwHatchQ;
uniform vec4 lbwRimP;
uniform vec4 lbwBg;
uniform vec3 lbwSkyF;
uniform vec3 lbwSkyB;
uniform vec4 lbwAcc;
uniform vec3 lbwHA;
uniform vec3 lbwHB;
uniform vec3 lbwHC;
uniform vec4 lbwF_map;
varying vec3 vLbwP;
varying vec4 vLbwE;
${u}
vec3 lbwToS(vec3 c) { c = max(c, vec3(0.0)); return mix(c * 12.92, 1.055 * pow(c, vec3(0.4166667)) - 0.055, step(vec3(0.0031308), c)); }
vec3 lbwToL(vec3 c) { c = max(c, vec3(0.0)); return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(vec3(0.04045), c)); }
float lbwHash2(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float lbwAtt(float d, float cutoff, float decay) {
  float f = 1.0 / max(pow(d, decay), 0.01);
  if (cutoff > 0.0) { float k = clamp(1.0 - pow(d / cutoff, 4.0), 0.0, 1.0); f *= k * k; }
  return f;
}
float lbwLines(float f, float fw, float sp, float w) {
  float L = clamp(log2(max(fw, 1e-9) * sp / 0.004), -10.0, 14.0);
  float Lf = floor(L);
  float t = L - Lf;
  float s1 = 0.004 * exp2(Lf);
  float px1 = s1 / max(fw, 1e-9);
  float g = f / s1;
  float d1 = abs(fract(g + 0.5) - 0.5) * px1;
  float d2 = abs(fract(g * 0.5 + 0.5) - 0.5) * px1 * 2.0;
  float k = min(w, 1.0);
  float c1 = clamp(0.5 * w + 0.5 - d1, 0.0, 1.0) * k;
  float c2 = clamp(0.5 * w + 0.5 - d2, 0.0, 1.0) * k;
  return max(c2, c1 * (1.0 - t));
}
vec4 lbwTexInk(sampler2D t, vec4 F, vec2 uv, float bias, vec4 s) {
  vec3 m = F.rgb;
  float lm = max(lbwLuma(m), 1e-4);
  vec3 b = texture(t, uv, bias + 2.0).rgb;
  float r = lbwLuma(b) / lm;
  float rw = length(vec2(dFdx(r), dFdy(r))) * 0.7 + 0.01;
  float q = smoothstep(1.16 - rw, 1.16 + rw, r) - smoothstep(0.84 + rw, 0.84 - rw, r);
  vec3 hue = b * (lm / max(lbwLuma(b), 1e-4));
  vec3 fl = mix(m, hue, 0.15) * (1.0 + 0.08 * q);
  float d = lbwLuma(texture(t, uv, bias + 0.5).rgb) / max(lbwLuma(texture(t, uv, bias + 3.0).rgb), 1e-4);
  float dw = length(vec2(dFdx(d), dFdy(d))) * 0.7 + 0.01;
  float st = smoothstep(0.64 + dw, 0.64 - dw, d) * smoothstep(0.4, 0.6, lbwNoise3(vec3(uv * 2.3, 0.37)));
  fl = mix(fl, lbwInk, st * 0.7);
  return vec4(mix(fl, s.rgb, F.w), s.a);
}
vec4 lbwTexF(sampler2D t, vec4 F, vec2 uv) {
  vec4 s = texture(t, uv);
  if (F.w < 0.999) s = lbwTexInk(t, F, uv, 0.0, s);
  return s;
}
vec4 lbwTexF(sampler2D t, vec4 F, vec2 uv, float bias) {
  vec4 s = texture(t, uv, bias);
  if (F.w < 0.999) s = lbwTexInk(t, F, uv, bias, s);
  return s;
}
`,f=`
  #if NUM_DIR_LIGHTS > 0
  for (int i = 0; i < NUM_DIR_LIGHTS; i ++) { lbwMd += lbwLuma(directionalLights[ i ].color); }
  #endif
${(((i=n.ShaderChunk)==null?void 0:i.lights_pars_begin)||``).includes(`NUM_SUN_LIGHTS`)?`  #if NUM_SUN_LIGHTS > 0
  for (int i = 0; i < NUM_SUN_LIGHTS; i ++) { lbwMd += lbwLuma(sunLights[ i ].color); }
  #endif
`:``}  #if NUM_POINT_LIGHTS > 0
  for (int i = 0; i < NUM_POINT_LIGHTS; i ++) { vec3 lv = pointLights[ i ].position - lbwGP; lbwMd += lbwLuma(pointLights[ i ].color) * lbwAtt(length(lv), pointLights[ i ].distance, pointLights[ i ].decay); }
  #endif
  #if NUM_SPOT_LIGHTS > 0
  for (int i = 0; i < NUM_SPOT_LIGHTS; i ++) { vec3 lv = spotLights[ i ].position - lbwGP; float ac = dot(normalize(lv), spotLights[ i ].direction); lbwMd += lbwLuma(spotLights[ i ].color) * smoothstep(spotLights[ i ].coneCos, spotLights[ i ].penumbraCos, ac) * lbwAtt(length(lv), spotLights[ i ].distance, spotLights[ i ].decay); }
  #endif
  #if NUM_HEMI_LIGHTS > 0
  for (int i = 0; i < NUM_HEMI_LIGHTS; i ++) { lbwMi += max(lbwLuma(hemisphereLights[ i ].skyColor), lbwLuma(hemisphereLights[ i ].groundColor)); }
  #endif
`,p=e=>`
{
  ${e?`vec3 lbwEm0 = totalEmissiveRadiance;`:``}
  vec3 lbwNw = inverseTransformDirection(normal, viewMatrix);
  vec3 lbwGP = - vViewPosition;
  float lbwMd = 0.0;
  float lbwMi = lbwLuma(ambientLightColor);
${f}
  float lbwA = lbwLuma(material.diffuseContribution) * RECIPROCAL_PI;
  float lbwS = 1.0;
  if (lbwA > 1e-7) {
    float lbwEd = lbwLuma(reflectedLight.directDiffuse) / lbwA;
    float lbwEi = lbwLuma(reflectedLight.indirectDiffuse) / lbwA;
    lbwS = clamp((lbwEd + lbwBand.w * lbwEi) / max(lbwMd + lbwBand.w * max(lbwMi, lbwEi), 1e-6), 0.0, 1.0);
  }
  float lbwAw = length(vec2(dFdx(lbwS), dFdy(lbwS))) * 0.75 + 0.002;
  float lbwLit = smoothstep(lbwBand.x - lbwAw, lbwBand.x + lbwAw, lbwS);
  float lbwNd = smoothstep(lbwBand.y - lbwAw, lbwBand.y + lbwAw, lbwS);
  float lbwT = mix(lbwPal.w, mix(lbwPal.z, 1.0, lbwLit), lbwNd);
  vec3 lbwInkS = lbwToS(lbwInk);
  vec3 lbwC = lbwToS(diffuseColor.rgb);
  float lbwRed = clamp((lbwC.r - max(lbwC.g, lbwC.b)) * 3.0 - 0.15, 0.0, 1.0) * lbwHatchQ.z;
  if (lbwAcc.w > 0.5) { vec3 lbwCd = lbwC - vec3(lbwLuma(lbwC)), lbwAd = lbwAcc.rgb - vec3(lbwLuma(lbwAcc.rgb)); float lbwCh = max(max(lbwC.r, lbwC.g), lbwC.b) - min(min(lbwC.r, lbwC.g), lbwC.b); lbwRed = clamp(lbwCh * 3.0 - 0.15, 0.0, 1.0) * smoothstep(0.8, 0.93, dot(normalize(lbwCd + 1e-5), normalize(lbwAd + 1e-5))) * lbwHatchQ.z; }          // 换了强调色：只留和它同一色相、够鲜艳的颜色          // redKeep：红色不去饱和、不提白（一片灰里只留几处红）
#ifdef LBW_FG
  float lbwKeep = max(lbwRed, lbwHatchQ.w);          // 前景（人物、琴）：fgKeep 时颜色原样、不提白，黑是黑、白是白
#else
  float lbwKeep = lbwRed;
#endif
  lbwC = mix(vec3(lbwLuma(lbwC)), lbwC, mix(lbwPal.x, 1.0, lbwKeep));
  lbwC = mix(lbwC, lbwToS(lbwPaper), lbwPal.y * (1.0 - lbwKeep));
  lbwC *= lbwT;
#ifndef LBW_FG
  if (lbwBg.y > 0.0) { float lbwN1 = lbwNoise3(vLbwP * 38.0), lbwN2 = lbwNoise3(vec3(vLbwP.x * 7.0, vLbwP.y * 70.0, vLbwP.z * 7.0)); lbwC *= 1.0 + ((lbwN1 - 0.5) * 0.7 + (lbwN2 - 0.5) * 0.45) * lbwBg.y; }          // 背景像水粉刷出来的：一块块深浅、一道道笔触
#endif
  lbwC = mix(lbwC, lbwInkS, (1.0 - lbwNd) * 0.06);
  float lbwFa = dot(vLbwP, lbwHA);
  float lbwFb = dot(vLbwP, lbwHB);
  float lbwFc = dot(vLbwP, lbwHC);
  float lbwWa = length(vec2(dFdx(lbwFa), dFdy(lbwFa)));
  float lbwWb = length(vec2(dFdx(lbwFb), dFdy(lbwFb)));
  float lbwWc = length(vec2(dFdx(lbwFc), dFdy(lbwFc)));
  float lbwPen = 0.8 + 0.4 * lbwNoise3(vLbwP * 60.0);
  float lbwCurv = length(dFdx(lbwNw)) + length(dFdy(lbwNw));
  float lbwBig = smoothstep(lbwBand.z * 2.0, lbwBand.z, lbwCurv);
  float lbwW1 = lbwHatchP.y * lbwPen * lbwBig * smoothstep(lbwBand.x + 0.02, lbwBand.x - 0.1, lbwS);
  float lbwW2 = lbwHatchP.y * lbwPen * lbwBig * smoothstep(lbwBand.y + 0.02, lbwBand.y - 0.07, lbwS);
  float lbwH = 0.0;
  if (lbwW1 > 0.01) {
    float lbwUseC = smoothstep(0.86, 0.97, abs(dot(lbwNw, lbwHA)));
    lbwH = mix(lbwLines(lbwFa, lbwWa, lbwHatchP.x, lbwW1), lbwLines(lbwFc, lbwWc, lbwHatchP.x, lbwW1), lbwUseC) * lbwHatchQ.x;
  }
  if (lbwW2 > 0.01) {
    float lbwBw = dot(lbwNw, lbwHC); lbwBw *= lbwBw;
    float lbwCw = dot(lbwNw, lbwHB); lbwCw *= lbwCw;
    float lbwX = (lbwLines(lbwFb, lbwWb, lbwHatchP.x, lbwW2) * lbwBw + lbwLines(lbwFc, lbwWc, lbwHatchP.x, lbwW2) * lbwCw) / max(lbwBw + lbwCw, 1e-4);
    lbwH = max(lbwH, lbwX);
  }
  lbwH *= step(0.985, diffuseColor.a);
  lbwC = mix(lbwC, lbwInkS, lbwH * lbwHatchP.z);
  vec4 lbwEw = max(abs(dFdx(vLbwE)) + abs(dFdy(vLbwE)), vec4(1e-6));
  float lbwEd2 = 1e9;
  if (vLbwE.w > 1.5 && vLbwE.w < 2.5) { vec2 e = min(vLbwE.xy, 1.0 - vLbwE.xy) / lbwEw.xy; lbwEd2 = min(e.x, e.y); }
  else if (vLbwE.w > 2.5 && vLbwE.w < 3.5) { vec3 e = vLbwE.xyz / lbwEw.xyz; lbwEd2 = min(min(e.x, e.y), e.z); }
#ifdef LBW_FG
  float lbwCr = 1.0;
#else
  float lbwCr = lbwBg.x;
#endif
  lbwC = mix(lbwC, lbwInkS, clamp(lbwHatchQ.y * 0.5 + 0.5 - lbwEd2, 0.0, 1.0) * 0.92 * lbwCr);
  vec3 lbwRim = max(totalEmissiveRadiance - lbwEm0, vec3(0.0));
  float lbwRm = max(max(lbwRim.r, lbwRim.g), lbwRim.b);
  float lbwRaa = length(vec2(dFdx(lbwRm), dFdy(lbwRm))) * 0.75 + 1e-4;
  float lbwRb = smoothstep(lbwRimP.x - lbwRaa, lbwRimP.x + lbwRaa, lbwRm);
  lbwC = mix(lbwC, lbwToS(lbwRim / max(lbwRm, 1e-4)), lbwRb * lbwRimP.y);
  vec2 lbwPx = gl_FragCoord.xy / max(lbwRimP.z, 1.0);
  lbwC *= 1.0 + lbwHatchP.w * (0.6 * (lbwHash2(floor(lbwPx)) - 0.5) + (lbwNoise3(vec3(lbwPx * 0.2, 0.5)) - 0.5));
#ifdef LBW_FG
  lbwC *= lbwSkyF;
#else
  lbwC *= lbwSkyB;
#endif
  outgoingLight = lbwToL(lbwC) + lbwEm0 + lbwRim * lbwRimP.w;          // 发光的（窗、灯、火）在天色之后加：夜里照样亮
}
`,m=`
#include <common>
uniform vec2 lbwRes;
uniform vec4 lbwLineP;
uniform vec3 lbwHA;
uniform float lbwBias;
${u}
void main() {
  vec3 sc = vec3(length(modelMatrix[0].xyz), length(modelMatrix[1].xyz), length(modelMatrix[2].xyz));
  vec4 lp = vec4(position, 1.0);
  vec3 ln = normal;
  #ifdef USE_INSTANCING
  lp = instanceMatrix * lp;
  ln = mat3(instanceMatrix) * ln;
  #endif
  vec4 mv = modelViewMatrix * lp;
  vec3 nV = normalize(normalMatrix * ln);
  vec3 nW = inverseTransformDirection(nV, viewMatrix);
  vec3 op = lp.xyz * sc;
  float n = lbwNoise3(op * 34.0) * 0.65 + lbwNoise3(op * 91.0 + 3.7) * 0.35;
  float w = lbwLineP.x * (1.0 + lbwLineP.y * (n * 2.0 - 1.0)) * (1.0 - lbwLineP.z * dot(nW, lbwHA));
  w = max(w, 0.0);
  bool persp = isPerspectiveMatrix(projectionMatrix);
  float depth = persp ? - mv.z : 1.0;
  float pxW = 2.0 * depth / (projectionMatrix[1][1] * lbwRes.y);
  mv.xyz += (persp ? normalize(- mv.xyz) : vec3(0.0, 0.0, 1.0)) * (pxW * w * lbwBias);
  vec4 clip = projectionMatrix * mv;
  vec4 clipN = projectionMatrix * vec4(mv.xyz + nV * (pxW * 4.0), 1.0);
  vec2 dpx = (clipN.xy / clipN.w - clip.xy / clip.w) * lbwRes * 0.5;
  float len = length(dpx);
  vec2 dir = dpx / max(len, 1e-5);
  float k = smoothstep(0.0, 2.0, len);
  clip.xy += dir * (w * k) * clip.w * 2.0 / lbwRes;
  gl_Position = clip;
}
`,h=e=>{let t=new n.ShaderMaterial({uniforms:{lbwRes:l.lbwRes,lbwLineP:l.lbwLineP,lbwHA:c.lbwHA,lbwInk:c.lbwInk,lbwBias:{value:e?0:a.lineBias}},vertexShader:m,fragmentShader:`
uniform vec3 lbwInk;
void main() {
  gl_FragColor = vec4(lbwInk, 1.0);
  #include <colorspace_fragment>
}
`,side:n.BackSide,depthTest:!0,depthWrite:!0,transparent:!1,toneMapped:!1,fog:!1});return e&&(t.polygonOffset=!0,t.polygonOffsetFactor=1,t.polygonOffsetUnits=2),t.name=e?`lbwHullOpen`:`lbwHull`,t},g={back:h(!1),open:h(!0)},_=new Map,v=new WeakMap,y=[],b=new WeakMap,x=new Set,S=new Map,C=[],w=new WeakMap,T=!1,E=`real`,D=0,O=null,k=-1e9,A=[],j=null,M=0,N=null,P=null,F=new o,I=new o,L=new n.Vector2,R=new o(0,1,0),z=n.Material.prototype.onBeforeCompile,B=(e,t)=>Object.prototype.hasOwnProperty.call(e,t),V=e=>{let t=w.get(e);if(t!=null&&t.ready)return t;t||(t={ready:!1,keep:1,mean:new o(.5,.5,.5),flat:0,top:0},w.set(e,t));let r=e.image;if(e.isVideoTexture||e.isCompressedTexture||e.isCubeTexture||e.isData3DTexture||e.isDataArrayTexture||e.isRenderTargetTexture||e.isDepthTexture)return t.ready=!0,t;let i=(r==null?void 0:r.videoWidth)||(r==null?void 0:r.naturalWidth)||(r==null?void 0:r.width),s=(r==null?void 0:r.videoHeight)||(r==null?void 0:r.naturalHeight)||(r==null?void 0:r.height);if(!i||!s||r.complete===!1)return t;try{var c;let o=document.createElement(`canvas`);o.width=o.height=64;let l=o.getContext(`2d`,{willReadFrequently:!0});if(e.isDataTexture){if(e.format!==n.RGBAFormat||!(r.data instanceof Uint8Array||r.data instanceof Uint8ClampedArray))return t.ready=!0,t;let a=document.createElement(`canvas`);a.width=i,a.height=s,a.getContext(`2d`).putImageData(new ImageData(new Uint8ClampedArray(r.data.buffer,r.data.byteOffset,i*s*4),i,s),0,0),l.drawImage(a,0,0,64,64)}else l.drawImage(r,0,0,64,64);let u=l.getImageData(0,0,64,64).data,d=e.colorSpace===n.SRGBColorSpace,f=e=>(e/=255,d?e<=.04045?e/12.92:((e+.055)/1.055)**2.4:e),p=new Float32Array(4096),m=new Map,h=0,g=0,_=0;for(let e=0,t=0;e<u.length;e+=4,t++){let n=u[e]>>4<<8|u[e+1]>>4<<4|u[e+2]>>4;m.set(n,(m.get(n)||0)+1),h+=f(u[e]),g+=f(u[e+1]),_+=f(u[e+2]),p[t]=.2126*u[e]+.7152*u[e+1]+.0722*u[e+2]}let v=0;for(let e=1;e<63;e++)for(let t=1;t<63;t++){let n=255,r=0;for(let i=-1;i<=1;i++)for(let a=-1;a<=1;a++){let o=p[(e+i)*64+t+a];o<n&&(n=o),o>r&&(r=o)}r-n<9&&v++}let y=4096;t.flat=v/3844,t.top=[...m.values()].sort((e,t)=>t-e).slice(0,4).reduce((e,t)=>e+t,0)/y,t.mean.set(h/y,g/y,_/y);let b=(c=e.userData)==null?void 0:c.inkFlat;t.keep=typeof b==`number`?1-Math.min(1,Math.max(0,b)):t.flat>.4?1:a.texKeep,t.ready=!0}catch{t.ready=!0,t.keep=1}return t},H=e=>{let t=e.get();if(t!==e.tex&&(e.tex=t,e.done=!1),e.done)return;if(!t||!t.isTexture){e.u.value.w=1,e.done=!0;return}let n=V(t);n.ready&&(e.u.value.set(n.mean.x,n.mean.y,n.mean.z,n.keep),e.done=!0)},U=(e,t,n)=>{let r={get:e,u:t,label:n,tex:void 0,done:!1};return C.push(r),H(r),r},W=(t,n)=>{let r=[],i=/uniform\s+(?:(?:lowp|mediump|highp)\s+)?sampler2D\s+([^;]+);/g,a;for(;a=i.exec(t);)for(let t of a[1].split(`,`)){let i=t.trim();/^[A-Za-z_]\w*$/.test(i)&&!e.has(i)&&!i.startsWith(`lbw`)&&n[i]&&!r.includes(i)&&r.push(i)}return r},G=(e,t,n)=>{var r;Object.assign(e.uniforms,c),e.uniforms.lbwF_map=t.mapF;let i=(r=n.userData)!=null&&r.inkKeepTextures?[]:W(e.fragmentShader,e.uniforms);for(let r of i){let i=t.samplers.get(r);i||(i={u:{value:new s(.5,.5,.5,1)},src:null},t.samplers.set(r,i),U(()=>{var e;return(e=i.src)==null?void 0:e.value},i.u,(n.name||n.type)+`.`+r)),i.src=e.uniforms[r],e.uniforms[`lbwF_`+r]=i.u}return i},ee=(e,t,n,r)=>{let i=e.fragmentShader,a=e.vertexShader;if(!i.includes(`#include <opaque_fragment>`)||!i.includes(`#include <common>`)||!a.includes(`#include <common>`)){t.warned||(t.warned=!0,console.warn(`[worldStyle] 着色器结构对不上，这个材质不画插画风：`,n.name||n.uuid));return}let o=``;for(let e of r)o+=`uniform vec4 lbwF_${e};\n`,i=i.replace(RegExp(`\\btexture2D\\s*\\(\\s*${e}\\s*,`,`g`),`lbwTexF(${e}, lbwF_${e}, `).replace(RegExp(`\\btexture\\s*\\(\\s*${e}\\s*,`,`g`),`lbwTexF(${e}, lbwF_${e}, `);let s=i.includes(`#include <emissivemap_fragment>`);i=i.replace(`#include <common>`,()=>{var e;return`#include <common>
`+((e=n.userData)!=null&&e.inkFg?`#define LBW_FG
`:``)+d+o}).replace(`#include <map_fragment>`,()=>`
#if defined( USE_MAP ) && ! defined( DECODE_VIDEO_TEXTURE )
vec4 lbwPreMap = diffuseColor;
#endif
#include <map_fragment>
#if defined( USE_MAP ) && ! defined( DECODE_VIDEO_TEXTURE )
if (lbwF_map.w < 0.999) diffuseColor = lbwPreMap * lbwTexInk(map, lbwF_map, vMapUv, 0.0, texture(map, vMapUv));
#endif
`).replace(`#include <emissivemap_fragment>`,()=>`#include <emissivemap_fragment>
vec3 lbwEm0 = totalEmissiveRadiance;`).replace(`#include <opaque_fragment>`,()=>p(!s)+`
#include <opaque_fragment>`).replace(`#include <tonemapping_fragment>`,()=>``),a=a.replace(`#include <common>`,()=>`#include <common>
attribute vec4 lbwEdge;
varying vec3 vLbwP;
varying vec4 vLbwE;`),a=a.includes(`#include <project_vertex>`)?a.replace(`#include <project_vertex>`,()=>`#include <project_vertex>

{
  vec4 lbwW = vec4(transformed, 1.0);
  vec4 lbwO = vec4(0.0, 0.0, 0.0, 1.0);
  #ifdef USE_BATCHING
  lbwW = batchingMatrix * lbwW; lbwO = batchingMatrix * lbwO;
  #endif
  #ifdef USE_INSTANCING
  lbwW = instanceMatrix * lbwW; lbwO = instanceMatrix * lbwO;
  #endif
  vLbwP = (modelMatrix * lbwW).xyz - (modelMatrix * lbwO).xyz;
  vLbwE = lbwEdge;
}
`):a.replace(`#include <begin_vertex>`,()=>`#include <begin_vertex>
vLbwP = (modelMatrix * vec4(transformed, 1.0)).xyz - modelMatrix[3].xyz;
vLbwE = lbwEdge;`),e.fragmentShader=i,e.vertexShader=a},te=e=>{if(_.has(e))return;let t={prevObc:B(e,`onBeforeCompile`)?e.onBeforeCompile:null,prevKeyFn:B(e,`customProgramCacheKey`)?e.customProgramCacheKey:null,prevKeyStr:e.onBeforeCompile.toString(),mapF:{value:new s(.5,.5,.5,1)},samplers:new Map,warned:!1};t.fn=function(e,n){t.prevObc&&t.prevObc!==z&&t.prevObc.call(this,e,n);let r=G(e,t,this);E===`ink`&&ee(e,t,this,r)},t.keyFn=function(){var e;let n=t.prevKeyFn?t.prevKeyFn.call(this):t.prevKeyStr;return E===`ink`?n+`|lbWS1`+((e=this.userData)!=null&&e.inkFg?`fg`:``):n},e.onBeforeCompile=t.fn,e.customProgramCacheKey=t.keyFn,U(()=>e.map,t.mapF,(e.name||e.type)+`.map`),_.set(e,t),E===`ink`&&(e.needsUpdate=!0),M=0},ne=()=>{for(let[e,t]of _)e.onBeforeCompile!==t.fn&&(t.prevObc=e.onBeforeCompile,t.prevKeyFn=B(e,`customProgramCacheKey`)&&e.customProgramCacheKey!==t.keyFn?e.customProgramCacheKey:null,t.prevKeyStr=e.onBeforeCompile.toString(),e.onBeforeCompile=t.fn,e.customProgramCacheKey=t.keyFn,e.needsUpdate=!0,M=0)},K=e=>{let t=b.get(e);if(t)return t;let r=e.attributes.position,i=e.attributes.normal,a=r.count,s=new Float32Array(a*3),c=1/0,l=1/0,u=1/0,d=-1/0,f=-1/0,p=-1/0;for(let e=0;e<a;e++){let t=r.getX(e),n=r.getY(e),i=r.getZ(e);s[e*3]=t,s[e*3+1]=n,s[e*3+2]=i,t<c&&(c=t),n<l&&(l=n),i<u&&(u=i),t>d&&(d=t),n>f&&(f=n),i>p&&(p=i)}let m=1/((Math.hypot(d-c,f-l,p-u)||1)*2e-5),h=new Int32Array(a),g=new Map,_=0;for(let e=0;e<a;e++){let t=Math.round(s[e*3]*m)+`,`+Math.round(s[e*3+1]*m)+`,`+Math.round(s[e*3+2]*m),n=g.get(t);n===void 0&&(n=_++,g.set(t,n)),h[e]=n}let v=new Float32Array(_*3),y=e.index?e.index.array:null,S=y?y.length:a,C=Math.max(0,e.drawRange.start),w=Math.min(S,C+(isFinite(e.drawRange.count)?e.drawRange.count:S)),T=new o,E=new o,D=new o,O=new o,k=new o,A=new o,j=new o,M=(e,t,n)=>{T.subVectors(t,e),E.subVectors(n,e);let r=T.length()*E.length();return r>0?Math.acos(Math.min(1,Math.max(-1,T.dot(E)/r))):0};for(let e=C-C%3;e+2<w;e+=3){let t=y?y[e]:e,n=y?y[e+1]:e+1,r=y?y[e+2]:e+2;if(O.fromArray(s,t*3),k.fromArray(s,n*3),A.fromArray(s,r*3),D.subVectors(A,k).cross(T.subVectors(O,k)),D.lengthSq()<1e-30)continue;if(D.normalize(),i){j.set(0,0,0);for(let e of[t,n,r])j.x+=i.getX(e),j.y+=i.getY(e),j.z+=i.getZ(e);j.dot(D)<0&&D.negate()}let a=M(O,k,A),o=M(k,A,O),c=M(A,O,k),l=h[t]*3;v[l]+=D.x*a,v[l+1]+=D.y*a,v[l+2]+=D.z*a,l=h[n]*3,v[l]+=D.x*o,v[l+1]+=D.y*o,v[l+2]+=D.z*o,l=h[r]*3,v[l]+=D.x*c,v[l+1]+=D.y*c,v[l+2]+=D.z*c}let N=new Float32Array(a*3);for(let e=0;e<a;e++){let t=h[e]*3,n=v[t],r=v[t+1],a=v[t+2],o=Math.hypot(n,r,a);o>1e-12?(n/=o,r/=o,a/=o):i?(n=i.getX(e),r=i.getY(e),a=i.getZ(e)):(n=0,r=1,a=0),N[e*3]=n,N[e*3+1]=r,N[e*3+2]=a}return t=new n.BufferGeometry,t.setAttribute(`position`,new n.BufferAttribute(s,3)),t.setAttribute(`normal`,new n.BufferAttribute(N,3)),y&&t.setIndex(new n.BufferAttribute(new y.constructor(y),1)),t.setDrawRange(e.drawRange.start,e.drawRange.count),t.computeBoundingSphere(),b.set(e,t),x.add(t),t},re=e=>{let t=S.get(e);return t||(t=new n.Group,t.name=`lbwHulls`,t.userData={lbwHull:!0,noFrame:!0,noInk:!0},t.matrixAutoUpdate=!1,t.matrixWorldAutoUpdate=!1,e.add(t),S.set(e,t),P??(P=e)),t},ie=(e,t)=>{var r,i;let a=e.geometry;if(!(a!=null&&(r=a.attributes)!=null&&r.position)||a.attributes.position.count<3||(i=a.morphAttributes)!=null&&i.position||e.isSkinnedMesh||e.isBatchedMesh)return;let o;e.isInstancedMesh?(o=new n.InstancedMesh(K(a),g.back,e.count),o.instanceMatrix=e.instanceMatrix,o.count=e.count):o=new n.Mesh(K(a),g.back),o.name=`lbwHull`,o.matrixAutoUpdate=!1,o.matrixWorldAutoUpdate=!1,o.frustumCulled=!1,o.castShadow=!1,o.receiveShadow=!1,o.raycast=()=>{},o.visible=!1,o.renderOrder=e.renderOrder,o.userData={lbwHull:!0,noFrame:!0,noInk:!0},o.onBeforeRender=function(){this.matrixWorld.copy(e.matrixWorld)},re(t).add(o),v.set(e,o),y.push({h:o,src:e,root:t}),T=!1},q=new WeakSet,J=new Set,ae=e=>{var t,r;if(!a.crease||!e||q.has(e))return;q.add(e);let i=(t=e.attributes)==null?void 0:t.position;if(!i||e.attributes.lbwEdge)return;let s=i.count,c=null;if(e.type===`BoxGeometry`&&e.attributes.uv){let t=e.attributes.uv;c=new Float32Array(s*4);for(let e=0;e<s;e++)c[e*4]=t.getX(e),c[e*4+1]=t.getY(e),c[e*4+3]=2}else if((e.type===`ExtrudeGeometry`||(r=e.userData)!=null&&r.inkCreases)&&!e.index&&s%3==0&&s<=3e5){let e=1/0,t=-1/0,n=1/0,r=-1/0,l=1/0,u=-1/0;for(let a=0;a<s;a++){let o=i.getX(a),s=i.getY(a),c=i.getZ(a);o<e&&(e=o),o>t&&(t=o),s<n&&(n=s),s>r&&(r=s),c<l&&(l=c),c>u&&(u=c)}let d=1/((Math.hypot(t-e,r-n,u-l)||1)*2e-5),f=Array(s);for(let e=0;e<s;e++)f[e]=Math.round(i.getX(e)*d)+`,`+Math.round(i.getY(e)*d)+`,`+Math.round(i.getZ(e)*d);let p=s/3,m=new Float32Array(p*3),h=new Map,g=new o,_=new o,v=new o,y=(e,t)=>f[e]<f[t]?f[e]+`|`+f[t]:f[t]+`|`+f[e];for(let e=0;e<p;e++){g.fromBufferAttribute(i,3*e),_.fromBufferAttribute(i,3*e+1),v.fromBufferAttribute(i,3*e+2),v.sub(_),_.sub(g),_.cross(v);let t=_.length()||1;m[3*e]=_.x/t,m[3*e+1]=_.y/t,m[3*e+2]=_.z/t;for(let[t,n]of[[1,2],[2,0],[0,1]]){let r=y(3*e+t,3*e+n),i=h.get(r);i||h.set(r,i=[]),i.push(e)}}let b=Math.cos((a.creaseAngle??40)*Math.PI/180);c=new Float32Array(s*4);for(let e=0;e<p;e++){let t=[0,0,0];[[1,2],[2,0],[0,1]].forEach(([n,r],i)=>{let a=h.get(y(3*e+n,3*e+r)),o=!0,s=!1;for(let t of a){if(t===e)continue;let n=m[3*e]*m[3*t]+m[3*e+1]*m[3*t+1]+m[3*e+2]*m[3*t+2]<b;o=s&&o||n,s=!0}o||(t[i]=1)});for(let n=0;n<3;n++)for(let r=0;r<3;r++)c[(3*e+n)*4+r]=+(r===n)+t[r];for(let t=0;t<3;t++)c[(3*e+t)*4+3]=3}}c&&(e.setAttribute(`lbwEdge`,new n.BufferAttribute(c,4)),J.add(e))},Y=e=>!!e&&e.isMeshStandardMaterial===!0,X=e=>Y(e)&&_.has(e)&&e.visible!==!1&&e.colorWrite!==!1&&e.depthWrite!==!1&&!e.wireframe&&!(e.transparent&&e.opacity<.995)&&!(e.alphaTest>0)&&!e.alphaMap&&!(e.transmission>0);function oe(e){if(!e)return;let t=[];e.traverse(e=>{var n;!((n=e.userData)!=null&&n.lbwHull)&&e.isMesh&&t.push(e)});for(let i of t){var n,r;let t=Array.isArray(i.material)?i.material:[i.material],a=!1;for(let e of t)Y(e)&&(te(e),a=!0);a&&!((n=i.userData)!=null&&n.noOutline)&&ae(i.geometry),a&&!v.has(i)&&!((r=i.userData)!=null&&r.noOutline)&&ie(i,e)}Z()}let Z=()=>{let e=E===`ink`;if(e){T=!1;for(let i of y){var t,r;let{h:o,src:s}=i,c=s.material,l=Array.isArray(c)?c[0]:c;o.material=(l==null?void 0:l.side)===n.DoubleSide?g.open:g.back;let u=e&&!((t=s.userData)!=null&&t.noOutline)&&(Array.isArray(c)?c.every(X):X(c))&&(a.bgLine>.5||!!(l!=null&&(r=l.userData)!=null&&r.inkFg));if(u){let e=s;for(;e&&e!==i.root;){if(!e.visible){u=!1;break}e=e.parent}e||(u=!1)}u&&(o.layers.mask=s.layers.mask,o.renderOrder=s.renderOrder,s.isInstancedMesh&&(o.count=s.count,o.instanceMatrix!==s.instanceMatrix&&(o.instanceMatrix=s.instanceMatrix))),o.visible=u}}else if(!T){for(let e of y)e.h.visible=!1;T=!0}},se=()=>{if(a.keyLight)return a.keyLight;if(O&&O.parent&&O.visible&&O.intensity>0)return O;let e=null,t=0;for(let n of A){if(!n.visible||!(n.intensity>0)||!(n.isDirectionalLight||n.isSpotLight||n.isPointLight))continue;let r=n.intensity*(n.castShadow?3:1)*(n.isDirectionalLight?1.5:1);r>t&&(t=r,e=n)}return e},Q=()=>P,ce=()=>{if(D-k>(A.length?90:10)){k=D,A=[];let e=Q();for(;e!=null&&e.parent;)e=e.parent;j=e,e==null||e.traverse(e=>{e.isLight&&A.push(e)})}let e=c.lbwHA.value;if(a.lightDir)e.copy(a.lightDir).normalize();else if(O=se(),O){if(O.getWorldPosition(F),O.isDirectionalLight&&O.target)O.target.getWorldPosition(I);else{let e=Q();e?e.getWorldPosition(I):I.set(0,0,0)}F.sub(I),F.lengthSq()>1e-12&&e.copy(F.normalize())}let t=c.lbwHB.value.crossVectors(e,R);t.lengthSq()<1e-6?t.set(1,0,0):t.normalize(),c.lbwHC.value.crossVectors(e,t).normalize()},$=e=>{E=e;for(let e of _.keys())e.needsUpdate=!0;Z()},le=(e,t)=>{let n=_.size+y.length;if(a.prewarm===!1||M===n||!(j!=null&&j.isScene)||!t)return;M=n;let r=E,i=r===`ink`?`real`:`ink`,o=[];E=i;for(let n of S.keys())try{o.push(e.compileAsync?e.compileAsync(n,t,j):e.compile(n,t,j))}catch{}$(r),Promise.all(o).then(()=>{M===n&&(N=i)},()=>{})},ue=(e,t)=>{let n=N;if(N=null,!n||n===E||!(j!=null&&j.isScene))return;let r=E,i=e.getScissor(new s),a=e.getScissorTest();$(n);try{e.setScissorTest(!0),e.setScissor(0,0,1,1),e.render(j,t)}catch{}finally{e.setScissor(i),e.setScissorTest(a),$(r)}};function de(e,t){if(D++,ce(),e){let n=e.getPixelRatio();e.getDrawingBufferSize(L),l.lbwRes.value.copy(L),c.lbwHatchP.value.x=a.hatch*n,c.lbwHatchP.value.y=a.hatchWidth*n,c.lbwRimP.value.z=n,c.lbwBand.value.z=a.hatchCurv/n,c.lbwHatchQ.value.y=a.crease*n,l.lbwLineP.value.x=a.line*n,D%30==0&&ne(),N&&ue(e,t),le(e,t)}for(let e of C)e.done&&D%30!=0||H(e);Z()}function fe(e){let t=e===`ink`?`ink`:`real`;if(t!==E){E=t;for(let e of _.keys())e.needsUpdate=!0}Z()}function pe(){for(let e of y)e.h.removeFromParent();for(let e of S.values())e.removeFromParent();for(let e of x)e.dispose();for(let e of J)e.deleteAttribute(`lbwEdge`);g.back.dispose(),g.open.dispose();for(let[e,t]of _)e.onBeforeCompile===t.fn&&(t.prevObc?e.onBeforeCompile=t.prevObc:delete e.onBeforeCompile,t.prevKeyFn?e.customProgramCacheKey=t.prevKeyFn:delete e.customProgramCacheKey),E===`ink`&&(e.needsUpdate=!0);_.clear(),y.length=0,S.clear(),x.clear(),J.clear(),C.length=0,E=`real`,P=null}function me(e){Object.assign(a,e),c.lbwInk.value.set(a.ink),c.lbwPaper.value.set(a.paper),c.lbwPal.value.set(a.sat,a.lift,a.mid,a.deep),c.lbwBand.value.x=a.lit,c.lbwBand.value.y=a.dark,c.lbwBand.value.w=a.ambient,c.lbwHatchP.value.z=a.hatchInk,c.lbwHatchP.value.w=a.grain,c.lbwHatchQ.value.x=a.hatchMid,c.lbwHatchQ.value.z=a.redKeep,c.lbwHatchQ.value.w=a.fgKeep,c.lbwRimP.value.x=a.rimBand,c.lbwRimP.value.y=a.rimMix,c.lbwRimP.value.w=a.rimAdd,l.lbwLineP.value.y=a.lineVar,l.lbwLineP.value.z=a.lineLight,c.lbwBg.value.set(a.bgLine,a.brush,0,0),Z()}return{apply:oe,set:fe,update:de,dispose:pe,tune:me,defaults:{...t,...r},get mode(){return E},uniforms:c,options:a,_debug:()=>({materials:_.size,hulls:y.length,visibleHulls:y.filter(e=>e.h.visible).length,key:(O==null?void 0:O.type)||null,textures:C.map(e=>{var t;return{at:e.label,keep:e.u.value.w,flat:e.tex&&((t=w.get(e.tex))==null?void 0:t.flat),done:e.done}}).filter(e=>e.flat!==void 0)})}}export{n as t};