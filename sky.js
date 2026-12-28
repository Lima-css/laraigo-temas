// Paisajes dibujados con un shader WebGL propio: aurora boreal o amanecer rosado.
// XA_SKY.mount(contenedor, "scene" | "strip"): "scene" = paisaje completo (login), "strip" = franja (barra superior).
(() => {
  "use strict";

  const VERT = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";
  const FRAG = `
precision highp float;
uniform vec2 uRes; uniform float uT; uniform float uStrip; uniform float uRosa;

float hash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float noise(vec2 p){
  vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y);
}
float fbm(vec2 p){ float s=0.,a=.5; for(int i=0;i<4;i++){ s+=a*noise(p); p*=2.03; a*=.5; } return s; }

// Una cortina de aurora: borde inferior nítido, rayos verticales y desvanecido hacia arriba
vec3 curtain(vec2 p, float seed, float base, float k, vec3 lo, vec3 hi){
  float w = base + .07*sin(p.x*2.1+uT*.16+seed) + .04*sin(p.x*4.9-uT*.21+seed*2.) + .12*(noise(vec2(p.x*1.7+seed*3.,uT*.07))-.5);
  float d = p.y - w;
  float rays = .35 + .65*noise(vec2(p.x*26.+seed*9.+sin(uT*.13+p.x*3.)*1.5, uT*.35+seed));
  rays *= .55 + .45*noise(vec2(p.x*70.-uT*.4, seed));
  float body = smoothstep(-.02,.035,d) * exp(-max(d,0.)*k);
  float gate = .28+.72*smoothstep(.22,.7,noise(vec2(p.x*1.1+seed*5.-uT*.03, uT*.05)));
  return mix(lo,hi,clamp(d*k*.42,0.,1.)) * body * rays * gate;
}

float stars(vec2 p, float n){
  vec2 g=p*n, i=floor(g), f=fract(g)-.5;
  float h=hash(i);
  vec2 o=(vec2(hash(i+7.),hash(i+13.))-.5)*.7;
  return step(.90,h)*smoothstep(.09,.0,length(f-o))*(.55+.45*sin(uT*(1.+h*2.)+h*60.));
}

// Amanecer rosado: degradado durazno-rosa-lila, sol bajo y nubes alargadas
vec3 dawn(vec2 p){
  vec3 c=mix(vec3(1.,.80,.70),vec3(.98,.56,.66),smoothstep(0.,.26,p.y));
  c=mix(c,vec3(.74,.40,.66),smoothstep(.22,.55,p.y));
  c=mix(c,vec3(.40,.25,.54),smoothstep(.5,.95,p.y));
  float d=length(p-vec2(uRes.x/uRes.y*.70,.25));
  if(uStrip<.5) c=mix(c+vec3(1.,.55,.42)*.38*exp(-d*4.5),vec3(1.,.93,.90),smoothstep(.105,.101,d)*.95);
  float n=fbm(vec2(p.x*1.6-uT*.022, p.y*8.+fbm(p*3.+uT*.02)));
  float cl=smoothstep(.46,.78,n)*smoothstep(.03,.16,p.y);
  c=mix(c,mix(vec3(1.,.83,.80),vec3(.86,.50,.72),smoothstep(.15,.7,p.y)),cl*.75);
  c+=vec3(1.,.93,.97)*stars(p,34.)*smoothstep(.38,.75,p.y);
  return c;
}

vec3 sky(vec2 p){
  if(uRosa>.5) return dawn(p);
  vec3 c = mix(vec3(.055,.16,.27), vec3(.016,.035,.09), smoothstep(0.,.75,p.y));
  c += vec3(.85,.93,1.)*(stars(p,34.) + .6*stars(p+3.1,60.));
  vec3 a = curtain(p,1.3,.27,4.6,vec3(.16,.95,.66),vec3(.30,.28,.95))*1.25;
  a += curtain(p,4.1,.38,5.5,vec3(.12,.78,.80),vec3(.62,.26,.86))*.85;
  a += curtain(p,7.7,.18,7.5,vec3(.35,1.,.62),vec3(.10,.55,.75))*.6;
  return c + a;
}

float ridge(float x, float s, float amp, float base){
  float r=0., a=.5; float q=x*s;
  for(int i=0;i<5;i++){ r+=a*(1.-abs(2.*noise(vec2(q,s))-1.)); q*=2.1; a*=.48; }
  return base+amp*r;
}

// Bosque de abetos: silueta triangular dentada por celda
float pines(vec2 p, float n, float h){
  float m=0.;
  for(int k=0;k<2;k++){
    float x=p.x*n+float(k)*.5, i=floor(x), f=abs(fract(x)-.5);
    float hh=h*(.45+.75*hash(vec2(i,float(k)*3.+n)));
    float y=p.y/hh;
    float saw=.72+.28*fract(y*5.);
    m=max(m, step(0.,y)*step(y,1.)*step(f, .46*(1.-y)*saw+.012));
  }
  return m;
}

vec3 land(vec2 p, float asp){
  vec3 c=sky(p);
  float r1=ridge(p.x,1.6,.23,-.045);
  if(p.y<r1){
    float snow=smoothstep(.25,.6,fbm(vec2(p.x*14.,p.y*22.))+ (p.y-r1)*2.2);
    if(uRosa>.5){
      c=mix(vec3(.60,.35,.54), vec3(1.,.82,.84), snow*.85);
      c=mix(c,vec3(.98,.68,.70),smoothstep(.13,0.,p.y)*.75);
    } else {
      c=mix(vec3(.05,.115,.21), vec3(.30,.47,.62), snow*.62);
      c+=vec3(.05,.20,.17)*smoothstep(.12,0.,r1-p.y);
      c=mix(c,vec3(.07,.18,.28),smoothstep(.12,0.,p.y)*.7);
    }
  }
  float r2=ridge(p.x+4.,2.7,.09,-.03);
  if(p.y<r2) c=uRosa>.5 ? vec3(.70,.41,.58) : vec3(.028,.075,.145);
  c=mix(c,uRosa>.5 ? mix(vec3(.50,.22,.42),vec3(.36,.14,.32),smoothstep(.06,0.,p.y)) : vec3(.014,.042,.085),pines(p,24.,.062));
  // Cabaña con ventana encendida
  vec2 q=(p-vec2(asp*.8,0.))*vec2(1.,1.);
  float body=step(abs(q.x),.030)*step(0.,q.y)*step(q.y,.026);
  float roof=step(0.,q.y-.024)*step(abs(q.x),.040-(q.y-.024)*1.25)*step(q.y,.056);
  c=mix(c,vec3(.035,.03,.05),body);
  c=mix(c,uRosa>.5 ? vec3(1.,.90,.92) : vec3(.62,.76,.88),roof);
  float win=step(abs(abs(q.x)-.013),.0065)*step(abs(q.y-.013),.0065);
  c=mix(c,vec3(1.,.74,.36),win);
  c+=vec3(1.,.55,.18)*.32*exp(-length((q-vec2(0.,.012))*vec2(1.,1.3))*26.)*(.92+.08*sin(uT*2.3));
  return c;
}

void main(){
  vec2 uv=gl_FragCoord.xy/uRes;
  vec3 c;
  if(uStrip>.5){
    // Barra superior: se mira una ventana baja del cielo, muy ancha
    vec2 p=vec2(uv.x*uRes.x/520., .14+uv.y*.50);
    c=sky(p)*.92;
    if(uRosa>.5) c=dawn(p+vec2(0.,.10))*vec3(.82,.50,.68); // más oscuro: encima va texto blanco
    float r=ridge(p.x+2.,2.2,.13,.10);
    if(p.y<r) c=uRosa>.5 ? mix(vec3(.45,.17,.36),vec3(.95,.70,.78),smoothstep(.055,0.,r-p.y)*.5)
                         : mix(vec3(.03,.075,.15),vec3(.30,.46,.60),smoothstep(.055,0.,r-p.y)*.55);
  } else {
    float asp=uRes.x/uRes.y, H=.27;
    vec2 p=vec2(uv.x*asp, uv.y-H);
    if(p.y>=0.) c=land(p,asp);
    else {
      // Lago helado: reflejo con ondulación horizontal
      float d=-p.y;
      float wob=(noise(vec2(p.x*7.,d*90.-uT*.5))-.5)*.05*smoothstep(0.,.2,d);
      c=land(vec2(p.x+wob, d*1.25+.002),asp)*(.62-.9*d)+vec3(.012,.04,.07);
      if(uRosa>.5) c=c*1.25+vec3(.16,.06,.10);
      c+=vec3(.35,.6,.7)*.10*smoothstep(.62,.8,noise(vec2(p.x*5.,d*120.)))*smoothstep(.0,.05,d);
      c+=vec3(.35,.6,.7)*.22*smoothstep(.006,.0,d);
      // Orilla nevada en primer plano
      float bank=-.205+.035*sin(p.x*1.7+.6)+.018*sin(p.x*4.1);
      float s=smoothstep(.004,-.004,p.y-bank);
      vec3 sn=mix(vec3(.50,.69,.84),vec3(.13,.24,.40),smoothstep(0.,.10,bank-p.y));
      if(uRosa>.5) sn=mix(vec3(1.,.93,.95),vec3(.88,.66,.78),smoothstep(0.,.14,bank-p.y));
      sn+=.05*step(.985,hash(floor(gl_FragCoord.xy/2.)));
      c=mix(c,sn,s);
    }
    c*=1.-(uRosa>.5?.14:.30)*pow(length(uv-.5)*1.25,2.5);
  }
  c+= (hash(gl_FragCoord.xy)-.5)/200.;
  gl_FragColor=vec4(pow(max(c,0.),vec3(.92)),1.);
}`;

  function mount(host, kind, still, rosa) {
    const canvas = document.createElement("canvas");
    canvas.className = "xa-sky xa-sky-" + kind;
    canvas.setAttribute("aria-hidden", "true");
    const gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
    if (!gl) return null; // sin WebGL queda el degradado de theme.css

    const prog = gl.createProgram();
    for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]]) {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      gl.attachShader(prog, s);
    }
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.warn("[Navidad Aurora] El shader no compiló; se usa el fondo estático.");
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      return null;
    }
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "a");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const u = (n) => gl.getUniformLocation(prog, n);
    const uRes = u("uRes"), uT = u("uT");
    gl.uniform1f(u("uStrip"), kind === "strip" ? 1 : 0);
    gl.uniform1f(u("uRosa"), rosa ? 1 : 0);

    let raf = 0, last = -1e9, dead = false;
    const gap = kind === "strip" ? 50 : 33; // 20 y 30 fps: la aurora es lenta
    function size() {
      // Se limita la resolución para no cargar la GPU
      const r = canvas.getBoundingClientRect();
      const k = Math.min(1, 1600 / Math.max(1, r.width));
      const w = Math.max(1, Math.round(r.width * k)), h = Math.max(1, Math.round(r.height * k));
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    }
    function paint(now) {
      size();
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uT, still ? 12 : (now / 1000) % 3600);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    function loop(now) {
      if (dead) return;
      raf = requestAnimationFrame(loop);
      if (document.hidden || now - last < gap) return;
      last = now;
      paint(now);
    }
    const onResize = () => paint(performance.now());
    canvas.addEventListener("webglcontextlost", () => { cancelAnimationFrame(raf); canvas.style.display = "none"; });

    host.appendChild(canvas);
    if (still) { paint(0); window.addEventListener("resize", onResize); }
    else raf = requestAnimationFrame(loop);

    return {
      canvas,
      destroy() {
        dead = true;
        cancelAnimationFrame(raf);
        window.removeEventListener("resize", onResize);
        canvas.remove();
        gl.getExtension("WEBGL_lose_context")?.loseContext();
      },
    };
  }

  window.XA_SKY = { mount };
})();
