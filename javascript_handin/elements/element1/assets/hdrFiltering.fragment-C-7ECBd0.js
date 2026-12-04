import{S as r}from"./index-D7YXnQU2.js";import{h as o}from"./helperFunctions-Cqm1c90R.js";import{i as t,h as a}from"./hdrFilteringFunctions-DfCn7Nd1.js";import{p as c}from"./pbrBRDFFunctions-BC3otzbS.js";const i="hdrFilteringPixelShader",n=`#include<helperFunctions>
#include<importanceSampling>
#include<pbrBRDFFunctions>
#include<hdrFilteringFunctions>
uniform float alphaG;uniform samplerCube inputTexture;uniform vec2 vFilteringInfo;uniform float hdrScale;varying vec3 direction;void main() {vec3 color=radiance(alphaG,inputTexture,direction,vFilteringInfo);gl_FragColor=vec4(color*hdrScale,1.0);}`;r.ShadersStore[i]||(r.ShadersStore[i]=n);const l=[o,t,c,a];for(const e of l)r.IncludesShadersStore[e.name]||(r.IncludesShadersStore[e.name]=e.shader);const m={name:i,shader:n};export{m as hdrFilteringPixelShader};
