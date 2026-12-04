(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,96094,e=>{var r=e.i(47662);let t="kernelBlurVaryingDeclaration",n="varying sampleCoord{X}: vec2f;";r.f.IncludesShadersStoreWGSL[t]||(r.f.IncludesShadersStoreWGSL[t]=n),e.s(["f",0,{name:t,shader:n}])},98137,e=>{var r=e.i(47662),t=e.i(96094);let n="kernelBlurVertex",a="vertexOutputs.sampleCoord{X}=vertexOutputs.sampleCenter+uniforms.delta*KERNEL_OFFSET{X};";r.f.IncludesShadersStoreWGSL[n]||(r.f.IncludesShadersStoreWGSL[n]=a);let s="kernelBlurVertexShader",l=`attribute position: vec2f;uniform delta: vec2f;varying sampleCenter: vec2f;
#include<kernelBlurVaryingDeclaration>[0..varyingCount]
#define CUSTOM_VERTEX_DEFINITIONS
@vertex
fn main(input : VertexInputs)->FragmentInputs {const madd: vec2f= vec2f(0.5,0.5);
#define CUSTOM_VERTEX_MAIN_BEGIN
vertexOutputs.sampleCenter=(vertexInputs.position*madd+madd);
#include<kernelBlurVertex>[0..varyingCount]
vertexOutputs.position= vec4f(vertexInputs.position,0.0,1.0);
#define CUSTOM_VERTEX_MAIN_END
}`;for(let e of(r.f.ShadersStoreWGSL[s]||(r.f.ShadersStoreWGSL[s]=l),[t.f,{name:n,shader:a}]))r.f.IncludesShadersStoreWGSL[e.name]||(r.f.IncludesShadersStoreWGSL[e.name]=e.shader);e.s(["kernelBlurVertexShaderWGSL",0,{name:s,shader:l}],98137)}])})();