// Transferência de cor: a paleta foi medida numa foto de tinta (a foto não entra no site).
// O fundo é tinta de verdade no movimento, mas desenhada por código, sem imagem.
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255)

// ciano, magenta e amarelo: as cores da impressão
export const PALETA = {
  fundo: hex('#010a2e'),
  cores: ['#15219a', '#12c0ee', '#e01eac', '#f6c813', '#124bdc'].map(hex),
  luzA: hex('#12c0ee'),
  luzB: hex('#e01eac'),
}

const VERTICE = `#version 300 es
in vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }`

const TINTA = `#version 300 es
precision highp float;
uniform vec2 res, foco;
uniform float tempo, passo, forca, alcance;
uniform vec3 fundo, c[5];
out vec4 cor;

float sorte(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float ruido(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(sorte(i), sorte(i + vec2(1, 0)), f.x), mix(sorte(i + vec2(0, 1)), sorte(i + vec2(1, 1)), f.x), f.y);
}
float nuvem(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { v += a * ruido(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p; a *= 0.5; }
  return v;
}

// Altura da tinta num ponto; devolve também os campos que decidem a cor.
float relevo(vec2 g, out vec2 q, out vec2 s, out float v) {
  float t = tempo * 0.045;
  q = vec2(nuvem(g * 1.5 + t), nuvem(g * 1.5 + vec2(5.2, 1.3) - t));
  s = vec2(nuvem(g * 1.2 + 2.4 * q + vec2(1.7, 9.2) + passo * 0.04), nuvem(g * 1.2 + 2.4 * q + vec2(8.3, 2.8)));
  v = nuvem(g * 1.1 + 2.6 * s);
  return v * 2.0 + s.y * 0.8 + ruido(vec2(v * 46.0 + s.x * 12.0, s.y * 3.0)) * 0.035;
}

void main() {
  vec2 uv = gl_FragCoord.xy / res;
  vec2 p = (uv - foco) * vec2(res.x / res.y, 1.0);
  // a tinta gira em torno da peça e escorre com a rolagem
  float r = length(p);
  float giro = 1.5 * exp(-r * 1.4) + passo * 0.05;
  mat2 m = mat2(cos(giro), sin(giro), -sin(giro), cos(giro));
  vec2 q, s, x1, x2;
  float v, x3;
  float h = relevo(m * p, q, s, v);
  const float E = 0.004;
  float hx = relevo(m * (p + vec2(E, 0.0)), x1, x2, x3) - h;
  float hy = relevo(m * (p + vec2(0.0, E)), x1, x2, x3) - h;

  // faixas de cor pura, com encontro curto entre elas, como tinta que não misturou
  float k = clamp(0.75 + (v - 0.46) * 3.3 + (s.y - 0.46) * 1.7 + p.y * 0.3, 0.0, 0.999) * 4.0;
  int i = int(k);
  vec3 tinta = mix(c[i], c[i + 1], smoothstep(0.38, 0.62, fract(k)));

  // relevo: cerdas ao longo da corrente e brilho molhado
  vec3 n = normalize(vec3(-vec2(hx, hy) / E * 0.16, 1.0));
  float luz = dot(n, normalize(vec3(-0.45, 0.65, 0.62)));
  float brilho = pow(max(0.0, dot(n, normalize(vec3(-0.25, 0.4, 0.88)))), 38.0);
  tinta = tinta * (0.34 + 0.95 * max(0.0, luz)) + brilho * 0.25;

  // some em volta da peça; a borda é rasgada, não um degradê
  float borda = r + (s.x - 0.5) * 0.95 + (q.y - 0.5) * 0.35;
  float massa = smoothstep(alcance, alcance - 0.16, borda) * forca;
  float vinheta = smoothstep(1.5, 0.2, length((uv - vec2(0.62, 0.45)) * vec2(1.2, 1.0)));
  vec3 base = fundo * (0.55 + 1.0 * vinheta) + c[0] * 0.16 * vinheta * (1.0 - forca * 0.4);
  cor = vec4(mix(base, tinta, massa), 1.0);
}`

// Devolve null se não houver WebGL 2: fica o degradê do CSS.
export function criarFundo(canvas) {
  const gl = canvas.getContext('webgl2', { antialias: false, depth: false })
  if (!gl) return null
  const programa = gl.createProgram()
  for (const [tipo, fonte] of [[gl.VERTEX_SHADER, VERTICE], [gl.FRAGMENT_SHADER, TINTA]]) {
    const s = gl.createShader(tipo)
    gl.shaderSource(s, fonte)
    gl.compileShader(s)
    gl.attachShader(programa, s)
  }
  gl.linkProgram(programa)
  if (!gl.getProgramParameter(programa, gl.LINK_STATUS)) {
    console.warn('Abertura: fundo de tinta não compilou', gl.getProgramInfoLog(programa))
    return null
  }
  gl.useProgram(programa)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  gl.enableVertexAttribArray(0)
  gl.bindAttribLocation(programa, 0, 'p')
  gl.vertexAttribPointer(gl.getAttribLocation(programa, 'p'), 2, gl.FLOAT, false, 0, 0)
  const u = (nome) => gl.getUniformLocation(programa, nome)
  const onde = Object.fromEntries(['res', 'foco', 'tempo', 'passo', 'forca', 'alcance'].map((n) => [n, u(n)]))
  gl.uniform3fv(u('fundo'), PALETA.fundo)
  gl.uniform3fv(u('c'), PALETA.cores.flat())
  return {
    medir(w, h, escala) {
      canvas.width = Math.round(w * escala)
      canvas.height = Math.round(h * escala)
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform2f(onde.res, canvas.width, canvas.height)
    },
    pintar(tempo, { x, y, forca, alcance, passo }) {
      gl.uniform2f(onde.foco, x, y)
      gl.uniform1f(onde.tempo, tempo)
      gl.uniform1f(onde.passo, passo)
      gl.uniform1f(onde.forca, forca)
      gl.uniform1f(onde.alcance, alcance)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    },
    soltar() { gl.getExtension('WEBGL_lose_context')?.loseContext() },
  }
}
