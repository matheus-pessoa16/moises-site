// O símbolo da empresa como objeto: as mesmas formas e degradês do SVG, com espessura.
// É o portal da abertura: a festa aparece pelo vão e a pessoa atravessa.
import { Color, ExtrudeGeometry, Group, Mesh, Shape, ShaderMaterial, Vector2, Vector3 } from 'three'
import { SVGLoader } from 'three/addons/loaders/SVGLoader.js'
// o resolvedor do ESLint não conhece o ?raw do Vite
// eslint-disable-next-line import/no-unresolved
import svg from '@/assets/abertura/simbolo.svg?raw'

// O SVG é um quadrado de 1000 com o centro em (500, 500). Aqui o raio de fora vale 1.
const RAIO = 480
const local = (x, y) => new Vector2((x - 500) / RAIO, -(y - 500) / RAIO)
// Raio (no mesmo padrão) do recorte que deixa ver o palco: cobre o vão e some atrás das faces.
export const VAO_PORTAL = 360 / RAIO

// cada uma das quatro faces de um braço pega a luz de um jeito: é o que faz a dobra
const DOBRAS = [[-0.42, 0.12], [0.04, 0.5], [0.36, 0.16], [0.18, -0.46]]

const VERTICE = /* glsl */ `
  uniform vec3 dobra;
  uniform float lado;
  varying vec2 vP;
  varying vec3 vN;
  void main() {
    vP = position.xy;
    vN = normalize(normalMatrix * mix(dobra, normal, lado));
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }`

const FACE = /* glsl */ `
  uniform vec2 p1, p2;
  uniform vec3 c0, c1, c2;
  uniform float meio, lado, alfa, tempo;
  uniform vec2 res;
  uniform vec3 luz;
  varying vec2 vP;
  varying vec3 vN;
  void main() {
    vec2 eixo = p2 - p1;
    float t = clamp(dot(vP - p1, eixo) / dot(eixo, eixo), 0.0, 1.0);
    vec3 cor = t < meio ? mix(c0, c1, t / meio) : mix(c1, c2, (t - meio) / (1.0 - meio));
    vec3 n = normalize(vN);
    cor *= 0.84 + 0.22 * max(dot(n, luz), 0.0);
    cor += pow(max(dot(reflect(-luz, n), vec3(0.0, 0.0, 1.0)), 0.0), 16.0) * 0.14;
    // um reflexo atravessa o símbolo de tempos em tempos
    float onde = (gl_FragCoord.x + gl_FragCoord.y) / (res.x + res.y) - (fract(tempo / 9.0) * 3.0 - 1.0);
    cor += exp(-onde * onde * 180.0) * 0.16;
    cor *= mix(1.0, 0.42, lado);
    gl_FragColor = vec4(cor, alfa);
  }`

function degrades() {
  const doc = new DOMParser().parseFromString(svg, 'image/svg+xml')
  return Object.fromEntries([...doc.querySelectorAll('linearGradient')].map((g) => {
    const n = (a) => Number(g.getAttribute(a))
    const paradas = [...g.querySelectorAll('stop')].map((s) => {
      // sem conversão de cor: o degradê sai igual ao do SVG
      const c = new Color().setStyle(s.getAttribute('stop-color'), '')
      return { em: parseFloat(s.getAttribute('offset')) / 100, cor: new Vector3(c.r, c.g, c.b) }
    })
    const [a, b, c] = paradas.length === 3 ? paradas : [paradas[0], null, paradas[1]]
    return [g.id, {
      p1: local(n('x1'), n('y1')),
      p2: local(n('x2'), n('y2')),
      c0: a.cor,
      c1: b ? b.cor : a.cor.clone().lerp(c.cor, 0.5),
      c2: c.cor,
      meio: b ? b.em : 0.5,
    }]
  }))
}

export function criarPortal(guardar) {
  const cores = degrades()
  const comuns = { tempo: { value: 0 }, res: { value: new Vector2(1, 1) }, luz: { value: new Vector3(-0.3, 0.5, 0.8) } }

  // as formas são lidas sem os grupos, que só giram o mesmo braço
  const semCor = svg.replace(/fill="url\([^)]*\)"/g, 'fill="#fff"').replace(/transform="[^"]*"/g, '')
  const formas = new SVGLoader().parse(semCor).paths.slice(0, 4).map((caminho) => (
    caminho.toShapes().map((f) => new Shape(f.getPoints(16).map((p) => local(p.x, p.y))))
  ))
  const geometrias = formas.map((f) => {
    const g = guardar(new ExtrudeGeometry(f, { depth: 0.09, bevelEnabled: false }))
    g.translate(0, 0, -0.09)
    return g
  })

  const anel = new Group() // posição, tamanho e inclinação
  const roda = new Group() // o giro
  anel.add(roda)
  const nomes = [...svg.matchAll(/fill="url\(#([a-z]+)-f1\)"/g)].map((m) => m[1])
  const bracos = nomes.map((nome, k) => {
    const braco = new Group()
    const alfa = { value: 0 }
    geometrias.forEach((geo, f) => {
      const g = cores[`${nome}-f${f + 1}`]
      const material = (lado) => guardar(new ShaderMaterial({
        vertexShader: VERTICE,
        fragmentShader: FACE,
        transparent: true,
        uniforms: {
          ...comuns,
          alfa,
          p1: { value: g.p1 }, p2: { value: g.p2 }, c0: { value: g.c0 }, c1: { value: g.c1 }, c2: { value: g.c2 },
          meio: { value: g.meio },
          dobra: { value: new Vector3(DOBRAS[f][0], DOBRAS[f][1], 1).normalize() },
          lado: { value: lado },
        },
      }))
      const malha = new Mesh(geo, [material(0), material(1)])
      malha.renderOrder = 5
      malha.frustumCulled = false
      braco.add(malha)
    })
    roda.add(braco)
    return { braco, alfa, angulo: (k * Math.PI) / 4 }
  })

  // na chegada, os braços vêm de fora e se encaixam um depois do outro
  const montar = (quanto) => bracos.forEach(({ braco, alfa, angulo }, k) => {
    const t = Math.min(1, Math.max(0, quanto * 1.7 - k * 0.09))
    const falta = (1 - t) ** 3
    braco.position.set(Math.sin(angulo) * falta * 0.55, Math.cos(angulo) * falta * 0.55, falta * 0.5)
    braco.rotation.z = -angulo - falta * 0.7
    alfa.value = t
  })

  return { anel, roda, montar, comuns }
}
