import{Tn as e}from"./bits-B03d-dPL.js";var t={scale:{value:1}},n=n=>new e({transparent:!0,depthWrite:!1,depthTest:!1,side:2,uniforms:{color:{value:n},q:{value:0},radius:{value:1},scale:t.scale},vertexShader:`
    varying vec2 v; varying float at, wide; uniform float radius, q, scale;
    float out1(float q) { float k = 1.0 - min(1.0, q * 2.6); return (1.0 - k * k * k) * (1.0 + q * 0.12); }
    void main() {
      v = position.xy; at = (floor(q * 13.0) + 0.55) / 13.0; float r = radius * scale * out1(at) / max(0.02, out1(q));
      // The card is as wide for a big ring as for a small one
      wide = clamp(mix(0.075, 0.012, smoothstep(0.1, 1.0, at)) / max(0.05, r) * mix(1.0, scale, 0.6), 0.004, 0.2);
      vec4 c = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
      c.xy += position.xy * r * 1.1;
      gl_Position = projectionMatrix * c;
    }`,fragmentShader:`
    varying vec2 v; varying float at, wide; uniform vec3 color;
    float h(float n) { return fract(sin(n * 127.1) * 43758.5453); }
    // How far out the edge is when it has been cut with n straight cuts
    float cut(float a, float n, float seed) {
      float s = a / 6.2831853 * n, i = floor(s), st = 6.2831853 / n, A = i * st, B = A + st;
      vec2 p = (1.0 + 0.035 * (h(i + seed) - 0.5)) * vec2(cos(A), sin(A)), e = (1.0 + 0.035 * (h(mod(i + 1.0, n) + seed) - 0.5)) * vec2(cos(B), sin(B)) - p, d = vec2(cos(a), sin(a));
      return (p.x * e.y - p.y * e.x) / (d.x * e.y - d.y * e.x);
    }
    float ring(vec2 p, float k, float w) { float r = length(p), a = atan(p.y, p.x); a = a < 0.0 ? a + 6.2831853 : a; float o = cut(a, 21.0, k * 17.0) * 0.965, i = cut(a, 17.0, k * 17.0 + 5.0) * (0.965 - w), s = fwidth(r) * 0.8; return smoothstep(o + s, o - s, r) * smoothstep(i - s, i + s, r); }
    void main() {
      float k = floor(at * 13.0), w = wide; vec2 p = v * 1.1;
      float c = ring(p, k, w), sh = 0.3 * ring(p + vec2(-0.012, 0.022), k, w); if (c + sh < 0.004) discard;
      vec3 paper = color * (0.93 + 0.12 * h(floor(v.x * 90.0) + 57.0 * floor(v.y * 90.0)));
      gl_FragColor = vec4(mix(vec3(0.06, 0.03, 0.03), paper, c), max(c * 0.96, sh));
    }`}),r=[[0,`Left again.`],[1,`There’s a <em>wind</em>.`]],i={pond:[[0,`Left.`],[1,`Wind.`]],"long-coat":[[0,`Left.`],[1,`Wind.`]],bakery:[[0,`You’re doing it <em>again</em>.`],[1,`It’s gusty.`]],fete:[[0,`Left again, Stan.`],[1,`It comes over the <em>hill</em>.`]],crew:[[1,`Don’t say it.`],[0,`I didn’t say <em>anything</em>.`],[0,`…Left.`]]},a=.7;function o(e,t){let n=i[e.def.id],[o,s]=e.players,c=0,l=0,u=!1;n&&e.add({update(i){if(u)return;if(s.gliding&&s.control===`free`){c+=i,l=0;return}if(c<a){(s.grounded||s.swimming)&&(c=0);return}if(!s.grounded||s.down>0){(l+=i)>2.5&&(c=0);return}if(c=0,o.control!==`free`||s.control!==`free`||o.down>0||!t())return;u=!0;let d=e.save.noted(`wind`)??0;e.save.note(`wind`,d+1);for(let[t,i]of d?n:r)e.say(i,{by:t})}})}export{t as n,n as r,o as t};