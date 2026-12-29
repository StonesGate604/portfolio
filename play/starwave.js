// Star Waves. Zekai Wang, It's Shader Time, NYU ITP.
const vert = `
precision highp float;
attribute vec3 aPosition;
void main() {
  vec4 positionVec4 = vec4(aPosition, 1.0);
  positionVec4.xy = positionVec4.xy * 2.0 - 1.0;
  gl_Position = positionVec4;
}
`;
const frag = `
precision highp float;
uniform vec2 u_resolution;
uniform float u_time;
void main() {
    vec2 st = gl_FragCoord.xy / u_resolution.xy;
    st = st * 2.0 - 1.0;
    float r = length(st);
    float a = atan(st.y, st.x);
    float slices = 6.0;
    float tau = 6.283185;
    float sector = tau / slices;
    float local_a = mod(a, sector) - sector/2.0;
    float x = local_a / (sector * 0.5);
    float offset = 1.0 - abs(x);
    float distorted_r = r - offset * 1.0;
    float wave_speed = 10.0;
    float wave_density = 25.0;
    float wave = sin(distorted_r * wave_density -u_time*wave_speed ) * 0.5+0.8 ;
    vec3 colorA = vec3(0.2, 1, 1);
    vec3 colorB = vec3(1, 0.5, 0.3);
    vec3 color = mix(colorA,colorB,wave);
    gl_FragColor = vec4(color, 1.0);
}
`;

let waves;

function setup() {
  createCanvas(windowWidth, windowHeight, WEBGL);
  noStroke();
  waves = createShader(vert, frag);
}

function draw() {
  shader(waves);
  waves.setUniform('u_resolution', [width * pixelDensity(), height * pixelDensity()]);
  waves.setUniform('u_time', millis() / 1000);
  rect(0, 0, width, height);
}

function windowResized() { resizeCanvas(windowWidth, windowHeight); }
