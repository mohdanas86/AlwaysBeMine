import { useEffect, useRef } from 'react';

const HeartCanvas = ({ recipientName = '' }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const getDpr = () => Math.min(window.devicePixelRatio || 1, 2);

    const sizeCanvas = () => {
      const dpr = getDpr();
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
    };

    sizeCanvas();

    const gl = canvas.getContext('webgl');
    if (!gl) {
      console.error('Unable to initialize WebGL.');
      return;
    }

    let time = 0.0;

    const vertexSource = `
      attribute vec2 position;
      void main() {
        gl_Position = vec4(position, 0.0, 1.0);
      }
    `;

    const fragmentSource = `
      precision highp float;

      uniform float width;
      uniform float height;
      uniform float time;

      #define POINT_COUNT 8

      vec2 points[POINT_COUNT];
      const float speed = -0.45;
      const float len = 0.27;
      const float intensity = 1.35;
      const float radius = 0.0085;

      // Signed distance to a quadratic bezier
      float sdBezier(vec2 pos, vec2 A, vec2 B, vec2 C){
        vec2 a = B - A;
        vec2 b = A - 2.0*B + C;
        vec2 c = a * 2.0;
        vec2 d = A - pos;

        float kk = 1.0 / dot(b,b);
        float kx = kk * dot(a,b);
        float ky = kk * (2.0*dot(a,a)+dot(d,b)) / 3.0;
        float kz = kk * dot(d,a);

        float res = 0.0;
        float p = ky - kx*kx;
        float p3 = p*p*p;
        float q = kx*(2.0*kx*kx - 3.0*ky) + kz;
        float h = q*q + 4.0*p3;

        if(h >= 0.0){
          h = sqrt(h);
          vec2 x = (vec2(h, -h) - q) / 2.0;
          vec2 uv = sign(x)*pow(abs(x), vec2(1.0/3.0));
          float t = uv.x + uv.y - kx;
          t = clamp(t, 0.0, 1.0);

          vec2 qos = d + (c + b*t)*t;
          res = length(qos);
        } else {
          float z = sqrt(-p);
          float v = acos(q/(p*z*2.0)) / 3.0;
          float m = cos(v);
          float n = sin(v)*1.732050808;
          vec3 t = vec3(m + m, -n - m, n - m) * z - kx;
          t = clamp(t, 0.0, 1.0);

          vec2 qos = d + (c + b*t.x)*t.x;
          float dis = dot(qos,qos);
          res = dis;

          qos = d + (c + b*t.y)*t.y;
          dis = dot(qos,qos);
          res = min(res,dis);

          qos = d + (c + b*t.z)*t.z;
          dis = dot(qos,qos);
          res = min(res,dis);

          res = sqrt(res);
        }
        return res;
      }

      vec2 getHeartPosition(float t){
        return vec2(16.0 * sin(t) * sin(t) * sin(t),
                    -(13.0 * cos(t) - 5.0 * cos(2.0*t)
                    - 2.0 * cos(3.0*t) - cos(4.0*t)));
      }

      float getGlow(float dist, float r, float inten){
        return pow(r / max(dist, 0.0001), inten);
      }

      float getSegment(float t, vec2 pos, float offset, float scale){
        for(int i = 0; i < POINT_COUNT; i++){
          points[i] = getHeartPosition(offset + float(i)*len + fract(speed * t) * 6.28318);
        }

        vec2 c = (points[0] + points[1]) / 2.0;
        vec2 c_prev;
        float dist = 10000.0;

        for(int i = 0; i < POINT_COUNT-1; i++){
          c_prev = c;
          c = (points[i] + points[i+1]) / 2.0;
          dist = min(dist, sdBezier(pos, scale * c_prev, scale * points[i], scale * c));
        }
        return max(0.0, dist);
      }

      void main(){
        vec2 resolution = vec2(width, height);
        float minDim = min(resolution.x, resolution.y);

        // Aspect-safe centered coordinates so heart looks balanced on both mobile & desktop
        vec2 pos = (0.5 * resolution - gl_FragCoord.xy) / minDim;
        pos.y += 0.035;

        // Subtle living heartbeat pulse
        float beat = 1.0 + 0.045 * pow(0.5 + 0.5 * sin(time * 3.2), 3.0);
        float scale = 0.0135 * beat;

        // Deep velvet ruby-rose ambient backdrop matching main theme
        float centerDist = length(pos);
        vec3 bg = mix(vec3(0.24, 0.025, 0.11), vec3(0.09, 0.01, 0.045), smoothstep(0.0, 0.72, centerDist));

        // First segment: Vibrant Ruby Pink (#FF1F6B)
        float dist = getSegment(time, pos, 0.0, scale);
        float glow = getGlow(dist, radius, intensity);

        vec3 col = bg;
        col += 3.5 * vec3(1.0, 0.88, 0.94) * smoothstep(0.0035, 0.0008, dist);
        col += glow * vec3(1.0, 0.08, 0.38);

        // Second segment: Luminous French Rose (#FF74B3)
        dist = getSegment(time, pos, 3.14159, scale);
        glow = getGlow(dist, radius, intensity);

        col += 3.5 * vec3(1.0, 0.92, 0.96) * smoothstep(0.0035, 0.0008, dist);
        col += glow * vec3(1.0, 0.42, 0.72);

        col = 1.0 - exp(-col);
        col = pow(col, vec3(0.4545));

        gl_FragColor = vec4(col, 1.0);
      }
    `;

    function compileShader(shaderSource, shaderType) {
      const shader = gl.createShader(shaderType);
      gl.shaderSource(shader, shaderSource);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error('Shader compile failed:', gl.getShaderInfoLog(shader));
        return null;
      }
      return shader;
    }

    const vertexShader = compileShader(vertexSource, gl.VERTEX_SHADER);
    const fragmentShader = compileShader(fragmentSource, gl.FRAGMENT_SHADER);
    if (!vertexShader || !fragmentShader) return;

    const program = gl.createProgram();
    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);
    gl.useProgram(program);

    const vertexData = new Float32Array([
      -1.0, 1.0,
      -1.0, -1.0,
      1.0, 1.0,
      1.0, -1.0,
    ]);

    const vertexDataBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vertexDataBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, vertexData, gl.STATIC_DRAW);

    const positionHandle = gl.getAttribLocation(program, 'position');
    gl.enableVertexAttribArray(positionHandle);
    gl.vertexAttribPointer(positionHandle, 2, gl.FLOAT, false, 8, 0);

    const timeHandle = gl.getUniformLocation(program, 'time');
    const widthHandle = gl.getUniformLocation(program, 'width');
    const heightHandle = gl.getUniformLocation(program, 'height');

    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform1f(widthHandle, canvas.width);
    gl.uniform1f(heightHandle, canvas.height);

    let lastFrame = performance.now();
    let animationFrameId = null;

    function draw(now) {
      time += (now - lastFrame) / 1000;
      lastFrame = now;

      gl.uniform1f(timeHandle, time);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      animationFrameId = requestAnimationFrame(draw);
    }

    animationFrameId = requestAnimationFrame(draw);

    const handleResize = () => {
      sizeCanvas();
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform1f(widthHandle, canvas.width);
      gl.uniform1f(heightHandle, canvas.height);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId);
      }
      gl.deleteBuffer(vertexDataBuffer);
      gl.deleteProgram(program);
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);
    };
  }, []);

  return (
    <div
      className="relative w-screen h-screen overflow-hidden"
      style={{
        background: 'radial-gradient(circle at 50% 45%, #4c0519 0%, #24040f 100%)',
      }}
    >
      <canvas ref={canvasRef} className="block w-full h-full" />
      <div className="pointer-events-none absolute bottom-10 inset-x-0 flex flex-col items-center gap-1.5 px-4 text-center">
        <p
          className="text-rose-100 text-xl sm:text-2xl md:text-3xl tracking-wide drop-shadow-[0_2px_10px_rgba(244,63,94,0.6)] animate-pulse"
          style={{ fontFamily: 'Charm, serif' }}
        >
          {recipientName
            ? `Hey ${recipientName}, I’ve been meaning to tell you something... ✨`
            : 'I’ve been meaning to tell you something... ✨'}
        </p>
        <span className="text-xs sm:text-sm text-rose-200/70 tracking-wider">
          Tap anywhere to continue
        </span>
      </div>
    </div>
  );
};

export default HeartCanvas;
