/* SPLENT terminal typewriter — vanilla port of the React component.
   Cycles the script forever, same pacing and tone colours. */
(function () {
  var mount = document.getElementById("splent-terminal");
  if (!mount) return;

  // Real commands and lines they print (the first product tutorial and a
  // release), shortened. No line here is made up.
  var script = [
    { kind: "prompt", text: "splent product:create my_first_app" },
    { kind: "out",    text: "  UVL cached at .splent_cache/spls/sample_splent_spl@v4/", tone: "dim" },
    { kind: "prompt", text: "splent product:configure" },
    { kind: "out",    text: "    ✓ auth  (mandatory)", tone: "ok" },
    { kind: "out",    text: "    ✓ redis  (auto-selected by dependency)", tone: "ok" },
    { kind: "out",    text: "  Validating configuration... satisfiable", tone: "info" },
    { kind: "prompt", text: "splent product:derive --dev" },
    { kind: "out",    text: "  validate UVL configuration is satisfiable", tone: "info" },
    { kind: "out",    text: "  contract no conflicts detected", tone: "info" },
    { kind: "out",    text: "  URL: http://localhost:5591", tone: "ok" },
    { kind: "prompt", text: "splent product:release 1.0.0" },
    { kind: "out",    text: "  tag      v1.0.0 pushed to origin", tone: "info" },
    { kind: "out",    text: "  docker   git.splent.io/my-org/my_first_app:stable", tone: "info" },
    { kind: "out",    text: "  my_first_app v1.0.0 released.", tone: "ok" }
  ];

  var toneClass = function (tone) {
    switch (tone) {
      case "ok":   return "text-emerald-400";
      case "info": return "text-brand-300";
      case "warn": return "text-amber-300";
      default:     return "text-white/50";
    }
  };

  var lineIndex = 0;
  var charIndex = 0;
  var timer = null;

  function render() {
    var html = "";
    // Already typed-out lines
    for (var i = 0; i < lineIndex && i < script.length; i++) {
      var l = script[i];
      if (l.kind === "prompt") {
        html += '<div class="whitespace-pre-wrap"><span class="text-amber-450">❯</span> <span class="text-white/90">' + escapeHtml(l.text) + '</span></div>';
      } else {
        html += '<div class="whitespace-pre-wrap"><span class="' + toneClass(l.tone) + '">' + escapeHtml(l.text) + '</span></div>';
      }
    }

    // In-progress line (cursor)
    if (lineIndex < script.length) {
      var cur = script[lineIndex];
      var typed = cur.text.slice(0, charIndex);
      if (cur.kind === "prompt") {
        html += '<div class="whitespace-pre-wrap"><span class="text-amber-450">❯</span> <span class="text-white/90">' + escapeHtml(typed) + '</span><span class="inline-block w-[7px] h-[15px] -mb-[2px] bg-white/80 animate-blink"></span></div>';
      } else {
        html += '<div class="whitespace-pre-wrap"><span class="' + toneClass(cur.tone) + '">' + escapeHtml(typed) + '</span></div>';
      }
    }

    mount.innerHTML = html;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function step() {
    if (lineIndex >= script.length) {
      // Loop
      timer = setTimeout(function () {
        lineIndex = 0;
        charIndex = 0;
        render();
        step();
      }, 3200);
      return;
    }

    var cur = script[lineIndex];
    var typingSpeed = cur.kind === "prompt" ? 28 : 12;
    var linePause   = cur.kind === "prompt" ? 420 : 180;

    if (charIndex < cur.text.length) {
      charIndex += 1;
      render();
      timer = setTimeout(step, typingSpeed);
    } else {
      timer = setTimeout(function () {
        lineIndex += 1;
        charIndex = 0;
        render();
        step();
      }, linePause);
    }
  }

  render();
  step();
})();
