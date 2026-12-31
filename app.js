(function () {
  "use strict";

  var config = window.SLIDESHOW_CONFIG || {};
  var track = document.getElementById("galleryTrack");
  var emptyState = document.getElementById("emptyState");
  var audio = document.getElementById("backgroundMusic");
  var baseUrl = new URL(".", window.location.href);

  function localUrl(path) {
    return new URL(path, baseUrl).toString();
  }

  function numericSort(a, b) {
    if (a.number !== b.number) return a.number - b.number;
    return a.filename.localeCompare(b.filename);
  }

  function makeImage(item) {
    var img = document.createElement("img");
    img.alt = "";
    img.decoding = "async";
    img.loading = "lazy";
    img.draggable = false;
    img.src = localUrl(item.path);
    img.addEventListener("error", function () {
      // A missing/corrupt photo is removed without interrupting the gallery.
      img.remove();
    }, { once: true });
    return img;
  }

  function makeSet(items) {
    var set = document.createElement("div");
    set.className = "gallery-set";
    items.forEach(function (item) { set.appendChild(makeImage(item)); });
    return set;
  }

  function startGallery(items) {
    var ordered = items.slice().sort(numericSort);
    if (String(config.imageOrder).toLowerCase() === "descending") ordered.reverse();

    if (!ordered.length) {
      emptyState.hidden = false;
      return;
    }

    var gap = Number(config.imageGapPx);
    if (!isFinite(gap) || gap < 0) gap = 30;
    var duration = Number(config.scrollDurationSeconds);
    if (!isFinite(duration) || duration <= 0) duration = 800;

    track.style.setProperty("--image-gap", gap + "px");
    track.style.setProperty("--scroll-duration", duration + "s");

    // Two identical sets make the -50% animation loop seamless.
    track.appendChild(makeSet(ordered));
    track.appendChild(makeSet(ordered));
  }

  fetch(localUrl("images.json"), { cache: "no-cache" })
    .then(function (response) {
      if (!response.ok) throw new Error("Could not load images.json");
      return response.json();
    })
    .then(function (items) {
      if (!Array.isArray(items)) throw new Error("Invalid image manifest");
      startGallery(items);
    })
    .catch(function (error) {
      console.error(error);
      emptyState.hidden = false;
    });

  // One audio element only. Playback is attempted after the first user action.
  if (audio && config.musicFile) {
    audio.src = localUrl(config.musicFile);
    var volume = Number(config.musicVolume);
    audio.volume = isFinite(volume) ? Math.max(0, Math.min(1, volume)) : 1;
    var attempted = false;
    function tryMusic() {
      if (attempted) return;
      attempted = true;
      var promise = audio.play();
      if (promise && typeof promise.catch === "function") {
        promise.catch(function () {
          // Autoplay may be blocked; slideshow continues normally.
          attempted = false;
      });
      }
      ["pointerdown", "touchstart", "click", "keydown"].forEach(function (eventName) {
        window.addEventListener(eventName, tryMusic, { once: true, passive: true });
      });
    }
    audio.addEventListener("error", function () {
      // Music is optional. A missing MP3 must not affect the slideshow.
      console.info("Optional background music is not available yet.");
    }, { once: true });
  }

  // Register a service worker within this repository's GitHub Pages subpath.
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register(localUrl("service-worker.js"))
        .catch(function (error) { console.warn("Service worker unavailable:", error); });
    });
  }
}());
