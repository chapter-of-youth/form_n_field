// 울퉁불퉁한 유리 너머로 비치는 오브젝트를 그린다. 길이는 1920px 화면 기준 px이다
const GLASS = {
  blur: 38, // 흐림 반경
  bump: 4.8, // 요철 하나의 크기
  refraction: 12, // 요철이 상을 밀어내는 거리
  relief: 0.05, // 요철의 명암
}

const VERTEX = `#version 300 es
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`

const FRAGMENT = `#version 300 es
precision highp float;

const int MAX_OBJECTS = 6;
const int TAPS = 28;

uniform sampler2D image0, image1;
uniform vec2 size;          // 화면 크기 (CSS px)
uniform float ratio;        // 기기 픽셀 비율
uniform float unit;         // 1920px 화면 대비 배율
uniform int count;
uniform vec4 objects[MAX_OBJECTS]; // 중심 x, y, 너비, 회전(rad)
uniform vec3 sources[MAX_OBJECTS]; // 이미지 번호, 이미지 너비의 픽셀 수, 이미지의 높이 / 너비
uniform float blur, bump, refraction, relief;
out vec4 color;

vec2 hash(vec2 p) {
  uvec2 q = uvec2(ivec2(p)) * uvec2(1597334673u, 3812015801u);
  uint n = (q.x ^ q.y) * 1597334673u;
  float a = float(n) * (6.2831853 / 4294967295.0);
  return vec2(cos(a), sin(a));
}

float noise(vec2 p) {
  vec2 i = floor(p), f = p - i;
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  return mix(
    mix(dot(hash(i), f), dot(hash(i + vec2(1, 0)), f - vec2(1, 0)), u.x),
    mix(dot(hash(i + vec2(0, 1)), f - vec2(0, 1)), dot(hash(i + 1.0), f - 1.0), u.x),
    u.y
  );
}

// 유리 표면의 높이. 좌표를 한 번 비틀어 요철이 구불구불 이어지게 한다
float surface(vec2 p) {
  vec2 warp = vec2(noise(p * 0.6 + 40.0), noise(p * 0.6 + 80.0));
  p += warp * 0.6;
  return noise(p) + 0.2 * noise(p * 2.1 + 20.0);
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, size.y * ratio - gl_FragCoord.y) / ratio;

  vec2 g = p / (bump * unit) + 100.0;
  const float E = 0.08;
  float h = surface(g);
  vec2 slope = vec2(surface(g + vec2(E, 0)) - h, surface(g + vec2(0, E)) - h) / E;
  vec2 through = p + slope * refraction * unit;

  // 표본이 규칙적으로 보이지 않도록 픽셀마다 시작 각도를 돌린다
  float spin = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) * 6.2831853;

  vec4 sum = vec4(0.0);
  for (int o = 0; o < count; o++) {
    vec4 object = objects[o];
    bool isFirst = sources[o].x < 0.5;
    float texels = sources[o].y, aspect = sources[o].z;
    vec2 local = through - object.xy;
    float reach = object.z * 0.5 * length(vec2(1.0, aspect)) + blur * unit;
    if (dot(local, local) > reach * reach) continue;

    float c = cos(object.w), s = sin(object.w);
    float lod = log2(max(1.0, texels / object.z * blur * unit * 0.45));
    vec4 layer = vec4(0.0);
    for (int i = 0; i < TAPS; i++) {
      float r = sqrt((float(i) + 0.5) / float(TAPS)) * blur * unit;
      float a = float(i) * 2.3999632 + spin;
      vec2 q = local + r * vec2(cos(a), sin(a));
      vec2 uv = vec2(c * q.x + s * q.y, c * q.y - s * q.x) / (object.z * vec2(1.0, aspect)) + 0.5;
      vec2 inside = step(0.0, uv) * step(uv, vec2(1.0));
      vec4 texel = isFirst ? textureLod(image0, uv, lod) : textureLod(image1, uv, lod);
      layer += texel * inside.x * inside.y;
    }
    layer /= float(TAPS);
    sum = layer + sum * (1.0 - layer.a);
  }

  // 왼쪽 위에서 비추는 빛. 오브젝트가 있는 곳에만 요철의 명암이 드러난다
  float light = dot(slope, normalize(vec2(-0.6, -0.8)));
  float glint = pow(clamp(light * 0.5, 0.0, 1.0), 2.0);
  float edge = 4.0 * sum.a * (1.0 - sum.a);
  sum.rgb *= 1.0 + light * relief;
  sum.rgb += sum.a * (glint * (relief + edge * 0.7) + edge * 0.16); // 가장자리는 희뿌옇게 번진다

  color = vec4(min(sum.rgb, vec3(sum.a)), sum.a);
}`

function createProgram(gl) {
  const program = gl.createProgram()
  ;[
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ].forEach(([type, source]) => {
    const shader = gl.createShader(type)
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
    gl.deleteShader(shader)
  })
  gl.linkProgram(program)

  if (gl.getProgramParameter(program, gl.LINK_STATUS)) return program
  gl.deleteProgram(program)
  return null
}

// 이미지(최대 두 종류)로 그리기 함수를 만든다. WebGL을 쓸 수 없으면 null을 돌려준다
export function createGlass(canvas, images) {
  const gl = canvas.getContext('webgl2', { antialias: false, preserveDrawingBuffer: true })
  const program = gl && createProgram(gl)
  if (!program) return null

  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true)
  const textures = images.map((image, index) => {
    const texture = gl.createTexture()
    gl.activeTexture(gl.TEXTURE0 + index)
    gl.bindTexture(gl.TEXTURE_2D, texture)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image)
    gl.generateMipmap(gl.TEXTURE_2D)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    return texture
  })

  const at = (name) => gl.getUniformLocation(program, name)

  return {
    // objects: [중심 x, 중심 y, 너비, 회전(rad)]의 배열
    // sources: 각 오브젝트가 쓰는 images의 번호
    draw(width, height, objects, sources) {
      const ratio = Math.min(window.devicePixelRatio, 2)
      canvas.width = Math.round(width * ratio)
      canvas.height = Math.round(height * ratio)
      gl.viewport(0, 0, canvas.width, canvas.height)

      gl.useProgram(program)
      gl.uniform2f(at('size'), width, canvas.height / ratio)
      gl.uniform1f(at('ratio'), ratio)
      gl.uniform1f(at('unit'), Math.max(width / 1920, 0.5))
      gl.uniform1i(at('image0'), 0)
      gl.uniform1i(at('image1'), images.length - 1)
      gl.uniform1i(at('count'), objects.length)
      gl.uniform4fv(at('objects'), objects.flat())
      gl.uniform3fv(
        at('sources'),
        sources.flatMap((index) => {
          const { naturalWidth, naturalHeight } = images[index]
          return [index, naturalWidth, naturalHeight / naturalWidth]
        }),
      )
      Object.entries(GLASS).forEach(([name, value]) => gl.uniform1f(at(name), value))
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    },
    dispose() {
      textures.forEach((texture) => gl.deleteTexture(texture))
      gl.deleteProgram(program)
    },
  }
}
