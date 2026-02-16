import { useRef, useEffect } from "react";
import { Renderer, Program, Triangle, Mesh } from "ogl";

const LightRays = ({
  raysColor = "#ffffff",
  raysSpeed = 1,
  lightSpread = 0.5,
  rayLength = 3,
  followMouse = true,
  mouseInfluence = 0.1,
  pulsating = false,
}) => {
  const containerRef = useRef(null);
  const rendererRef = useRef(null);
  const meshRef = useRef(null);
  const animationRef = useRef(null);
  const mouseRef = useRef({ x: 0.5, y: 0.5 });

  useEffect(() => {
    if (!containerRef.current) return;

    const renderer = new Renderer({ dpr: 2, alpha: true });
    rendererRef.current = renderer;
    const gl = renderer.gl;

    gl.canvas.style.width = "100%";
    gl.canvas.style.height = "100%";
    containerRef.current.appendChild(gl.canvas);

    const vert = `
      attribute vec2 position;
      varying vec2 vUv;
      void main() {
        vUv = position * 0.5 + 0.5;
        gl_Position = vec4(position, 0.0, 1.0);
      }
    `;

    const frag = `
      precision highp float;
      varying vec2 vUv;
      uniform float iTime;
      void main() {
        float y = vUv.y;
        float x = vUv.x;
        float light = sin((x + iTime*0.5)*3.0) * 0.5 + 0.5;
        gl_FragColor = vec4(vec3(light*0.5 + 0.5), 1.0);
      }
    `;

    const uniforms = { iTime: { value: 0 } };

    const geometry = new Triangle(gl);
    const program = new Program(gl, { vertex: vert, fragment: frag, uniforms });
    const mesh = new Mesh(gl, { geometry, program });
    meshRef.current = mesh;

    const resize = () => {
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;
      renderer.setSize(w, h);
    };

    const loop = (t) => {
      uniforms.iTime.value = t * 0.001 * raysSpeed;
      renderer.render({ scene: mesh });
      animationRef.current = requestAnimationFrame(loop);
    };

    window.addEventListener("resize", resize);
    resize();
    animationRef.current = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animationRef.current);
      window.removeEventListener("resize", resize);
      if (gl.canvas && containerRef.current.contains(gl.canvas)) {
        containerRef.current.removeChild(gl.canvas);
      }
    };
  }, [raysSpeed]);

  return (
    <div
      ref={containerRef}
      style={{
        width: "100%",
        height: "100%",
        position: "absolute",
        top: 0,
        left: 0,
        pointerEvents: "none",
        zIndex: 0,
      }}
    />
  );
};

export default LightRays;
