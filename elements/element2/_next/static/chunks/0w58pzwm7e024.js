(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,42767,e=>{"use strict";var i=e.i(47662);let o="glowMapMergeVertexShader",t=`attribute vec2 position;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);
#define CUSTOM_VERTEX_DEFINITIONS
void main(void) {
#define CUSTOM_VERTEX_MAIN_BEGIN
vUV=position*madd+madd;gl_Position=vec4(position,0.0,1.0);
#define CUSTOM_VERTEX_MAIN_END
}`;i.f.ShadersStore[o]||(i.f.ShadersStore[o]=t),e.s(["glowMapMergeVertexShader",0,{name:o,shader:t}])}]);