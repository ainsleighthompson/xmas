(() => {
  "use strict";

  const STORAGE_KEY = "little-something-quotes-v2";
  const SHAKE_THRESHOLD = 22;
  const SHAKE_COOLDOWN_MS = 1200;
  const messageElement = document.querySelector("#message-title");
  const attributionElement = document.querySelector("#message-attribution");
  const instructionElement = document.querySelector("#motion-instruction");
  let seen = readSeen();
  let showingMessage = false;
  let motionListening = false;
  let permissionPending = false;
  let motionPermissionRequired = false;
  let motionUnavailableMessage = "";
  let previousMotion = null;
  let lastShake = 0;

  function readSeen() {
    try {
      const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "[]");
      if (!Array.isArray(saved)) return [];
      const entries = saved.map((entry) => {
        if (typeof entry === "string") {
          return {
            id: entry,
            text: window.messages.find((message) => message.id === entry)?.text || ""
          };
        }
        if (entry && typeof entry.id === "string" && typeof entry.text === "string") {
          return { id: entry.id, text: entry.text };
        }
        return null;
      }).filter(Boolean);
      return [...new Map(entries.map((entry) => [entry.id, entry])).values()];
    } catch (error) {
      console.info("Message history could not be read; continuing with this visit only.", error);
      return [];
    }
  }

  function saveSeen() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seen));
    } catch (error) {
      console.info("Message history could not be saved; this visit will still work.", error);
    }
  }

  function unseenMessages() {
    const seenIds = new Set(seen.map((entry) => entry.id));
    return window.messages.filter((entry) => !seenIds.has(entry.id));
  }

  function updateMotionInstruction() {
    if (motionUnavailableMessage) {
      instructionElement.textContent = motionUnavailableMessage;
    } else if (motionPermissionRequired && !motionListening) {
      instructionElement.textContent = "Tap anywhere once to allow motion, then gently shake your phone.";
    } else {
      instructionElement.textContent = "Give your phone a gentle shake for another message.";
    }
  }

  async function displayNext() {
    if (showingMessage || window.messages.length === 0) return;
    let available = unseenMessages();
    if (available.length === 0) {
      const lastMessageId = seen.at(-1)?.id;
      seen = [];
      saveSeen();
      available = window.messages.filter((entry) => entry.id !== lastMessageId);
      if (available.length === 0) available = window.messages;
    }

    showingMessage = true;
    const entry = available[Math.floor(Math.random() * available.length)];
    attributionElement.textContent = "";
    messageElement.setAttribute("aria-busy", "true");
    messageElement.classList.add("is-changing");
    await new Promise((resolve) => window.setTimeout(resolve, 140));
    messageElement.textContent = "...";
    messageElement.classList.remove("is-changing");
    messageElement.classList.add("is-loading");

    messageElement.classList.add("is-changing");
    await new Promise((resolve) => window.setTimeout(resolve, 180));
    messageElement.textContent = entry.text;
    attributionElement.textContent = `— ${entry.author}, ${entry.source}`;
    messageElement.classList.remove("is-changing", "is-loading");
    messageElement.removeAttribute("aria-busy");
    seen.push({ id: entry.id, text: entry.text });
    saveSeen();
    showingMessage = false;
  }

  function getMotionReading(event) {
    const acceleration = event.acceleration;
    const gravity = event.accelerationIncludingGravity;
    const reading = acceleration && [acceleration.x, acceleration.y, acceleration.z].every(Number.isFinite)
      ? acceleration
      : gravity;
    return reading && [reading.x, reading.y, reading.z].every(Number.isFinite) ? reading : null;
  }

  function handleMotion(event) {
    const reading = getMotionReading(event);
    if (!reading) return;
    if (previousMotion) {
      const movement = Math.abs(reading.x - previousMotion.x)
        + Math.abs(reading.y - previousMotion.y)
        + Math.abs(reading.z - previousMotion.z);
      const now = Date.now();
      if (movement >= SHAKE_THRESHOLD && now - lastShake >= SHAKE_COOLDOWN_MS) {
        lastShake = now;
        displayNext();
      }
    }
    previousMotion = { x: reading.x, y: reading.y, z: reading.z };
  }

  function startMotionListening() {
    if (motionListening) return;
    window.addEventListener("devicemotion", handleMotion, { passive: true });
    motionListening = true;
    updateMotionInstruction();
    document.removeEventListener("click", requestMotionPermission, true);
  }

  async function requestMotionPermission() {
    if (motionListening || permissionPending) return;
    permissionPending = true;
    try {
      const permission = await window.DeviceMotionEvent.requestPermission();
      if (permission === "granted") {
        startMotionListening();
      } else {
        instructionElement.textContent = "Motion access is off. Check your browser settings, then tap anywhere to try again.";
      }
    } catch (error) {
      console.info("Motion permission could not be requested.", error);
      instructionElement.textContent = "Motion access is unavailable. Check your browser settings, then tap anywhere to try again.";
    } finally {
      permissionPending = false;
    }
  }

  function enableMotion() {
    if (!window.isSecureContext) {
      motionUnavailableMessage = "Open this page over HTTPS on a phone to use shake controls.";
      updateMotionInstruction();
      return;
    }
    if (!("DeviceMotionEvent" in window)) {
      motionUnavailableMessage = "Motion isn't available in this browser. Open this page on a phone with motion sensors.";
      updateMotionInstruction();
      return;
    }
    if (typeof window.DeviceMotionEvent.requestPermission === "function") {
      motionPermissionRequired = true;
      updateMotionInstruction();
      document.addEventListener("click", requestMotionPermission, true);
      return;
    }
    startMotionListening();
  }

  enableMotion();

  if (window.messages.length === 0) {
    messageElement.textContent = "A little moment of calm, just for you.";
  } else {
    displayNext();
  }
})();
