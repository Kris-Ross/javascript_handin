(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,81174,e=>{"use strict";var o=e.i(47662),i=e.i(81239),r=e.i(71154),d=e.i(79939),l=e.i(72079);let n="colorPixelShader",f=`#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)
#define VERTEXCOLOR
varying vec4 vColor;
#else
uniform vec4 color;
#endif
#include<clipPlaneFragmentDeclaration>
#include<fogFragmentDeclaration>
#define CUSTOM_FRAGMENT_DEFINITIONS
void main(void) {
#define CUSTOM_FRAGMENT_MAIN_BEGIN
#include<clipPlaneFragment>
#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)
gl_FragColor=vColor;
#else
gl_FragColor=color;
#endif
#include<fogFragment>(color,gl_FragColor)
#define CUSTOM_FRAGMENT_MAIN_END
}`;for(let e of(o.f.ShadersStore[n]||(o.f.ShadersStore[n]=f),[i.f,r.f,d.f,l.f]))o.f.IncludesShadersStore[e.name]||(o.f.IncludesShadersStore[e.name]=e.shader);e.s(["colorPixelShader",0,{name:n,shader:f}])}]);