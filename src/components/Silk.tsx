"use client";

import { useEffect, useRef } from "react";

const VERT = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;

const FRAG = `precision mediump float;
uniform vec2 r;uniform float t;uniform vec3 a;uniform vec3 b;uniform vec3 c;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,s=.5;for(int k=0;k<4;k++){v+=s*n(p);p=p*2.03+vec2(1.7,9.2);s*=.5;}return v;}
void main(){
vec2 uv=gl_FragCoord.xy/r.xy;vec2 q=uv*vec2(r.x/r.y,1.)*1.25;
float s=t*.035;
vec2 w=vec2(fbm(q+vec2(0.,s)),fbm(q+vec2(5.2,1.3)-s));
float f=fbm(q+2.4*w+vec2(s*.6,-s));
float fold=smoothstep(.3,.8,f);
float sheen=pow(smoothstep(.55,.95,fbm(q*1.4+3.*w+s)),2.);
vec3 col=mix(a,b,fold);col=mix(col,c,sheen*.85);col+=c*.12*smoothstep(.6,1.,f);
col*=.82+.36*uv.y;
float g=h(gl_FragCoord.xy+fract(t)*91.)-.5;col+=g*.045;
gl_FragColor=vec4(col,1.);}`;

type RGB = [number, number, number];

const hex = (v: string): RGB => {
  const x = parseInt(v.slice(1), 16);
  return [((x >> 16) & 255) / 255, ((x >> 8) & 255) / 255, (x & 255) / 255];
};

export const PALETTES: Record<string, [string, string, string]> = {
  hero: ["#050c17", "#13305a", "#6f93c2"],
  app: ["#07121f", "#173659", "#c9923a"],
  itra: ["#140a2c", "#43298a", "#c7b2ff"],
  admin: ["#061321", "#123a5e", "#a9d2f2"],
};

export default function Silk() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const gl = canvas.getContext("webgl", { antialias: false, powerPreference: "low-power" });
    if (!gl) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const sh = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const u = (n: string) => gl.getUniformLocation(prog, n);
    const uR = u("r"), uT = u("t"), uA = u("a"), uB = u("b"), uC = u("c");

    const scale = Math.min(window.devicePixelRatio, 2) * (window.innerWidth < 700 ? 0.35 : 0.5);
    const resize = () => {
      canvas.width = Math.round(window.innerWidth * scale);
      canvas.height = Math.round(window.innerHeight * scale);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();
    window.addEventListener("resize", resize);

    let cur = PALETTES.hero.map(hex);
    let target = cur;
    const onPalette = (e: Event) => {
      const name = (e as CustomEvent<string>).detail;
      if (PALETTES[name]) target = PALETTES[name].map(hex);
    };
    window.addEventListener("tist:palette", onPalette);

    let raf = 0, last = 0, visible = true;
    const start = performance.now();
    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      if (!visible || now - last < 33) return;
      last = now;
      cur = cur.map((c, i) => c.map((v, k) => v + (target[i][k] - v) * 0.05) as RGB);
      gl.uniform2f(uR, canvas.width, canvas.height);
      gl.uniform1f(uT, reduced ? 12 : (now - start) / 1000);
      gl.uniform3fv(uA, cur[0]);
      gl.uniform3fv(uB, cur[1]);
      gl.uniform3fv(uC, cur[2]);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    raf = requestAnimationFrame(draw);
    const onVis = () => (visible = document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onVis);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("tist:palette", onPalette);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return <canvas ref={ref} className="silk" aria-hidden="true" />;
}
