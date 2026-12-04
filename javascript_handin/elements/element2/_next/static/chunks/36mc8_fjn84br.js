(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,3011,e=>{var i=e.i(47662);let o="fogVertex",r=`#ifdef FOG
vFogDistance=(view*worldPos).xyz;
#endif
`;i.f.IncludesShadersStore[o]||(i.f.IncludesShadersStore[o]=r),e.s(["f",0,{name:o,shader:r}])},32541,e=>{var i=e.i(47662),o=e.i(45224),r=e.i(59092),t=e.i(91999),n=e.i(34760),d=e.i(41746),f=e.i(3011);let l="skyVertexShader",c=`precision highp float;attribute vec3 position;
#ifdef VERTEXCOLOR
attribute vec4 color;
#endif
uniform mat4 world;uniform mat4 view;uniform mat4 viewProjection;
#ifdef POINTSIZE
uniform float pointSize;
#endif
varying vec3 vPositionW;
#ifdef VERTEXCOLOR
varying vec4 vColor;
#endif
#include<logDepthDeclaration>
#include<clipPlaneVertexDeclaration>
#include<fogVertexDeclaration>
#define CUSTOM_VERTEX_DEFINITIONS
void main(void) {
#define CUSTOM_VERTEX_MAIN_BEGIN
gl_Position=viewProjection*world*vec4(position,1.0);vec4 worldPos=world*vec4(position,1.0);vPositionW=vec3(worldPos);
#include<clipPlaneVertex>
#include<logDepthVertex>
#include<fogVertex>
#ifdef VERTEXCOLOR
vColor=color;
#endif
#if defined(POINTSIZE) && !defined(WEBGPU)
gl_PointSize=pointSize;
#endif
#define CUSTOM_VERTEX_MAIN_END
}
`;for(let e of(i.f.ShadersStore[l]||(i.f.ShadersStore[l]=c),[o.f,r.f,t.f,n.f,d.f,f.f]))i.f.IncludesShadersStore[e.name]||(i.f.IncludesShadersStore[e.name]=e.shader);e.s(["skyVertexShader",0,{name:l,shader:c}])}])})();