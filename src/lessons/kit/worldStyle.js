// 手绘插画风三渲二（Hand-drawn Illustrative 3D）：只给课本上长出来的“虚拟小世界”用，真课本、真书桌保持写实。
//
// 用法：
//   const WS = createWorldStyle(THREE, { ink: 0x3a2a20 });
//   WS.apply(root);                // 走一遍 root：就地给 MeshStandardMaterial 打补丁（每个材质只打一次），给网格配描边外壳；新加的东西可以再调
//   WS.set('real' | 'ink');        // 立即切换；'real' 用的就是原来那个着色器程序（和没打补丁一模一样），两套程序都编过以后切换不再编译
//   WS.update(renderer, camera);   // 每帧：描边/排线的像素宽度、主光方向、描边外壳的显隐、贴图分析；第一次会在后台把插画模式的程序编好
//   WS.dispose();                  // 拆掉描边外壳，补丁还原
//
// 插画模式里每个材质做的事（onBeforeCompile 串在已有补丁后面，材质不换，课里每帧改颜色/自发光/透明度照样生效）：
//   平涂：这一处受到的直射光 ÷ 这一处最多能受到的直射光（不算聚光灯光斑、远近衰减，只剩朝向和投影）→ 亮 / 中 / 暗 三块，
//         边缘按屏幕像素抗锯齿（干净利落，不是渐变）；颜色 = 本色（略去饱和、向纸白提一点）× 这一块的明度。
//   排线：中间调一层单向线、暗部再加一层交叉线；线长在物体上（以物体原点为锚，物体走到哪线跟到哪），
//         第一层和主光垂直切片（线和明暗交界线平行，像铜版画），间距按屏幕像素自适应（远近都是 3–5 px 一根，按 2 倍一档淡入淡出）。
//   贴图：像照片的贴图（茅草、石板、拼花地板、草地噪声）收成本色平块 + 最深处的几笔；画出来的图案（条纹、玫瑰）原样保留。
//         材质自己的 map 和补丁里自己采的 sampler2D（比如地面的 tGrass/tCob/tPar）都管；userData.inkKeepTextures 的材质不动它的贴图。
//   自发光照旧加上去（亮着的窗）；补丁里另加的自发光（“说到谁”的轮廓光）变成一圈干净的同色色带，不发虚。
//   描边：每个网格一个反面外壳（拷一份顶点，法线按位置焊接平滑，方盒子的角不裂），在屏幕空间外扩约 1.5 px，
//         粗细顺着表面有起伏，受光面细、背光面粗；透明、半透明、alphaTest、userData.noOutline 的不描。
// 精灵、点、线、ShaderMaterial、MeshBasicMaterial 一概不碰。

const KEY = 'lbWS1';
const BUILTIN_SAMPLERS = new Set(['map', 'alphaMap', 'aoMap', 'lightMap', 'emissiveMap', 'bumpMap', 'normalMap', 'displacementMap', 'roughnessMap', 'metalnessMap', 'envMap', 'specularMap', 'specularColorMap', 'specularIntensityMap', 'clearcoatMap', 'clearcoatNormalMap', 'clearcoatRoughnessMap', 'iridescenceMap', 'iridescenceThicknessMap', 'sheenColorMap', 'sheenRoughnessMap', 'anisotropyMap', 'transmissionMap', 'thicknessMap', 'gradientMap', 'matcap', 'dfgLUT', 'transmissionSamplerMap', 'ltc_1', 'ltc_2']);

const DEFAULTS = {
  ink: 0x3a2a20,          // 墨色（描边、排线）
  paper: 0xf5eedf,        // 纸白：颜色往这里提
  sat: 0.72,              // 饱和度（1 = 原样）
  lift: 0.16,             // 往纸白提多少
  mid: 0.82,              // 中间调的明度（sRGB 乘数）
  deep: 0.66,             // 暗部的明度
  lit: 0.2,               // 受光比例高于它算亮面
  dark: 0.05,             // 低于它算暗部
  ambient: 0.1,           // 算受光比例时环境光（半球光）占的分量（小：明暗主要跟着直射光和投影走）
  hatch: 4.2,             // 排线间距（CSS px）
  hatchWidth: 0.8,        // 排线线宽（CSS px）
  hatchInk: 0.8,          // 排线墨的浓度
  hatchMid: 0.85,         // 中间调那一层单向线再淡一点（相对浓度）
  hatchCurv: 0.07,        // 屏幕上太小的形（转得快：头、胳膊、栏杆）不排线、只留色块；按法线每 CSS 像素转多少弧度算
  grain: 0.05,            // 纸纹（屏幕上 1 px 的细点 + 5 px 左右的纤维起伏）
  crease: 1.0,            // 折角线宽度（CSS px，0 = 不画）：方盒子的棱、拉伸体（屋顶、琴身）的折边
  creaseAngle: 40,        // 拉伸体两个面夹角超过多少度算折边
  line: 1.5,              // 描边宽度（CSS px）
  lineVar: 0.45,          // 描边粗细起伏（±）
  lineLight: 0.35,        // 受光面变细、背光面变粗的程度
  lineBias: 0.6,          // 描边往镜头拉近一点（按描边宽度算），落地处的线不被地面吃掉
  rimBand: 0.45,          // 轮廓光变成色带：亮度超过它的部分算在色带里
  rimMix: 0.55,           // 色带的浓度
  rimAdd: 0.12,           // 另外保留一点原来的加色
  texKeep: 0,             // 像照片的贴图保留多少原样（0 = 全部收成平块）
  lightDir: null,         // 指定主光方向（世界坐标，指向光源）；不指定就在场景里找
  keyLight: null,         // 指定主光（Object3D）
  prewarm: true,
  redKeep: 0,
  fgKeep: 0,
  bgLine: 1,              // 背景（非 inkFg）的描边和折角线：1 = 和人物一样，0 = 背景不描线（只有人物有墨线，背景像刷出来的）
  brush: 0,               // 背景的笔刷纹理（水粉一样一块块深浅）              // userData.inkFg 的材质（人物、琴）保留原色、不提白（1 = 原样）：前景是清楚的黑白红，背景是淡淡的冷灰             // 红色保留多少饱和度（0 = 和别的颜色一样去饱和，1 = 红色原样）          // 在后台把另一套程序编好、在 1 个像素里画一次（第一次切换不卡）
};

