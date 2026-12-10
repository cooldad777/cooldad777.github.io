// Adapted from seersolutions/kpi-signal.html. Original palette, deterministic geometry and rendering functions retained verbatim.
// No commercial sample KPIs or invented telemetry are included.
(()=>{'use strict';
      const TONE_PALETTES = {
        teal: {
          ring: [110, 236, 170],
          p1: [198, 255, 218],
          p2: [68, 232, 146],
          node: [110, 248, 174],
          beam: [118, 252, 180]
        },
        amber: {
          ring: [242, 220, 134],
          p1: [255, 246, 176],
          p2: [248, 202, 72],
          node: [255, 224, 118],
          beam: [255, 222, 112]
        },
        danger: {
          ring: [255, 134, 96],
          p1: [255, 194, 122],
          p2: [255, 86, 62],
          node: [255, 118, 82],
          beam: [255, 124, 78]
        },
        cool: {
          ring: [164, 210, 252],
          p1: [216, 238, 255],
          p2: [148, 204, 252],
          node: [164, 212, 255],
          beam: [168, 216, 255]
        }
      };

const realmIds=['work','faith','music','inquiry','research','experiments','resilience']; const tones=['teal','amber','cool','cool','teal','amber','teal'];
const SIGNAL_STATES={world:{speedMultiplier:0.85,pulseSpeed:1.4,pulseAmplitude:0.06,coreHue:[255,226,145],haloHue:[248,190,78],orbTones:['amber','teal','cool','amber','cool','teal','amber','cool','teal','amber','cool','teal','amber'],rows:[realmIds.map((id,ringIdx)=>({id,ringIdx,tone:tones[ringIdx]}))]}};
let currentStateKey='world',highlightedPathIdx=null;
      function getPathPalette(st, ringIdx) {
        for (let r = 0; r < st.rows.length; r++) {
          for (let c = 0; c < st.rows[r].length; c++) {
            const item = st.rows[r][c];
            if (item.ringIdx === ringIdx) {
              return TONE_PALETTES[item.tone] || TONE_PALETTES.amber;
            }
          }
        }
        return TONE_PALETTES.amber;
      }

      // Deterministic PRNG so layout looks consistently balanced on every load
      function mulberry32(seed) {
        return function () {
          let t = (seed += 0x6d2b79f5);
          t = Math.imul(t ^ (t >>> 15), t | 1);
          t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
          return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        };
      }

      const rand = mulberry32(11642026);

      // Intertwined fine elliptical pathways matching IMG_1164.mp4 geometry
      // Outer circular boundary + 7 intertwined tilted ellipses
      const PATHWAYS = [
        { rx: 0.42, ry: 0.36, tilt: -0.42, dir: 1, speed: 0.34, width: 1.05, alpha: 0.42, count: 28, squares: 2, warm: 0.85 },
        { rx: 0.50, ry: 0.42, tilt: 0.78, dir: -1, speed: 0.29, width: 1.0, alpha: 0.40, count: 32, squares: 2, warm: 0.78 },
        { rx: 0.62, ry: 0.44, tilt: 1.32, dir: 1, speed: 0.24, width: 0.95, alpha: 0.36, count: 34, squares: 1, warm: 0.65 },
        { rx: 0.74, ry: 0.54, tilt: -0.26, dir: -1, speed: 0.21, width: 0.9, alpha: 0.34, count: 36, squares: 1, warm: 0.58 },
        { rx: 0.82, ry: 0.60, tilt: 0.52, dir: 1, speed: 0.18, width: 0.85, alpha: 0.30, count: 34, squares: 1, warm: 0.50 },
        { rx: 0.88, ry: 0.72, tilt: -0.68, dir: -1, speed: 0.15, width: 0.8, alpha: 0.26, count: 28, squares: 1, warm: 0.40 },
        { rx: 0.98, ry: 0.98, tilt: 0.0, dir: 1, speed: 0.10, width: 0.9, alpha: 0.24, count: 20, squares: 1, warm: 0.32 }
      ];

      // Build dense moving particles along each pathway
      const particles = [];
      const squareNodes = [];

      PATHWAYS.forEach((path, pIdx) => {
        for (let i = 0; i < path.count; i++) {
          const baseAngle = (i / path.count) * Math.PI * 2 + (rand() - 0.5) * 0.22;
          particles.push({
            pathIdx: pIdx,
            angle: baseAngle,
            speedJitter: 0.82 + rand() * 0.38,
            size: 1.05 + rand() * 1.45,
            radialOffset: (rand() - 0.5) * 3.2,
            phase: rand() * Math.PI * 2,
            warmth: rand() < path.warm ? 1 : 0,
            trailLen: 0.06 + rand() * 0.11
          });
        }

        for (let s = 0; s < path.squares; s++) {
          squareNodes.push({
            pathIdx: pIdx,
            angle: (s / Math.max(1, path.squares)) * Math.PI * 2 + pIdx * 1.15,
            size: pIdx < 2 ? 6.2 : 5.4,
            speedScale: 0.88 + rand() * 0.22
          });
        }
      });

      // Outer floating luminous orb constellation (warm amber & cool ice-blue orbs around perimeter)
      const OUTER_ORBS = [
        { angle: -2.65, dist: 1.07, size: 4.5, cool: false, bobPhase: 0.4 },
        { angle: -2.02, dist: 0.88, size: 4.4, cool: false, bobPhase: 1.2 },
        { angle: -1.42, dist: 0.78, size: 4.2, cool: false, bobPhase: 2.1 },
        { angle: -0.82, dist: 0.86, size: 4.6, cool: false, bobPhase: 2.8 },
        { angle: -0.32, dist: 1.12, size: 4.4, cool: false, bobPhase: 3.6 },
        { angle: 0.02, dist: 1.14, size: 3.6, cool: true, bobPhase: 4.1 },
        { angle: 0.34, dist: 1.14, size: 4.5, cool: false, bobPhase: 4.9 },
        { angle: 0.88, dist: 0.90, size: 3.7, cool: true, bobPhase: 5.5 },
        { angle: 1.38, dist: 0.82, size: 4.3, cool: false, bobPhase: 0.9 },
        { angle: 1.84, dist: 0.84, size: 4.5, cool: false, bobPhase: 1.7 },
        { angle: 2.38, dist: 0.96, size: 4.4, cool: false, bobPhase: 2.5 },
        { angle: 2.82, dist: 1.09, size: 4.4, cool: false, bobPhase: 3.3 },
        { angle: 3.08, dist: 1.12, size: 3.5, cool: true, bobPhase: 4.4 }
      ];

      // Active data-pull beams radiating from the center core to pathway checkpoints & outer orbs
      const DATA_PULL_BEAMS = [
        { targetType: 'square', targetIdx: 0, period: 3.4, offset: 0.2 },
        { targetType: 'orb', targetIdx: 2, period: 4.1, offset: 0.9 },
        { targetType: 'square', targetIdx: 4, period: 3.7, offset: 1.5 },
        { targetType: 'orb', targetIdx: 7, period: 4.5, offset: 2.2 },
        { targetType: 'square', targetIdx: 6, period: 3.9, offset: 2.9 },
        { targetType: 'orb', targetIdx: 11, period: 4.3, offset: 3.5 }
      ];

const canvas=document.getElementById('galaxyCanvas');if(!canvas)return;const ctx=canvas.getContext('2d');if(!ctx)return;let width=640,height=332,dpr=1,simTime=1.4;
      function ellipsePoint(cx, cy, radius, path, angle, radialOffset) {
        const rx = radius * path.rx + (radialOffset || 0);
        const ry = radius * path.ry + (radialOffset || 0) * 0.8;
        const lx = Math.cos(angle) * rx;
        const ly = Math.sin(angle) * ry;
        const cosT = Math.cos(path.tilt);
        const sinT = Math.sin(path.tilt);
        return {
          x: cx + lx * cosT - ly * sinT,
          y: cy + lx * sinT + ly * cosT
        };
      }

      function rgb(arr, a) {
        return 'rgba(' + arr[0] + ',' + arr[1] + ',' + arr[2] + ',' + a + ')';
      }

      function renderFrame(t) {
        const st = SIGNAL_STATES[currentStateKey];
        ctx.clearRect(0, 0, width, height);

        const cx = width * 0.5;
        const cy = height * 0.5;
        const baseRadius = Math.min(width * 0.36, height * 0.435);
        const pulse = 1 + Math.sin(t * st.pulseSpeed) * st.pulseAmplitude;

        // 1. Deep subtle ambient halo behind the orbital assembly
        const ambientGrad = ctx.createRadialGradient(cx, cy, baseRadius * 0.08, cx, cy, baseRadius * 1.38);
        ambientGrad.addColorStop(0, rgb(st.haloHue, 0.22 * pulse));
        ambientGrad.addColorStop(0.32, rgb(st.haloHue, 0.08));
        ambientGrad.addColorStop(0.72, 'rgba(72, 92, 168, 0.06)');
        ambientGrad.addColorStop(1, 'rgba(20, 26, 56, 0)');
        ctx.fillStyle = ambientGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, baseRadius * 1.38, 0, Math.PI * 2);
        ctx.fill();

        // 2. Subtle inner core circular enclosure aura (matches soft luminous golden sphere behind center)
        const innerSphereR = baseRadius * 0.35;
        const coreAura = ctx.createRadialGradient(cx, cy, 2, cx, cy, innerSphereR * 1.25);
        coreAura.addColorStop(0, rgb(st.coreHue, 0.52 * pulse));
        coreAura.addColorStop(0.35, rgb(st.haloHue, 0.28 * pulse));
        coreAura.addColorStop(0.75, rgb(st.haloHue, 0.10));
        coreAura.addColorStop(1, rgb(st.haloHue, 0));
        ctx.fillStyle = coreAura;
        ctx.beginPath();
        ctx.arc(cx, cy, innerSphereR * 1.25, 0, Math.PI * 2);
        ctx.fill();

        // Faint soft circular boundary around the warm inner halo
        ctx.save();
        ctx.strokeStyle = rgb(st.coreHue, 0.22);
        ctx.lineWidth = 1.0;
        ctx.beginPath();
        ctx.arc(cx, cy, innerSphereR, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        // 3. Intertwined fine elliptical pathways — each pathway reflects its own KPI's honest health color
        PATHWAYS.forEach((path, pIdx) => {
          const pal = getPathPalette(st, pIdx);
          const isHighlighted = highlightedPathIdx === pIdx;
          const isDimmed = highlightedPathIdx !== null && !isHighlighted;
          const wobble = Math.sin(t * 0.25 + pIdx * 1.1) * 0.015;

          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(path.tilt + wobble);

          // Subtle soft glow pass for inner & highlighted rings
          if (pIdx < 5 || isHighlighted) {
            ctx.beginPath();
            ctx.ellipse(0, 0, baseRadius * path.rx, baseRadius * path.ry, 0, 0, Math.PI * 2);
            ctx.strokeStyle = isHighlighted
              ? rgb(pal.node, 0.48)
              : rgb(pal.ring, (isDimmed ? 0.04 : 0.11));
            ctx.lineWidth = isHighlighted ? 4.2 : 2.6;
            ctx.stroke();
          }

          // Fine crisp pathway hairline
          ctx.beginPath();
          ctx.ellipse(0, 0, baseRadius * path.rx, baseRadius * path.ry, 0, 0, Math.PI * 2);
          ctx.strokeStyle = isHighlighted
            ? rgb(pal.p1, 0.92)
            : rgb(pal.ring, isDimmed ? path.alpha * 0.32 : path.alpha);
          ctx.lineWidth = isHighlighted ? path.width * 1.7 : path.width;
          ctx.stroke();
          ctx.restore();
        });

        // 4. Active data-pull beams radiating from the luminous center core to orbital points
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        DATA_PULL_BEAMS.forEach((beam) => {
          const cycle = ((t * (0.85 + 0.25 * st.speedMultiplier) + beam.offset) % beam.period) / beam.period;
          // Active window occupies ~62% of each beam's cycle so 3-4 beams are always visibly pulling
          if (cycle > 0.64) return;
          const u = cycle / 0.64; // 0..1 progress
          const envelope = Math.sin(u * Math.PI); // smooth fade in & out

          let tx = cx;
          let ty = cy;
          let targetPathIdx = null;
          let targetBeamHue = st.coreHue;
          if (beam.targetType === 'square') {
            const sq = squareNodes[beam.targetIdx % squareNodes.length];
            const path = PATHWAYS[sq.pathIdx];
            targetPathIdx = sq.pathIdx;
            targetBeamHue = getPathPalette(st, sq.pathIdx).beam;
            const ang = sq.angle + t * path.speed * sq.speedScale * st.speedMultiplier * path.dir;
            const pos = ellipsePoint(cx, cy, baseRadius, path, ang, 0);
            tx = pos.x;
            ty = pos.y;
          } else {
            const orbIdx = beam.targetIdx % OUTER_ORBS.length;
            const orb = OUTER_ORBS[orbIdx];
            const orbTone = st.orbTones[orbIdx] || 'amber';
            targetBeamHue = (TONE_PALETTES[orbTone] || TONE_PALETTES.amber).beam;
            const driftAngle = orb.angle + Math.sin(t * 0.35 + orb.bobPhase) * 0.04;
            const driftDist = baseRadius * (orb.dist + Math.sin(t * 0.75 + orb.bobPhase) * 0.015);
            tx = cx + Math.cos(driftAngle) * driftDist;
            ty = cy + Math.sin(driftAngle) * driftDist;
          }

          const isDimmed = highlightedPathIdx !== null && targetPathIdx !== highlightedPathIdx;
          const beamAlpha = envelope * (isDimmed ? 0.22 : 0.72);

          // Soft outer beam glow blending from overall core color into target node color
          const glowGrad = ctx.createLinearGradient(cx, cy, tx, ty);
          glowGrad.addColorStop(0, rgb(st.coreHue, beamAlpha * 0.44));
          glowGrad.addColorStop(0.55, rgb(targetBeamHue, beamAlpha * 0.26));
          glowGrad.addColorStop(1, rgb(targetBeamHue, beamAlpha * 0.48));
          ctx.strokeStyle = glowGrad;
          ctx.lineWidth = 3.2;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(tx, ty);
          ctx.stroke();

          // Crisp luminous inner beam filament
          const coreGrad = ctx.createLinearGradient(cx, cy, tx, ty);
          coreGrad.addColorStop(0, 'rgba(255,253,242,' + (beamAlpha * 0.9) + ')');
          coreGrad.addColorStop(0.5, rgb(targetBeamHue, beamAlpha * 0.62));
          coreGrad.addColorStop(1, 'rgba(255,253,242,' + (beamAlpha * 0.88) + ')');
          ctx.strokeStyle = coreGrad;
          ctx.lineWidth = 1.05;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(tx, ty);
          ctx.stroke();

          // Traveling data-pull light packet gliding along the beam
          const px = cx + (tx - cx) * u;
          const py = cy + (ty - cy) * u;
          const pktGrad = ctx.createRadialGradient(px, py, 0.3, px, py, 7.5);
          pktGrad.addColorStop(0, 'rgba(255,254,245,' + Math.min(1, beamAlpha * 1.25) + ')');
          pktGrad.addColorStop(0.4, rgb(targetBeamHue, beamAlpha * 0.72));
          pktGrad.addColorStop(1, rgb(targetBeamHue, 0));
          ctx.fillStyle = pktGrad;
          ctx.beginPath();
          ctx.arc(px, py, 7.5, 0, Math.PI * 2);
          ctx.fill();

          // Subtle target node reception flare
          const flareGrad = ctx.createRadialGradient(tx, ty, 0.5, tx, ty, 11);
          flareGrad.addColorStop(0, rgb(targetBeamHue, beamAlpha * 0.58));
          flareGrad.addColorStop(1, rgb(targetBeamHue, 0));
          ctx.fillStyle = flareGrad;
          ctx.beginPath();
          ctx.arc(tx, ty, 11, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.restore();

        // 5. Dense moving luminous particles with additive glow & motion trails
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';

        for (let i = 0; i < particles.length; i++) {
          const pt = particles[i];
          const path = PATHWAYS[pt.pathIdx];
          const isHighlighted = highlightedPathIdx === pt.pathIdx;
          const isDimmed = highlightedPathIdx !== null && !isHighlighted;
          const speed = path.speed * pt.speedJitter * st.speedMultiplier * path.dir;
          const ang = pt.angle + t * speed;

          const pos = ellipsePoint(cx, cy, baseRadius, path, ang, pt.radialOffset);
          const twinkle = 0.62 + 0.38 * Math.sin(t * 2.6 + pt.phase);
          const pal = getPathPalette(st, pt.pathIdx);
          const baseAlpha = (isDimmed ? 0.26 : isHighlighted ? 1.0 : 0.86) * twinkle;
          const col = pt.warmth ? pal.p1 : pal.p2;

          // Subtle arc trail behind particle
          const tailAng = ang - path.dir * pt.trailLen * st.speedMultiplier;
          const tailPos = ellipsePoint(cx, cy, baseRadius, path, tailAng, pt.radialOffset);
          const trailGrad = ctx.createLinearGradient(tailPos.x, tailPos.y, pos.x, pos.y);
          trailGrad.addColorStop(0, rgb(col, 0));
          trailGrad.addColorStop(1, rgb(col, baseAlpha * 0.55));
          ctx.strokeStyle = trailGrad;
          ctx.lineWidth = pt.size * 0.9;
          ctx.beginPath();
          ctx.moveTo(tailPos.x, tailPos.y);
          ctx.lineTo(pos.x, pos.y);
          ctx.stroke();

          // Particle soft glow
          const glowR = pt.size * (isHighlighted ? 3.8 : 3.0);
          const pGrad = ctx.createRadialGradient(pos.x, pos.y, 0.2, pos.x, pos.y, glowR);
          pGrad.addColorStop(0, rgb(col, baseAlpha));
          pGrad.addColorStop(0.45, rgb(col, baseAlpha * 0.34));
          pGrad.addColorStop(1, rgb(col, 0));
          ctx.fillStyle = pGrad;
          ctx.beginPath();
          ctx.arc(pos.x, pos.y, glowR, 0, Math.PI * 2);
          ctx.fill();

          // Crisp bright pinpoint center
          ctx.fillStyle = rgb([255, 253, 240], Math.min(1, baseAlpha * 1.08));
          ctx.beginPath();
          ctx.arc(pos.x, pos.y, pt.size * 0.58, 0, Math.PI * 2);
          ctx.fill();
        }

        // 6. Crisp luminous square checkpoint nodes along pathways (signature detail in IMG_1164.mp4)
        for (let i = 0; i < squareNodes.length; i++) {
          const sq = squareNodes[i];
          const path = PATHWAYS[sq.pathIdx];
          const isHighlighted = highlightedPathIdx === sq.pathIdx;
          const isDimmed = highlightedPathIdx !== null && !isHighlighted;
          const ang = sq.angle + t * path.speed * sq.speedScale * st.speedMultiplier * path.dir;
          const pos = ellipsePoint(cx, cy, baseRadius, path, ang, 0);
          const sz = isHighlighted ? sq.size * 1.25 : sq.size;

          const sqPal = getPathPalette(st, sq.pathIdx);
          const sqGlow = ctx.createRadialGradient(pos.x, pos.y, 1, pos.x, pos.y, sz * 2.4);
          sqGlow.addColorStop(0, rgb(sqPal.node, isDimmed ? 0.22 : 0.72));
          sqGlow.addColorStop(1, rgb(sqPal.node, 0));
          ctx.fillStyle = sqGlow;
          ctx.beginPath();
          ctx.arc(pos.x, pos.y, sz * 2.2, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = isDimmed ? 'rgba(255, 248, 224, 0.35)' : 'rgba(255, 250, 232, 0.94)';
          ctx.fillRect(pos.x - sz * 0.5, pos.y - sz * 0.5, sz, sz);
        }

        // 7. Outer luminous orb nodes (warm amber + cool ice-blue orbs floating around outer edge)
        for (let i = 0; i < OUTER_ORBS.length; i++) {
          const orb = OUTER_ORBS[i];
          const driftAngle = orb.angle + Math.sin(t * 0.35 + orb.bobPhase) * 0.04;
          const driftDist = baseRadius * (orb.dist + Math.sin(t * 0.75 + orb.bobPhase) * 0.015);
          const ox = cx + Math.cos(driftAngle) * driftDist;
          const oy = cy + Math.sin(driftAngle) * driftDist;
          const orbTone = st.orbTones[i] || (orb.cool ? 'cool' : 'amber');
          const col = (TONE_PALETTES[orbTone] || TONE_PALETTES.amber).node;
          const orbAlpha = 0.76 + 0.2 * Math.sin(t * 1.4 + orb.bobPhase);

          const oGrad = ctx.createRadialGradient(ox, oy, 0.5, ox, oy, orb.size * 3.1);
          oGrad.addColorStop(0, 'rgba(255, 252, 242, ' + orbAlpha + ')');
          oGrad.addColorStop(0.28, rgb(col, orbAlpha * 0.82));
          oGrad.addColorStop(0.62, rgb(col, orbAlpha * 0.22));
          oGrad.addColorStop(1, rgb(col, 0));
          ctx.fillStyle = oGrad;
          ctx.beginPath();
          ctx.arc(ox, oy, orb.size * 3.1, 0, Math.PI * 2);
          ctx.fill();
        }

        // 8. Luminous Golden Core (incandescent center point + layered golden bloom)
        const coreOuter = ctx.createRadialGradient(cx, cy, 1, cx, cy, baseRadius * 0.22 * pulse);
        coreOuter.addColorStop(0, 'rgba(255, 253, 240, 1)');
        coreOuter.addColorStop(0.18, rgb(st.coreHue, 0.92));
        coreOuter.addColorStop(0.45, rgb(st.haloHue, 0.42));
        coreOuter.addColorStop(1, rgb(st.haloHue, 0));
        ctx.fillStyle = coreOuter;
        ctx.beginPath();
        ctx.arc(cx, cy, baseRadius * 0.22 * pulse, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#fffdf2';
        ctx.beginPath();
        ctx.arc(cx, cy, 5.2 * (0.96 + 0.06 * pulse), 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      }

const motion=document.getElementById('galaxy-motion'),mq=matchMedia('(prefers-reduced-motion: reduce)');let paused=mq.matches,visible=false,raf=null,last=0;
function resizeCanvas(){const r=canvas.parentElement.getBoundingClientRect();width=Math.max(1,Math.floor(r.width));height=Math.max(1,Math.floor(r.height));dpr=Math.min(devicePixelRatio||1,2);canvas.width=Math.floor(width*dpr);canvas.height=Math.floor(height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);renderFrame(simTime)}
function updateMotion(){motion.setAttribute('aria-pressed',String(paused));motion.textContent=paused?'Resume motion':'Pause motion'}
function stop(){if(raf!==null)cancelAnimationFrame(raf);raf=null}function schedule(){if(raf===null&&!paused&&visible&&!document.hidden){last=performance.now();raf=requestAnimationFrame(tick)}}function tick(now){raf=null;simTime+=Math.min(.05,Math.max(0,(now-last)/1000));renderFrame(simTime);schedule()}
motion.addEventListener('click',()=>{paused=!paused;updateMotion();paused?stop():schedule()});mq.addEventListener('change',e=>{paused=e.matches;updateMotion();paused?stop():schedule()});document.addEventListener('visibilitychange',()=>{document.hidden?stop():schedule()});
if('IntersectionObserver'in window)new IntersectionObserver(es=>{visible=es[0].isIntersecting;visible?schedule():stop()},{threshold:.05}).observe(canvas);else{visible=true;schedule()}
if('ResizeObserver'in window)new ResizeObserver(resizeCanvas).observe(canvas.parentElement);else addEventListener('resize',resizeCanvas);

/* Stage 1.5 atmosphere adapter. Original geometric and rendering code stays intact. */
const originalPalettes=JSON.parse(JSON.stringify(TONE_PALETTES));
const atmosphereHues={
 forest:{core:[255,226,145],halo:[248,190,78],tones:{}},
 aurora:{core:[180,255,227],halo:[104,192,215],tones:{teal:[94,235,201],amber:[184,158,252],cool:[132,205,255]}},
 dark:{core:[255,231,171],halo:[224,169,88],tones:{teal:[150,210,196],amber:[238,198,117],cool:[157,189,238]}},
 light:{core:[255,234,192],halo:[225,184,116],tones:{teal:[150,230,193],amber:[252,217,145],cool:[172,212,247]}}
};
function applyAtmosphere(name){const skin=atmosphereHues[name]||atmosphereHues.forest;
 for(const [key,p] of Object.entries(originalPalettes)){
  const hue=skin.tones[key];if(!hue){TONE_PALETTES[key]=p;continue}
  const blend=(a,b,weight)=>a.map((n,i)=>Math.round(n*(1-weight)+b[i]*weight));
  TONE_PALETTES[key]={ring:hue,p1:blend(hue,[255,255,255],.65),p2:hue,node:blend(hue,[255,255,255],.25),beam:blend(hue,[255,255,255],.18)};
 }
 SIGNAL_STATES.world.coreHue=skin.core;SIGNAL_STATES.world.haloHue=skin.halo;
 renderFrame(simTime);
}
window.addEventListener('seer:skin',e=>applyAtmosphere(e.detail));
applyAtmosphere(document.documentElement.dataset.skin||'forest');
window.addEventListener('seer:realm',e=>{const i=realmIds.indexOf(e.detail);highlightedPathIdx=i<0?null:i;renderFrame(simTime)});updateMotion();resizeCanvas();schedule();
})();
