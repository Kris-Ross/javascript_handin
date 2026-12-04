(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,53471,e=>{"use strict";var i=e.i(47662),t=e.i(847193),r=e.i(722352),o=e.i(862549),n=e.i(505748),f=e.i(231343),l=e.i(304340);let a="skyVertexShader",c=`attribute position: vec3f;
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
`;for(let e of(i.f.ShadersStoreWGSL[a]||(i.f.ShadersStoreWGSL[a]=c),[t.logDepthDeclarationWGSL,r.clipPlaneVertexDeclarationWGSL,o.f,n.clipPlaneVertexWGSL,f.f,l.f]))i.f.IncludesShadersStoreWGSL[e.name]||(i.f.IncludesShadersStoreWGSL[e.name]=e.shader);e.s(["skyVertexShaderWGSL",0,{name:a,shader:c}])}]);