export function createWorldStyle(THREE, opts = {}) {
  const O = { ...DEFAULTS, ...opts };
  const V3 = THREE.Vector3, V4 = THREE.Vector4;

  // ── 共享 uniform（调色、像素宽度、主光方向都只改这里）
  const U = {
    lbwInk: { value: new THREE.Color(O.ink) },
    lbwPaper: { value: new THREE.Color(O.paper) },
    lbwPal: { value: new V4(O.sat, O.lift, O.mid, O.deep) },
    lbwBand: { value: new V4(O.lit, O.dark, O.hatchCurv / 2, O.ambient) },
    lbwHatchP: { value: new V4(O.hatch * 2, O.hatchWidth * 2, O.hatchInk, O.grain) },
    lbwHatchQ: { value: new V4(O.hatchMid, O.crease * 2, O.redKeep, O.fgKeep) },
    lbwRimP: { value: new V4(O.rimBand, O.rimMix, 2, O.rimAdd) },
    lbwBg: { value: new V4(O.bgLine, O.brush, 0, 0) },
    lbwSkyF: { value: new V3(1, 1, 1) },          // 天色：前景（人物、主角）、背景各乘一个颜色；默认 1 = 不变。夜里前景暗得少、背景暗得多
    lbwSkyB: { value: new V3(1, 1, 1) },
    lbwAcc: { value: new V4(1, 0, 0, 0) },          // 强调色：w = 0 用原来的红色判断；w = 1 换成 rgb 这个色相
    lbwHA: { value: new V3(-0.29, 0.86, 0.42).normalize() },
    lbwHB: { value: new V3(1, 0, 0) },
    lbwHC: { value: new V3(0, 0, 1) },
  };
  const HU = { lbwRes: { value: new THREE.Vector2(1, 1) }, lbwLineP: { value: new V4(O.line * 2, O.lineVar, O.lineLight, 0) } };

  // ── GLSL
  const COMMON = /* glsl */`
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
`;
  const FRAG_PARS = /* glsl */`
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
${COMMON}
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
`;
  const MAP_FRAG = /* glsl */`
#if defined( USE_MAP ) && ! defined( DECODE_VIDEO_TEXTURE )
vec4 lbwPreMap = diffuseColor;
#endif
#include <map_fragment>
#if defined( USE_MAP ) && ! defined( DECODE_VIDEO_TEXTURE )
if (lbwF_map.w < 0.999) diffuseColor = lbwPreMap * lbwTexInk(map, lbwF_map, vMapUv, 0.0, texture(map, vMapUv));
#endif
`;
  const SUN = (THREE.ShaderChunk?.lights_pars_begin || '').includes('NUM_SUN_LIGHTS');
  const LIGHT_LOOPS = /* glsl */`
  #if NUM_DIR_LIGHTS > 0
  for (int i = 0; i < NUM_DIR_LIGHTS; i ++) { lbwMd += lbwLuma(directionalLights[ i ].color); }
  #endif
${SUN ? `  #if NUM_SUN_LIGHTS > 0
  for (int i = 0; i < NUM_SUN_LIGHTS; i ++) { lbwMd += lbwLuma(sunLights[ i ].color); }
  #endif
` : ''}  #if NUM_POINT_LIGHTS > 0
  for (int i = 0; i < NUM_POINT_LIGHTS; i ++) { vec3 lv = pointLights[ i ].position - lbwGP; lbwMd += lbwLuma(pointLights[ i ].color) * lbwAtt(length(lv), pointLights[ i ].distance, pointLights[ i ].decay); }
  #endif
  #if NUM_SPOT_LIGHTS > 0
  for (int i = 0; i < NUM_SPOT_LIGHTS; i ++) { vec3 lv = spotLights[ i ].position - lbwGP; float ac = dot(normalize(lv), spotLights[ i ].direction); lbwMd += lbwLuma(spotLights[ i ].color) * smoothstep(spotLights[ i ].coneCos, spotLights[ i ].penumbraCos, ac) * lbwAtt(length(lv), spotLights[ i ].distance, spotLights[ i ].decay); }
  #endif
  #if NUM_HEMI_LIGHTS > 0
  for (int i = 0; i < NUM_HEMI_LIGHTS; i ++) { lbwMi += max(lbwLuma(hemisphereLights[ i ].skyColor), lbwLuma(hemisphereLights[ i ].groundColor)); }
  #endif
`;
  const INK_FRAG = (needEm) => /* glsl */`
{
  ${needEm ? 'vec3 lbwEm0 = totalEmissiveRadiance;' : ''}
  vec3 lbwNw = inverseTransformDirection(normal, viewMatrix);
  vec3 lbwGP = - vViewPosition;
  float lbwMd = 0.0;
  float lbwMi = lbwLuma(ambientLightColor);
${LIGHT_LOOPS}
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
`;
  const VERT_P = /* glsl */`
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
`;

  // ── 描边外壳的材质（共用两份）：普通的；双面材质（裙子这种开口的面）的不往镜头拉、往后推一点，免得和看得见的里面那一层抢
  const HULL_VS = /* glsl */`
#include <common>
uniform vec2 lbwRes;
uniform vec4 lbwLineP;
uniform vec3 lbwHA;
uniform float lbwBias;
${COMMON}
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
`;
  const HULL_FS = /* glsl */`
uniform vec3 lbwInk;
void main() {
  gl_FragColor = vec4(lbwInk, 1.0);
  #include <colorspace_fragment>
}
`;
  const hullMat = (double) => {
    const m = new THREE.ShaderMaterial({
      uniforms: { lbwRes: HU.lbwRes, lbwLineP: HU.lbwLineP, lbwHA: U.lbwHA, lbwInk: U.lbwInk, lbwBias: { value: double ? 0 : O.lineBias } },
      vertexShader: HULL_VS, fragmentShader: HULL_FS,
      side: THREE.BackSide, depthTest: true, depthWrite: true, transparent: false, toneMapped: false, fog: false,
    });
    if (double) { m.polygonOffset = true; m.polygonOffsetFactor = 1; m.polygonOffsetUnits = 2; }
    m.name = double ? 'lbwHullOpen' : 'lbwHull';
    return m;
  };
  const HM = { back: hullMat(false), open: hullMat(true) };

  // ── 状态
  const patched = new Map();          // material → 记录
  const hullOf = new WeakMap();       // mesh → 外壳
  const hulls = [];                   // { h, src, root }
  const hullGeoCache = new WeakMap(); // 原几何 → 外壳几何
  const hullGeos = new Set();
  const containers = new Map();       // root → 放外壳的组
  const texRecs = [];                 // 要分析的贴图位置（材质的 map、补丁里自己采的 sampler）
  const texInfo = new WeakMap();      // texture → { ready, keep, mean }
  let hullsOff = false;          // 不描边的画风：外壳已经全藏好了
  let mode = 'real', frame = 0, keyLight = null, lightsAt = -1e9, lights = [], sceneRoot = null, warmFor = 0, warmDraw = null, root0 = null;
  const tmpA = new V3(), tmpB = new V3(), tmpV2 = new THREE.Vector2(), UP = new V3(0, 1, 0);
  const protoObc = THREE.Material.prototype.onBeforeCompile;
  const own = (o, k) => Object.prototype.hasOwnProperty.call(o, k);

  // ── 贴图：像照片（大片都是细碎的变化）就收成平块；画出来的（大片平的颜色）原样保留
  const classify = (tex) => {
    let info = texInfo.get(tex);
    if (info?.ready) return info;
    if (!info) { info = { ready: false, keep: 1, mean: new V3(0.5, 0.5, 0.5), flat: 0, top: 0 }; texInfo.set(tex, info); }
    const img = tex.image;
    if (tex.isVideoTexture || tex.isCompressedTexture || tex.isCubeTexture || tex.isData3DTexture || tex.isDataArrayTexture || tex.isRenderTargetTexture || tex.isDepthTexture) { info.ready = true; return info; }
    const w = img?.videoWidth || img?.naturalWidth || img?.width, h = img?.videoHeight || img?.naturalHeight || img?.height;
    if (!w || !h || img.complete === false) return info;
    try {
      const N = 64, c = document.createElement('canvas'); c.width = c.height = N;
      const x = c.getContext('2d', { willReadFrequently: true });
      if (tex.isDataTexture) {
        if (tex.format !== THREE.RGBAFormat || !(img.data instanceof Uint8Array || img.data instanceof Uint8ClampedArray)) { info.ready = true; return info; }
        const t2 = document.createElement('canvas'); t2.width = w; t2.height = h;
        t2.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(img.data.buffer, img.data.byteOffset, w * h * 4), w, h), 0, 0);
        x.drawImage(t2, 0, 0, N, N);
      } else x.drawImage(img, 0, 0, N, N);
      const d = x.getImageData(0, 0, N, N).data;
      const srgb = tex.colorSpace === THREE.SRGBColorSpace;
      const lin = (v) => { v /= 255; return srgb ? (v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)) : v; };
      const L = new Float32Array(N * N), hist = new Map(); let r = 0, g = 0, b = 0;
      for (let i = 0, j = 0; i < d.length; i += 4, j++) {
        const k = ((d[i] >> 4) << 8) | ((d[i + 1] >> 4) << 4) | (d[i + 2] >> 4); hist.set(k, (hist.get(k) || 0) + 1);
        r += lin(d[i]); g += lin(d[i + 1]); b += lin(d[i + 2]);
        L[j] = 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2];
      }
      let flat = 0;
      for (let y = 1; y < N - 1; y++) for (let x2 = 1; x2 < N - 1; x2++) {
        let lo = 255, hi = 0;
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const v = L[(y + dy) * N + x2 + dx]; if (v < lo) lo = v; if (v > hi) hi = v; }
        if (hi - lo < 9) flat++;
      }
      const n = N * N;
      info.flat = flat / ((N - 2) * (N - 2));
      info.top = [...hist.values()].sort((p, q) => q - p).slice(0, 4).reduce((s, v) => s + v, 0) / n;
      info.mean.set(r / n, g / n, b / n);
      const user = tex.userData?.inkFlat;
      info.keep = typeof user === 'number' ? 1 - Math.min(1, Math.max(0, user)) : (info.flat > 0.4 ? 1 : O.texKeep);
      info.ready = true;
    } catch (e) { info.ready = true; info.keep = 1; }
    return info;
  };
  const refreshTex = (r) => {
    const t = r.get();
    if (t !== r.tex) { r.tex = t; r.done = false; }
    if (r.done) return;
    if (!t || !t.isTexture) { r.u.value.w = 1; r.done = true; return; }
    const info = classify(t);
    if (info.ready) { r.u.value.set(info.mean.x, info.mean.y, info.mean.z, info.keep); r.done = true; }
  };
  const texRec = (get, u, label) => { const r = { get, u, label, tex: undefined, done: false }; texRecs.push(r); refreshTex(r); return r; };

  // ── 给材质打补丁。插画模式和写实模式是两个程序：写实模式只跑原来的 onBeforeCompile、缓存键也是原来的，
  //    所以就是原来那个程序；插画模式在后面再改一遍，缓存键加后缀。切换 = 让材质重新挑一次程序（都编过就直接拿缓存）。
  const userSamplers = (fs, uniforms) => {
    const out = [], re = /uniform\s+(?:(?:lowp|mediump|highp)\s+)?sampler2D\s+([^;]+);/g;
    let m;
    while ((m = re.exec(fs))) for (const raw of m[1].split(',')) { const n = raw.trim(); if (/^[A-Za-z_]\w*$/.test(n) && !BUILTIN_SAMPLERS.has(n) && !n.startsWith('lbw') && uniforms[n] && !out.includes(n)) out.push(n); }
    return out;
  };
  const prepare = (sh, rec, mat) => {          // 两种模式都做：把要用的 uniform 挂上（材质的 uniform 表留哪一份都齐全）
    Object.assign(sh.uniforms, U);
    sh.uniforms.lbwF_map = rec.mapF;
    const names = mat.userData?.inkKeepTextures ? [] : userSamplers(sh.fragmentShader, sh.uniforms);
    for (const name of names) {
      let s = rec.samplers.get(name);
      if (!s) { s = { u: { value: new V4(0.5, 0.5, 0.5, 1) }, src: null }; rec.samplers.set(name, s); texRec(() => s.src?.value, s.u, (mat.name || mat.type) + '.' + name); }
      s.src = sh.uniforms[name];
      sh.uniforms['lbwF_' + name] = s.u;
    }
    return names;
  };
  const inject = (sh, rec, mat, names) => {
    let fs = sh.fragmentShader, vs = sh.vertexShader;
    if (!fs.includes('#include <opaque_fragment>') || !fs.includes('#include <common>') || !vs.includes('#include <common>')) { if (!rec.warned) { rec.warned = true; console.warn('[worldStyle] 着色器结构对不上，这个材质不画插画风：', mat.name || mat.uuid); } return; }
    let decl = '';
    for (const name of names) {
      decl += `uniform vec4 lbwF_${name};\n`;
      fs = fs.replace(new RegExp(`\\btexture2D\\s*\\(\\s*${name}\\s*,`, 'g'), `lbwTexF(${name}, lbwF_${name}, `).replace(new RegExp(`\\btexture\\s*\\(\\s*${name}\\s*,`, 'g'), `lbwTexF(${name}, lbwF_${name}, `);
    }
    const hasEm = fs.includes('#include <emissivemap_fragment>');
    fs = fs.replace('#include <common>', () => '#include <common>\n' + (mat.userData?.inkFg ? '#define LBW_FG\n' : '') + FRAG_PARS + decl)
      .replace('#include <map_fragment>', () => MAP_FRAG)
      .replace('#include <emissivemap_fragment>', () => '#include <emissivemap_fragment>\nvec3 lbwEm0 = totalEmissiveRadiance;')
      .replace('#include <opaque_fragment>', () => INK_FRAG(!hasEm) + '\n#include <opaque_fragment>')
      .replace('#include <tonemapping_fragment>', () => '');
    vs = vs.replace('#include <common>', () => '#include <common>\nattribute vec4 lbwEdge;\nvarying vec3 vLbwP;\nvarying vec4 vLbwE;');
    vs = vs.includes('#include <project_vertex>') ? vs.replace('#include <project_vertex>', () => '#include <project_vertex>\n' + VERT_P)
      : vs.replace('#include <begin_vertex>', () => '#include <begin_vertex>\nvLbwP = (modelMatrix * vec4(transformed, 1.0)).xyz - modelMatrix[3].xyz;\nvLbwE = lbwEdge;');
    sh.fragmentShader = fs; sh.vertexShader = vs;
  };
  const patch = (m) => {
    if (patched.has(m)) return;
    const rec = {
      prevObc: own(m, 'onBeforeCompile') ? m.onBeforeCompile : null,
      prevKeyFn: own(m, 'customProgramCacheKey') ? m.customProgramCacheKey : null,
      prevKeyStr: m.onBeforeCompile.toString(),
      mapF: { value: new V4(0.5, 0.5, 0.5, 1) }, samplers: new Map(), warned: false,
    };
    rec.fn = function (sh, renderer) {
      if (rec.prevObc && rec.prevObc !== protoObc) rec.prevObc.call(this, sh, renderer);
      const names = prepare(sh, rec, this);
      if (mode === 'ink') inject(sh, rec, this, names);
    };
    rec.keyFn = function () { const base = rec.prevKeyFn ? rec.prevKeyFn.call(this) : rec.prevKeyStr; return mode === 'ink' ? base + '|' + KEY + (this.userData?.inkFg ? 'fg' : '') : base; };
    m.onBeforeCompile = rec.fn;
    m.customProgramCacheKey = rec.keyFn;
    texRec(() => m.map, rec.mapF, (m.name || m.type) + '.map');
    patched.set(m, rec);
    if (mode === 'ink') m.needsUpdate = true;
    warmFor = 0;
  };
  // 课里后来又给材质换了 onBeforeCompile（比如后加的轮廓光）：把新的串进来
  const repatch = () => {
    for (const [m, rec] of patched) {
      if (m.onBeforeCompile === rec.fn) continue;
      rec.prevObc = m.onBeforeCompile;
      rec.prevKeyFn = own(m, 'customProgramCacheKey') && m.customProgramCacheKey !== rec.keyFn ? m.customProgramCacheKey : null;
      rec.prevKeyStr = m.onBeforeCompile.toString();
      m.onBeforeCompile = rec.fn; m.customProgramCacheKey = rec.keyFn; m.needsUpdate = true; warmFor = 0;
    }
  };

  // ── 描边外壳的几何：拷一份位置和索引，法线按位置焊接、按角度加权平滑（方盒子的角朝外斜着推，线不裂）
  const hullGeometry = (src) => {
    let g = hullGeoCache.get(src);
    if (g) return g;
    const pos = src.attributes.position, nrm = src.attributes.normal, n = pos.count;
    const P = new Float32Array(n * 3);
    let x0 = Infinity, y0 = Infinity, z0 = Infinity, x1 = -Infinity, y1 = -Infinity, z1 = -Infinity;
    for (let i = 0; i < n; i++) {
      const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i); P[i * 3] = x; P[i * 3 + 1] = y; P[i * 3 + 2] = z;
      if (x < x0) x0 = x; if (y < y0) y0 = y; if (z < z0) z0 = z; if (x > x1) x1 = x; if (y > y1) y1 = y; if (z > z1) z1 = z;
    }
    const diag = Math.hypot(x1 - x0, y1 - y0, z1 - z0) || 1, inv = 1 / (diag * 2e-5);
    const ids = new Int32Array(n), map = new Map(); let next = 0;
    for (let i = 0; i < n; i++) {
      const k = Math.round(P[i * 3] * inv) + ',' + Math.round(P[i * 3 + 1] * inv) + ',' + Math.round(P[i * 3 + 2] * inv);
      let id = map.get(k); if (id === undefined) { id = next++; map.set(k, id); } ids[i] = id;
    }
    const acc = new Float32Array(next * 3), I = src.index ? src.index.array : null;
    const total = I ? I.length : n, start = Math.max(0, src.drawRange.start), end = Math.min(total, start + (isFinite(src.drawRange.count) ? src.drawRange.count : total));
    const e1 = new V3(), e2 = new V3(), fn = new V3(), pa = new V3(), pb = new V3(), pc = new V3(), on = new V3();
    const ang = (p, q, r) => { e1.subVectors(q, p); e2.subVectors(r, p); const l = e1.length() * e2.length(); return l > 0 ? Math.acos(Math.min(1, Math.max(-1, e1.dot(e2) / l))) : 0; };
    for (let t = start - (start % 3); t + 2 < end; t += 3) {
      const a = I ? I[t] : t, b = I ? I[t + 1] : t + 1, c = I ? I[t + 2] : t + 2;
      pa.fromArray(P, a * 3); pb.fromArray(P, b * 3); pc.fromArray(P, c * 3);
      fn.subVectors(pc, pb).cross(e1.subVectors(pa, pb));
      if (fn.lengthSq() < 1e-30) continue;
      fn.normalize();
      if (nrm) { on.set(0, 0, 0); for (const v of [a, b, c]) { on.x += nrm.getX(v); on.y += nrm.getY(v); on.z += nrm.getZ(v); } if (on.dot(fn) < 0) fn.negate(); }
      const wa = ang(pa, pb, pc), wb = ang(pb, pc, pa), wc = ang(pc, pa, pb);
      let j = ids[a] * 3; acc[j] += fn.x * wa; acc[j + 1] += fn.y * wa; acc[j + 2] += fn.z * wa;
      j = ids[b] * 3; acc[j] += fn.x * wb; acc[j + 1] += fn.y * wb; acc[j + 2] += fn.z * wb;
      j = ids[c] * 3; acc[j] += fn.x * wc; acc[j + 1] += fn.y * wc; acc[j + 2] += fn.z * wc;
    }
    const N = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const j = ids[i] * 3; let x = acc[j], y = acc[j + 1], z = acc[j + 2]; const l = Math.hypot(x, y, z);
      if (l > 1e-12) { x /= l; y /= l; z /= l; } else if (nrm) { x = nrm.getX(i); y = nrm.getY(i); z = nrm.getZ(i); } else { x = 0; y = 1; z = 0; }
      N[i * 3] = x; N[i * 3 + 1] = y; N[i * 3 + 2] = z;
    }
    g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(P, 3));
    g.setAttribute('normal', new THREE.BufferAttribute(N, 3));
    if (I) g.setIndex(new THREE.BufferAttribute(new (I.constructor)(I), 1));
    g.setDrawRange(src.drawRange.start, src.drawRange.count);
    g.computeBoundingSphere();
    hullGeoCache.set(src, g); hullGeos.add(g);
    return g;
  };
  const containerOf = (root) => {
    let c = containers.get(root);
    if (!c) { c = new THREE.Group(); c.name = 'lbwHulls'; c.userData = { lbwHull: true, noFrame: true, noInk: true }; c.matrixAutoUpdate = false; c.matrixWorldAutoUpdate = false; root.add(c); containers.set(root, c); root0 ??= root; }
    return c;
  };
  const addHull = (mesh, root) => {
    const geo = mesh.geometry;
    if (!geo?.attributes?.position || geo.attributes.position.count < 3 || geo.morphAttributes?.position || mesh.isSkinnedMesh || mesh.isBatchedMesh) return;
    let h;
    if (mesh.isInstancedMesh) { h = new THREE.InstancedMesh(hullGeometry(geo), HM.back, mesh.count); h.instanceMatrix = mesh.instanceMatrix; h.count = mesh.count; }          // 共用原来那份实例矩阵：人群怎么动，轮廓跟着动
    else h = new THREE.Mesh(hullGeometry(geo), HM.back);
    h.name = 'lbwHull'; h.matrixAutoUpdate = false; h.matrixWorldAutoUpdate = false; h.frustumCulled = false;
    h.castShadow = false; h.receiveShadow = false; h.raycast = () => {}; h.visible = false; h.renderOrder = mesh.renderOrder;
    h.userData = { lbwHull: true, noFrame: true, noInk: true };
    h.onBeforeRender = function () { this.matrixWorld.copy(mesh.matrixWorld); };
    containerOf(root).add(h);
    hullOf.set(mesh, h); hulls.push({ h, src: mesh, root }); hullsOff = false;
  };
  // ── 折角线：方盒子的每个面沿边画半条线（两个面合起来一条），拉伸体（屋顶、琴身）按两面夹角找折边。
  //    存在几何体上的一个属性里（w = 2 方盒子用 uv，w = 3 拉伸体用重心坐标）；没有这个属性的网格读到的 w 是 1，什么都不画
  const edged = new WeakSet(), edgedGeos = new Set();
  const creaseAttr = (geo) => {
    if (!O.crease || !geo || edged.has(geo)) return;
    edged.add(geo);
    const pos = geo.attributes?.position;
    if (!pos || geo.attributes.lbwEdge) return;
    const n = pos.count;
    let E = null;
    if (geo.type === 'BoxGeometry' && geo.attributes.uv) {
      const uv = geo.attributes.uv; E = new Float32Array(n * 4);
      for (let i = 0; i < n; i++) { E[i * 4] = uv.getX(i); E[i * 4 + 1] = uv.getY(i); E[i * 4 + 3] = 2; }
    } else if ((geo.type === 'ExtrudeGeometry' || geo.userData?.inkCreases) && !geo.index && n % 3 === 0 && n <= 300000) {
      let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity, z0 = Infinity, z1 = -Infinity;
      for (let i = 0; i < n; i++) { const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i); if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; if (z < z0) z0 = z; if (z > z1) z1 = z; }
      const inv = 1 / ((Math.hypot(x1 - x0, y1 - y0, z1 - z0) || 1) * 2e-5);
      const vk = new Array(n);
      for (let i = 0; i < n; i++) vk[i] = Math.round(pos.getX(i) * inv) + ',' + Math.round(pos.getY(i) * inv) + ',' + Math.round(pos.getZ(i) * inv);
      const T = n / 3, FN = new Float32Array(T * 3), edges = new Map(), a = new V3(), b = new V3(), c = new V3();
      const ek = (i, j) => (vk[i] < vk[j] ? vk[i] + '|' + vk[j] : vk[j] + '|' + vk[i]);
      for (let t = 0; t < T; t++) {
        a.fromBufferAttribute(pos, 3 * t); b.fromBufferAttribute(pos, 3 * t + 1); c.fromBufferAttribute(pos, 3 * t + 2);
        c.sub(b); b.sub(a); b.cross(c); const l = b.length() || 1; FN[3 * t] = b.x / l; FN[3 * t + 1] = b.y / l; FN[3 * t + 2] = b.z / l;
        for (const [i, j] of [[1, 2], [2, 0], [0, 1]]) { const k = ek(3 * t + i, 3 * t + j); let L = edges.get(k); if (!L) edges.set(k, (L = [])); L.push(t); }
      }
      const cosT = Math.cos(((O.creaseAngle ?? 40) * Math.PI) / 180);
      E = new Float32Array(n * 4);
      for (let t = 0; t < T; t++) {
        const smooth = [0, 0, 0];
        [[1, 2], [2, 0], [0, 1]].forEach(([i, j], opp) => {
          const L = edges.get(ek(3 * t + i, 3 * t + j)); let crease = true, seen = false;          // 没有邻面（开口的边）也算折边
          for (const u of L) {
            if (u === t) continue;
            const sharp = FN[3 * t] * FN[3 * u] + FN[3 * t + 1] * FN[3 * u + 1] + FN[3 * t + 2] * FN[3 * u + 2] < cosT;
            crease = seen ? crease || sharp : sharp; seen = true;
          }
          if (!crease) smooth[opp] = 1;
        });
        for (let k = 0; k < 3; k++) for (let q = 0; q < 3; q++) E[(3 * t + k) * 4 + q] = (q === k ? 1 : 0) + smooth[q];
        for (let k = 0; k < 3; k++) E[(3 * t + k) * 4 + 3] = 3;
      }
    }
    if (E) { geo.setAttribute('lbwEdge', new THREE.BufferAttribute(E, 4)); edgedGeos.add(geo); }
  };
  const isStd = (m) => !!m && m.isMeshStandardMaterial === true;
  const okMat = (m) => isStd(m) && patched.has(m) && m.visible !== false && m.colorWrite !== false && m.depthWrite !== false && !m.wireframe && !(m.transparent && m.opacity < 0.995) && !(m.alphaTest > 0) && !m.alphaMap && !(m.transmission > 0);

  function apply(root) {
    if (!root) return;
    const list = [];
    root.traverse((o) => { if (!o.userData?.lbwHull && o.isMesh) list.push(o); });
    for (const o of list) {
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      let any = false;
      for (const m of mats) if (isStd(m)) { patch(m); any = true; }
      if (any && !o.userData?.noOutline) creaseAttr(o.geometry);
      if (any && !hullOf.has(o) && !o.userData?.noOutline) addHull(o, root);
    }
    syncHulls();
  }

  // ── 每帧：外壳的显隐跟着原网格（自己和祖先都看得见、材质不透明才描）
  const syncHulls = () => {
    const ink = mode === 'ink';
    if (!ink) { if (!hullsOff) { for (const r of hulls) r.h.visible = false; hullsOff = true; } return; }          // 不描边：原来每帧也是把每个外壳设成不显示
    hullsOff = false;
    for (const r of hulls) {
      const { h, src } = r, m = src.material, first = Array.isArray(m) ? m[0] : m;
      h.material = first?.side === THREE.DoubleSide ? HM.open : HM.back;
      let vis = ink && !src.userData?.noOutline && (Array.isArray(m) ? m.every(okMat) : okMat(m)) && (O.bgLine > 0.5 || !!first?.userData?.inkFg);
      if (vis) { let o = src; while (o && o !== r.root) { if (!o.visible) { vis = false; break; } o = o.parent; } if (!o) vis = false; }
      if (vis) { h.layers.mask = src.layers.mask; h.renderOrder = src.renderOrder; if (src.isInstancedMesh) { h.count = src.count; if (h.instanceMatrix !== src.instanceMatrix) h.instanceMatrix = src.instanceMatrix; } }
      h.visible = vis;
    }
  };

  // ── 主光：优先投影子的平行光（稳定，不跟着人走），找到了就一直用它
  const pickKey = () => {
    if (O.keyLight) return O.keyLight;
    if (keyLight && keyLight.parent && keyLight.visible && keyLight.intensity > 0) return keyLight;
    let best = null, score = 0;
    for (const l of lights) {
      if (!l.visible || !(l.intensity > 0) || !(l.isDirectionalLight || l.isSpotLight || l.isPointLight)) continue;
      const s = l.intensity * (l.castShadow ? 3 : 1) * (l.isDirectionalLight ? 1.5 : 1);
      if (s > score) { score = s; best = l; }
    }
    return best;
  };
  const firstRoot = () => root0;
  const updateLight = () => {
    if (frame - lightsAt > (lights.length ? 90 : 10)) {
      lightsAt = frame; lights = [];
      let s = firstRoot(); while (s?.parent) s = s.parent;
      sceneRoot = s; s?.traverse((o) => { if (o.isLight) lights.push(o); });
    }
    const A = U.lbwHA.value;
    if (O.lightDir) A.copy(O.lightDir).normalize();
    else {
      keyLight = pickKey();
      if (keyLight) {
        keyLight.getWorldPosition(tmpA);
        if (keyLight.isDirectionalLight && keyLight.target) keyLight.target.getWorldPosition(tmpB);
        else { const r = firstRoot(); if (r) r.getWorldPosition(tmpB); else tmpB.set(0, 0, 0); }
        tmpA.sub(tmpB); if (tmpA.lengthSq() > 1e-12) A.copy(tmpA.normalize());
      }
    }
    const B = U.lbwHB.value.crossVectors(A, UP);
    if (B.lengthSq() < 1e-6) B.set(1, 0, 0); else B.normalize();
    U.lbwHC.value.crossVectors(A, B).normalize();
  };
  // 另一套程序提前编好（用真实场景的灯光），编好以后在 1 个像素里真画一次（显卡第一次用一个程序画时还要准备一下）：第一次切过去不卡
  const flip = (m) => { mode = m; for (const mat of patched.keys()) mat.needsUpdate = true; syncHulls(); };
  const prewarm = (renderer, camera) => {
    const sig = patched.size + hulls.length;
    if (O.prewarm === false || warmFor === sig || !sceneRoot?.isScene || !camera) return;
    warmFor = sig;
    const was = mode, other = was === 'ink' ? 'real' : 'ink', jobs = [];
    mode = other;
    for (const root of containers.keys()) { try { jobs.push(renderer.compileAsync ? renderer.compileAsync(root, camera, sceneRoot) : renderer.compile(root, camera, sceneRoot)); } catch (e) { /* 第一次露面时再编 */ } }
    flip(was);          // 每个材质按现在的模式重新挑程序（拿缓存，不编译）
    Promise.all(jobs).then(() => { if (warmFor === sig) warmDraw = other; }, () => {});
  };
  const drawWarm = (renderer, camera) => {
    const other = warmDraw; warmDraw = null;
    if (!other || other === mode || !sceneRoot?.isScene) return;
    const was = mode, sc = renderer.getScissor(new V4()), st = renderer.getScissorTest();
    flip(other);
    try { renderer.setScissorTest(true); renderer.setScissor(0, 0, 1, 1); renderer.render(sceneRoot, camera); } catch (e) { /* 画不了就算了 */ }
    finally { renderer.setScissor(sc); renderer.setScissorTest(st); flip(was); }
  };

  function update(renderer, camera) {
    frame++;
    updateLight();
    if (renderer) {
      const dpr = renderer.getPixelRatio();
      renderer.getDrawingBufferSize(tmpV2);
      HU.lbwRes.value.copy(tmpV2);
      U.lbwHatchP.value.x = O.hatch * dpr; U.lbwHatchP.value.y = O.hatchWidth * dpr;
      U.lbwRimP.value.z = dpr; U.lbwBand.value.z = O.hatchCurv / dpr; U.lbwHatchQ.value.y = O.crease * dpr;
      HU.lbwLineP.value.x = O.line * dpr;
      if (frame % 30 === 0) repatch();
      if (warmDraw) drawWarm(renderer, camera);
      prewarm(renderer, camera);
    }
    for (const r of texRecs) if (!r.done || frame % 30 === 0) refreshTex(r);
    syncHulls();
  }

  function set(m) {
    const next = m === 'ink' ? 'ink' : 'real';
    if (next !== mode) { mode = next; for (const mat of patched.keys()) mat.needsUpdate = true; }
    syncHulls();
  }

  function dispose() {
    for (const r of hulls) r.h.removeFromParent();
    for (const c of containers.values()) c.removeFromParent();
    for (const g of hullGeos) g.dispose();
    for (const g of edgedGeos) g.deleteAttribute('lbwEdge');
    HM.back.dispose(); HM.open.dispose();
    for (const [m, rec] of patched) {
      if (m.onBeforeCompile === rec.fn) {
        if (rec.prevObc) m.onBeforeCompile = rec.prevObc; else delete m.onBeforeCompile;
        if (rec.prevKeyFn) m.customProgramCacheKey = rec.prevKeyFn; else delete m.customProgramCacheKey;
      }
      if (mode === 'ink') m.needsUpdate = true;
    }
    patched.clear(); hulls.length = 0; containers.clear(); hullGeos.clear(); edgedGeos.clear(); texRecs.length = 0; mode = 'real'; root0 = null;
  }

  function tune(o) {          // 换一套参数（同一个插画模式，不重新编译）：颜色、排线、纸纹、描边粗细和起伏、红色保留
    Object.assign(O, o);
    U.lbwInk.value.set(O.ink); U.lbwPaper.value.set(O.paper); U.lbwPal.value.set(O.sat, O.lift, O.mid, O.deep);
    U.lbwBand.value.x = O.lit; U.lbwBand.value.y = O.dark; U.lbwBand.value.w = O.ambient;
    U.lbwHatchP.value.z = O.hatchInk; U.lbwHatchP.value.w = O.grain; U.lbwHatchQ.value.x = O.hatchMid; U.lbwHatchQ.value.z = O.redKeep; U.lbwHatchQ.value.w = O.fgKeep;
    U.lbwRimP.value.x = O.rimBand; U.lbwRimP.value.y = O.rimMix; U.lbwRimP.value.w = O.rimAdd;
    HU.lbwLineP.value.y = O.lineVar; HU.lbwLineP.value.z = O.lineLight; U.lbwBg.value.set(O.bgLine, O.brush, 0, 0); syncHulls();
  }

  return {
    apply, set, update, dispose, tune, defaults: { ...DEFAULTS, ...opts },
    get mode() { return mode; },
    uniforms: U, options: O,
    _debug: () => ({ materials: patched.size, hulls: hulls.length, visibleHulls: hulls.filter((r) => r.h.visible).length, key: keyLight?.type || null, textures: texRecs.map((r) => ({ at: r.label, keep: r.u.value.w, flat: r.tex && texInfo.get(r.tex)?.flat, done: r.done })).filter((t) => t.flat !== undefined) }),
  };
}
