(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,757152,e=>{"use strict";var t=e.i(47662),o=e.i(360896),r=e.i(980239);let i="volumetricLightingRenderVolumeVertexShader",s=`#include<sceneUboDeclaration>
#include<meshUboDeclaration>
attribute position : vec3f;varying vWorldPos: vec4f;@vertex
fn main(input : VertexInputs)->FragmentInputs {let worldPos=mesh.world*vec4f(vertexInputs.position,1.0);vertexOutputs.vWorldPos=worldPos;vertexOutputs.position=scene.viewProjection*worldPos;}
`;for(let e of(t.f.ShadersStoreWGSL[i]||(t.f.ShadersStoreWGSL[i]=s),[o.f,r.f]))t.f.IncludesShadersStoreWGSL[e.name]||(t.f.IncludesShadersStoreWGSL[e.name]=e.shader);e.s(["volumetricLightingRenderVolumeVertexShaderWGSL",0,{name:i,shader:s}])}]);