(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,93198,e=>{var r=e.i(47662);let n="kernelBlurVaryingDeclaration",a="varying vec2 sampleCoord{X};";r.f.IncludesShadersStore[n]||(r.f.IncludesShadersStore[n]=a),e.s(["f",0,{name:n,shader:a}])},33150,e=>{var r=e.i(47662),n=e.i(93198);let a="kernelBlurVertex",t="sampleCoord{X}=sampleCenter+delta*KERNEL_OFFSET{X};";r.f.IncludesShadersStore[a]||(r.f.IncludesShadersStore[a]=t);let d="kernelBlurVertexShader",l=`attribute vec2 position;uniform vec2 delta;varying vec2 sampleCenter;
#include<kernelBlurVaryingDeclaration>[0..varyingCount]
const vec2 madd=vec2(0.5,0.5);
#define CUSTOM_VERTEX_DEFINITIONS
void main(void) {
#define CUSTOM_VERTEX_MAIN_BEGIN
sampleCenter=(position*madd+madd);
#include<kernelBlurVertex>[0..varyingCount]
gl_Position=vec4(position,0.0,1.0);
#define CUSTOM_VERTEX_MAIN_END
}`;for(let e of(r.f.ShadersStore[d]||(r.f.ShadersStore[d]=l),[n.f,{name:a,shader:t}]))r.f.IncludesShadersStore[e.name]||(r.f.IncludesShadersStore[e.name]=e.shader);e.s(["kernelBlurVertexShader",0,{name:d,shader:l}],33150)}])})();