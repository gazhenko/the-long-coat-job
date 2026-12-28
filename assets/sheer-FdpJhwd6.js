var e=new WeakSet,t=new WeakSet;function n(n,r){e.add(n);let i=n.onBeforeCompile;n.onBeforeCompile=(a,o)=>{i.call(n,a,o),function(n){if(t.has(n))return;t.add(n);let r=n.getContext(),i=n.renderBufferDirect,a=!1;n.renderBufferDirect=(t,o,s,c,l,u)=>{let d=e.has(c)&&!c.transparent;d!==a&&(a=d,d?r.enable(r.SAMPLE_ALPHA_TO_COVERAGE):r.disable(r.SAMPLE_ALPHA_TO_COVERAGE)),i.call(n,t,o,s,c,l,u)}}(o);let s=a.fragmentShader.replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
${r}
if (sheer < .004) discard;`),c=s.lastIndexOf(`}`);a.fragmentShader=`float sheer = 1.;
${s.slice(0,c)}  gl_FragColor.a *= sheer;
${s.slice(c)}`}}export{n as t};