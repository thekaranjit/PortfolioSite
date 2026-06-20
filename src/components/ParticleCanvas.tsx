import { useRef, useEffect } from 'react';

const VERTEX_SHADER = `
attribute vec2 a_pos;
void main() {
  gl_Position = vec4(a_pos, 0.0, 1.0);
  gl_PointSize = 2.0;
}
`;

const FRAGMENT_SHADER = `
precision highp float;

uniform float u_time;
uniform vec2 u_res;
uniform float u_particleCount;
uniform vec2 u_mouse;
uniform float u_speed;

#define PI 3.14159265359
#define PARTICLE_LAYERS 3

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float hash1(float n) {
  return fract(sin(n) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

vec2 particlePos(float idx, float layer, float t) {
  float seed = idx * 47.0 + layer * 1000.0;
  float baseX = hash1(seed) * 2.0 - 1.0;
  float baseY = hash1(seed + 1.0) * 2.0 - 1.0;
  float speed = 0.1 + hash1(seed + 2.0) * 0.2;
  float driftX = noise(vec2(baseX * 3.0 + t * speed * 0.3, baseY * 3.0 + layer)) * 0.3;
  float driftY = noise(vec2(baseX * 3.0 + t * speed * 0.2 + 100.0, baseY * 3.0 + t * speed * 0.1)) * 0.15;
  return vec2(
    baseX + driftX + sin(t * speed + seed) * 0.1,
    baseY + driftY + cos(t * speed * 0.7 + seed) * 0.05
  );
}

vec3 particleColor(float idx, float layer) {
  float seed = idx * 13.0 + layer * 200.0;
  float hue = hash1(seed);
  if (hue < 0.5) {
    return vec3(0.114, 0.286, 0.318);
  } else {
    return vec3(0.769, 0.647, 0.475);
  }
}

void main() {
  vec2 uv = (gl_FragCoord.xy - u_res * 0.5) / min(u_res.x, u_res.y);
  float t = u_time * u_speed;
  vec3 col = vec3(0.0);

  vec2 mouseInfluence = vec2(0.0);
  if (u_mouse.x > 0.0) {
    vec2 mUV = (u_mouse - u_res * 0.5) / min(u_res.x, u_res.y);
    mouseInfluence = (mUV - uv) * 0.15;
  }

  for (int layer = 0; layer < PARTICLE_LAYERS; layer++) {
    float layerFloat = float(layer);
    float particleCount = floor(u_particleCount / float(PARTICLE_LAYERS));
    float layerAlpha = 1.0 - layerFloat * 0.15;

    for (float i = 0.0; i < 70.0; i += 1.0) {
      if (i >= particleCount) break;
      vec2 p = particlePos(i, layerFloat, t);
      p += mouseInfluence * (1.0 - layerFloat * 0.2);
      float dist = length(uv - p);
      float threshold = 0.005 + layerFloat * 0.003;
      float brightness = smoothstep(threshold, 0.0, dist);
      col += particleColor(i, layerFloat) * brightness * layerAlpha;
    }
  }

  float bgNoise = noise(uv * 3.0 + t * 0.05) * 0.03;
  col += vec3(0.98, 0.969, 0.941) + bgNoise;

  float vignette = 1.0 - smoothstep(0.5, 1.5, length(uv));
  col *= 0.7 + vignette * 0.3;

  gl_FragColor = vec4(col, 1.0);
}
`;

interface ParticleCanvasProps {
  className?: string;
  particleCount?: number;
  speed?: number;
}

export default function ParticleCanvas({ className = '', particleCount = 200, speed = 0.5 }: ParticleCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const mouseRef = useRef({ x: -1, y: -1 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', { antialias: false, alpha: false });
    if (!gl) return;

    // Compile shader
    function compileShader(src: string, type: number): WebGLShader | null {
      const shader = gl!.createShader(type);
      if (!shader) return null;
      gl!.shaderSource(shader, src);
      gl!.compileShader(shader);
      if (!gl!.getShaderParameter(shader, gl!.COMPILE_STATUS)) {
        console.error('Shader compile error:', gl!.getShaderInfoLog(shader));
        gl!.deleteShader(shader);
        return null;
      }
      return shader;
    }

    const vs = compileShader(VERTEX_SHADER, gl.VERTEX_SHADER);
    const fs = compileShader(FRAGMENT_SHADER, gl.FRAGMENT_SHADER);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error('Program link error:', gl.getProgramInfoLog(program));
      return;
    }

    gl.useProgram(program);

    // Fullscreen quad
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

    const aPos = gl.getAttribLocation(program, 'a_pos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    // Uniforms
    const uTime = gl.getUniformLocation(program, 'u_time');
    const uRes = gl.getUniformLocation(program, 'u_res');
    const uParticleCount = gl.getUniformLocation(program, 'u_particleCount');
    const uMouse = gl.getUniformLocation(program, 'u_mouse');
    const uSpeed = gl.getUniformLocation(program, 'u_speed');

    // Resize
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    function resize() {
      if (!canvas) return;
      canvas.width = canvas.clientWidth * dpr;
      canvas.height = canvas.clientHeight * dpr;
      gl!.viewport(0, 0, canvas.width, canvas.height);
    }
    resize();
    window.addEventListener('resize', resize);

    // Mouse
    const onMouseMove = (e: MouseEvent) => {
      if (!canvas) return;
      mouseRef.current.x = e.clientX * dpr;
      mouseRef.current.y = (canvas.clientHeight - e.clientY) * dpr;
    };
    const onMouseLeave = () => {
      mouseRef.current.x = -1;
      mouseRef.current.y = -1;
    };
    canvas.addEventListener('mousemove', onMouseMove);
    canvas.addEventListener('mouseleave', onMouseLeave);

    // Render loop
    function render() {
      if (!canvas || !gl) return;
      const width = canvas.width;
      const height = canvas.height;

      gl.viewport(0, 0, width, height);
      gl.uniform1f(uTime, performance.now() * 0.001);
      gl.uniform2f(uRes, width, height);
      gl.uniform1f(uParticleCount, particleCount);
      gl.uniform2f(uMouse, mouseRef.current.x, mouseRef.current.y);
      gl.uniform1f(uSpeed, speed);

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      rafRef.current = requestAnimationFrame(render);
    }
    rafRef.current = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('mousemove', onMouseMove);
      canvas.removeEventListener('mouseleave', onMouseLeave);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteBuffer(buffer);
    };
  }, [particleCount, speed]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
      }}
    />
  );
}
