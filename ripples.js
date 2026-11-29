(() => {
  const site = document.getElementById("site");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  if (motion.matches) return;
  /* water: hero text is drawn in WebGL and refracted by cursor ripples */
  var gel = document.getElementById("gel"), cv = document.getElementById("gc"), gl = null;
  try { gl = cv.getContext("webgl", { alpha: true, premultipliedAlpha: true }) } catch (er) { }
  if (gl) try {
    (function () {
      var hero = document.querySelector(".hero"), tc = document.createElement("canvas"), t2 = tc.getContext("2d"), CELL = 6, dpr = Math.min(window.devicePixelRatio || 1, 2), W = 1, Hh = 1, gw = 2, gh = 2, A, Bf, H8, live = 0, mx = -1, my = -1;
      function sh(t, s) { var o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw 0; return o }
      var pg = gl.createProgram();
      gl.attachShader(pg, sh(gl.VERTEX_SHADER, 'attribute vec2 p;varying vec2 uv;void main(){uv=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}'));
      gl.attachShader(pg, sh(gl.FRAGMENT_SHADER, 'precision mediump float;varying vec2 uv;uniform sampler2D t,h;uniform vec2 px;void main(){float l=texture2D(h,uv-vec2(px.x,0.)).r,r=texture2D(h,uv+vec2(px.x,0.)).r,u=texture2D(h,uv-vec2(0.,px.y)).r,d=texture2D(h,uv+vec2(0.,px.y)).r;vec2 g=vec2(r-l,d-u);vec4 c=texture2D(t,uv+g*.16);float s=clamp(length(g)*5.,0.,1.);s=s*s*.22;gl_FragColor=vec4(c.rgb+vec3(.6,.8,1.)*s,clamp(c.a+s,0.,1.));}'));
      gl.linkProgram(pg); if (!gl.getProgramParameter(pg, gl.LINK_STATUS)) throw new Error("Shader unavailable"); gl.useProgram(pg);
      var bf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, bf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      var ap = gl.getAttribLocation(pg, "p"); gl.enableVertexAttribArray(ap); gl.vertexAttribPointer(ap, 2, gl.FLOAT, false, 0, 0);
      function mk() { var o = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, o); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); return o }
      var T0 = mk(), T1 = mk(), up = gl.getUniformLocation(pg, "px");
      gl.uniform1i(gl.getUniformLocation(pg, "t"), 0); gl.uniform1i(gl.getUniformLocation(pg, "h"), 1); gl.clearColor(0, 0, 0, 0);
      function render() { gl.viewport(0, 0, cv.width, cv.height); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4) }
      function upH() { gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, T1); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, gw, gh, 0, gl.LUMINANCE, gl.UNSIGNED_BYTE, H8) }
      function build() {
        var r = gel.getBoundingClientRect(); W = Math.max(1, r.width); Hh = Math.max(1, hero.getBoundingClientRect().bottom - r.top); gel.style.height = Hh + "px";
        cv.width = tc.width = Math.round(W * dpr); cv.height = tc.height = Math.round(Hh * dpr);
        t2.setTransform(dpr, 0, 0, dpr, 0, 0); t2.clearRect(0, 0, W, Hh); t2.textBaseline = "alphabetic";
        [["nm", "#f4f3ef"], ["tg", "#8e8e93"], ["sub", "#8e8e93"]].forEach(function (o) {
          var el = hero.querySelector("." + o[0]), n = el.firstChild, cs = getComputedStyle(el), s = n.textContent, re = /\S+/g, m, rg = document.createRange();
          t2.font = cs.fontStyle + " " + cs.fontWeight + " " + cs.fontSize + " " + cs.fontFamily; t2.fillStyle = o[1];
          if ("letterSpacing" in t2) t2.letterSpacing = cs.letterSpacing === "normal" ? "0px" : cs.letterSpacing;
          var fd = t2.measureText("Hg").fontBoundingBoxDescent || parseFloat(cs.fontSize) * .22;
          while ((m = re.exec(s))) { rg.setStart(n, m.index); rg.setEnd(n, m.index + m[0].length); var q = rg.getBoundingClientRect(); t2.fillText(m[0], q.left - r.left, q.bottom - r.top - fd) }
        });
        gw = Math.ceil(W / CELL); gh = Math.ceil(Hh / CELL); A = new Float32Array(gw * gh); Bf = new Float32Array(gw * gh); H8 = new Uint8Array(gw * gh).fill(128);
        gl.uniform2f(up, 1 / gw, 1 / gh);
        gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, T0); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, tc);
        upH(); render(); live = 0;
      }
      function step() { var i, x, y, n, t; for (y = 1; y < gh - 1; y++)for (x = 1; x < gw - 1; x++) { i = y * gw + x; n = (A[i - 1] + A[i + 1] + A[i - gw] + A[i + gw]) * .5 - Bf[i]; Bf[i] = n * .992 } t = A; A = Bf; Bf = t }
      function splash(x, y, a, rad) { var c0 = x / CELL | 0, r0 = y / CELL | 0, i, j, X, Y, d; for (j = -rad; j <= rad; j++)for (i = -rad; i <= rad; i++) { X = c0 + i; Y = r0 + j; if (X < 1 || Y < 1 || X >= gw - 1 || Y >= gh - 1) continue; d = Math.hypot(i, j); if (d <= rad) A[Y * gw + X] += a * (1 - d / (rad + 1)) } if (!live) requestAnimationFrame(loop); live = 1 }
      function loop() {
        if (live) {
          if (motion.matches || gl.isContextLost()) { live = 0; A.fill(0); Bf.fill(0); H8.fill(128); if (!gl.isContextLost()) { upH(); render() } return } step(); var m = 0, i, v; for (i = 0; i < A.length; i++) { v = A[i]; if (v > m) m = v; else if (-v > m) m = -v; v = 128 + v * 8; H8[i] = v < 0 ? 0 : v > 255 ? 255 : v }
          upH(); render(); if (m < .04) { live = 0; A.fill(0); Bf.fill(0); H8.fill(128); upH(); render() }
        }
        if (live) requestAnimationFrame(loop);
      }
      function mv(e, big) { if (site.inert || motion.matches || gl.isContextLost()) return; var r = gel.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; if (y < 0 || y > Hh || x < 0 || x > W) { mx = -1; return } var sp = mx < 0 ? 0 : Math.hypot(x - mx, y - my); mx = x; my = y; if (big) splash(x, y, 16, 3); else if (sp > 2) splash(x, y, Math.min(sp * .35, 9), 2) }
      build(); site.classList.add("gl");
      new ResizeObserver(build).observe(hero);
      cv.addEventListener("webglcontextlost", function () { site.classList.remove("gl") });
      if (document.fonts) { document.fonts.ready.then(build); document.fonts.load('italic 500 40px "Playfair Display"').then(build) }
      { addEventListener("pointermove", function (e) { mv(e, false) }); addEventListener("pointerdown", function (e) { mv(e, true) }); }
    })()
  } catch (er) { site.classList.remove("gl") }
})();
