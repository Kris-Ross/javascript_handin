(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,4340,e=>{var i=e.i(47662);let t="fogVertex",r=`#ifdef FOG
#ifdef SCENE_UBO
vertexOutputs.vFogDistance=(scene.view*worldPos).xyz;
#else
vertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;
#endif
#endif
`;i.f.IncludesShadersStoreWGSL[t]||(i.f.IncludesShadersStoreWGSL[t]=r),e.s(["f",0,{name:t,shader:r}])},62549,e=>{var i=e.i(47662);let t="fogVertexDeclaration",r=`#ifdef FOG
varying vFogDistance: vec3f;
#endif
`;i.f.IncludesShadersStoreWGSL[t]||(i.f.IncludesShadersStoreWGSL[t]=r),e.s(["f",0,{name:t,shader:r}])},64104,e=>{var i=e.i(47662);let t="vertexColorMixing",r=`#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)
vertexOutputs.vColor=vec4f(1.0);
#ifdef VERTEXCOLOR
#ifdef VERTEXALPHA
vertexOutputs.vColor*=colorUpdated;
#else
vertexOutputs.vColor=vec4f(vertexOutputs.vColor.rgb*colorUpdated.rgb,vertexOutputs.vColor.a);
#endif
#endif
#ifdef INSTANCESCOLOR
vertexOutputs.vColor*=vertexInputs.instanceColor;
#endif
#endif
`;i.f.IncludesShadersStoreWGSL[t]||(i.f.IncludesShadersStoreWGSL[t]=r),e.s(["f",0,{name:t,shader:r}])},39363,e=>{var i=e.i(47662),t=e.i(97603),r=e.i(70456),o=e.i(22352),n=e.i(62549),f=e.i(33077),d=e.i(93828),s=e.i(31752),l=e.i(26106),a=e.i(5748),c=e.i(4340),u=e.i(64104);let S="colorVertexShader",v=`attribute position: vec3f;
#ifdef VERTEXCOLOR
attribute color: vec4f;
#endif
#include<bonesDeclaration>
#include<bakedVertexAnimationDeclaration>
#include<clipPlaneVertexDeclaration>
#include<fogVertexDeclaration>
#ifdef FOG
uniform view: mat4x4f;
#endif
#include<instancesDeclaration>
uniform viewProjection: mat4x4f;
#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)
varying vColor: vec4f;
#endif
#define CUSTOM_VERTEX_DEFINITIONS
@vertex
fn main(input : VertexInputs)->FragmentInputs {
#define CUSTOM_VERTEX_MAIN_BEGIN
#ifdef VERTEXCOLOR
var colorUpdated: vec4f=vertexInputs.color;
#endif
#include<instancesVertex>
#include<bonesVertex>
#include<bakedVertexAnimation>
var worldPos: vec4f=finalWorld* vec4f(vertexInputs.position,1.0);vertexOutputs.position=uniforms.viewProjection*worldPos;
#include<clipPlaneVertex>
#include<fogVertex>
#include<vertexColorMixing>
#define CUSTOM_VERTEX_MAIN_END
}`;for(let e of(i.f.ShadersStoreWGSL[S]||(i.f.ShadersStoreWGSL[S]=v),[t.f,r.f,o.f,n.f,f.f,d.f,s.f,l.f,a.f,c.f,u.f]))i.f.IncludesShadersStoreWGSL[e.name]||(i.f.IncludesShadersStoreWGSL[e.name]=e.shader);e.s(["colorVertexShaderWGSL",0,{name:S,shader:v}])}])})();