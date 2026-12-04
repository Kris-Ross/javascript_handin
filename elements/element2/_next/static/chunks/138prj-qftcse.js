(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,4340,e=>{var t=e.i(47662);let r="fogVertex",i=`#ifdef FOG
#ifdef SCENE_UBO
vertexOutputs.vFogDistance=(scene.view*worldPos).xyz;
#else
vertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;
#endif
#endif
`;t.f.IncludesShadersStoreWGSL[r]||(t.f.IncludesShadersStoreWGSL[r]=i),e.s(["f",0,{name:r,shader:i}])},62549,e=>{var t=e.i(47662);let r="fogVertexDeclaration",i=`#ifdef FOG
varying vFogDistance: vec3f;
#endif
`;t.f.IncludesShadersStoreWGSL[r]||(t.f.IncludesShadersStoreWGSL[r]=i),e.s(["f",0,{name:r,shader:i}])},47193,e=>{var t=e.i(47662);let r="logDepthDeclaration",i=`#ifdef LOGARITHMICDEPTH
uniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;
#endif
`;t.f.IncludesShadersStoreWGSL[r]||(t.f.IncludesShadersStoreWGSL[r]=i),e.s(["f",0,{name:r,shader:i}])},31343,e=>{var t=e.i(47662);let r="logDepthVertex",i=`#ifdef LOGARITHMICDEPTH
vertexOutputs.vFragmentDepth=1.0+vertexOutputs.position.w;vertexOutputs.position.z=log2(max(0.000001,vertexOutputs.vFragmentDepth))*uniforms.logarithmicDepthConstant;
#endif
`;t.f.IncludesShadersStoreWGSL[r]||(t.f.IncludesShadersStoreWGSL[r]=i),e.s(["f",0,{name:r,shader:i}])},53471,e=>{var t=e.i(47662),r=e.i(47193),i=e.i(22352),o=e.i(62549),n=e.i(5748),f=e.i(31343),s=e.i(4340);let d="skyVertexShader",a=`attribute position: vec3f;
#ifdef VERTEXCOLOR
attribute color: vec4f;
#endif
uniform world: mat4x4f;uniform view: mat4x4f;uniform viewProjection: mat4x4f;
#ifdef POINTSIZE
uniform pointSize: f32;
#endif
varying vPositionW: vec3f;
#ifdef VERTEXCOLOR
varying vColor: vec4f;
#endif
#include<logDepthDeclaration>
#include<clipPlaneVertexDeclaration>
#include<fogVertexDeclaration>
#define CUSTOM_VERTEX_DEFINITIONS
@vertex
fn main(input : VertexInputs)->FragmentInputs {
#define CUSTOM_VERTEX_MAIN_BEGIN
vertexOutputs.position=uniforms.viewProjection*uniforms.world* vec4f(vertexInputs.position,1.0);var worldPos: vec4f=uniforms.world* vec4f(vertexInputs.position,1.0);vertexOutputs.vPositionW= worldPos.xyz;
#include<clipPlaneVertex>
#include<logDepthVertex>
#include<fogVertex>
#ifdef VERTEXCOLOR
vertexOutputs.vColor=vertexInputs.color;
#endif
#define CUSTOM_VERTEX_MAIN_END
}
`;for(let e of(t.f.ShadersStoreWGSL[d]||(t.f.ShadersStoreWGSL[d]=a),[r.f,i.f,o.f,n.f,f.f,s.f]))t.f.IncludesShadersStoreWGSL[e.name]||(t.f.IncludesShadersStoreWGSL[e.name]=e.shader);e.s(["skyVertexShaderWGSL",0,{name:d,shader:a}])}])})();