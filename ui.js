 let state = loadState();

function activeDept() {
  return state.lockedDepartment || state.previewDepartment;
}

function syncAdminForm(cycle) {
  document.getElementById("adminCycleKey").textContent = cycle.cycleKey;
  const wrap = document.getElementById("adminInputs");
  wrap.innerHTML = PRAYER_ORDER.map(
    (p) => `
      <label style="display:flex; justify-content:space-between; align-items:center;">
        <span>${p.label}</span>
        <input
          type="time"
          data-prayer="${p.key}"
          value="${cycle.times[p.key]}"
          style="background:#081b3e; color:#fff; border:1px solid rgba(250,204,21,0.45); border-radius:8px; padding:4px 6px; font-weight:700;"
        />
      </label>
    `
  ).join("");
}

function render() {
  const now = new Date();
  const dept = activeDept();
  const cycle = buildCycleTimes(dept, now, state.offsets, state.mosqueOverrides);

  document.getElementById("headerTitle").innerHTML = `Heures de prière<br>— ${dept.name}`;
  document.getElementById("cycleSubtitle").textContent = cycle.subtitle;
  document.getElementById("keepBtn").textContent = `Rester sur ${dept.name}`;

  const nowMin = now.getUTCHours() * 60 + now.getUTCMinutes();
  const list = PRAYER_ORDER.map((p) => ({
    ...p,
    time: cycle.times[p.key],
    min: toMinutes(cycle.times[p.key])
  }));

  let nextIdx = list.findIndex((p) => p.min > nowMin);
  let minsUntil = 0;
  if (nextIdx === -1) {
    nextIdx = 0;
    minsUntil = 1440 - nowMin + list[0].min;
  } else {
    minsUntil = list[nextIdx].min - nowMin;
  }
  const prevIdx = (nextIdx - 1 + list.length) % list.length;

  document.getElementById("prevName").textContent = list[prevIdx].label;
  document.getElementById("prevTime").textContent = list[prevIdx].time;
  document.getElementById("prevMeta").textContent = cycle.hasOverride
    ? "Horaire mosquée (jeu. → jeu.)"
    : "Médiane semaine (jeu. → jeu.)";

  const h = Math.floor(minsUntil / 60);
  const m = minsUntil % 60;
  document.getElementById("nextName").textContent = list[nextIdx].label;
  document.getElementById("nextTime").textContent = list[nextIdx].time;
  document.getElementById("nextMeta").textContent = `dans ${h}h${String(m).padStart(2, "0")}`;

  document.getElementById("drawerPrayers").innerHTML = list
    .map(
      (p, i) =>
        `<div class="prayer-row ${i === nextIdx ? "active" : ""}">
          <span>${p.label}</span>
          <span>${p.time}</span>
        </div>`
    )
    .join("");

  document.getElementById("margin4Btn").classList.toggle("active", state.offsets.Timis === 4);
  document.getElementById("margin5Btn").classList.toggle("active", state.offsets.Timis === 5);

  if (!document.getElementById("adminInputs").contains(document.activeElement)) {
    syncAdminForm(cycle);
  }
}

function openPicker(lat, lon, titleText) {
  document.getElementById("sheetTitle").textContent = titleText;
  const nearest = getNearestFour(lat, lon);
  const grid = document.getElementById("deptGrid");
  grid.innerHTML = nearest
    .map(
      (d) =>
        `<button class="dept-pill" data-id="${d.id}">
          ${d.name}
          <span>${d.km} km</span>
        </button>`
    )
    .join("");

  grid.querySelectorAll(".dept-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.lockedDepartment = DEPARTMENTS.find((d) => d.id === btn.dataset.id);
      saveState(state);
      document.getElementById("deptSheet").classList.add("hidden");
      render();
    });
  });

  document.getElementById("deptSheet").classList.remove("hidden");
}

function checkGps() {
  const current = activeDept();
  if (!navigator.geolocation) return;
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const { latitude, longitude, accuracy } = pos.coords;
      if (accuracy > 500) return;
      const movedKm = distanceKm(current.lat, current.lon, latitude, longitude);
      if (!state.lockedDepartment || movedKm >= 30) {
        openPicker(
          latitude,
          longitude,
          movedKm >= 30 ? "Déplacement détecté (+30 km)" : "Choisissez votre département"
        );
      }
    },
    () => {},
    { enableHighAccuracy: false, timeout: 8000 }
  );
}

async function publishWeeklySheet(cycleKey, times) {
  try {
    const res = await fetch(PUBLISH_URL, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${ADMIN_TOKEN}`
      },
      body: JSON.stringify({
        mosqueId: "kaolack-ndorong-01",
        cycleKey,
        updatedAt: new Date().toISOString(),
        times
      })
    });
    return res.ok;
  } catch {
    return false;
  }
}

document.getElementById("keepBtn").addEventListener("click", () => {
  document.getElementById("deptSheet").classList.add("hidden");
});

const drawer = document.getElementById("drawer");
const backdrop = document.getElementById("backdrop");
function setDrawer(open) {
  drawer.classList.toggle("hidden", !open);
  backdrop.classList.toggle("hidden", !open);
}
document.getElementById("openDrawerBtn").addEventListener("click", () => setDrawer(true));
document.getElementById("closeDrawerBtn").addEventListener("click", () => setDrawer(false));
backdrop.addEventListener("click", () => setDrawer(false));

document.querySelectorAll(".drawer-link").forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = document.getElementById(`panel-${btn.dataset.panel}`);
    const wasOpen = target && !target.classList.contains("hidden");

    document.querySelectorAll(".drawer-panel").forEach((p) => p.classList.add("hidden"));
    document.querySelectorAll(".drawer-link").forEach((l) => l.classList.remove("active"));

    if (target && !wasOpen) {
      target.classList.remove("hidden");
      btn.classList.add("active");
    }
  });
});

document.getElementById("openConceptorBtn").addEventListener("click", () => {
  document.getElementById("conceptorCard").classList.toggle("hidden");
});

function setMargin(val) {
  state.offsets.SubeMargin = val;
  state.offsets.Timis = val;
  saveState(state);
  render();
}
document.getElementById("margin4Btn").addEventListener("click", () => setMargin(4));
document.getElementById("margin5Btn").addEventListener("click", () => setMargin(5));

document.getElementById("saveOverrideBtn").addEventListener("click", async () => {
  const cycle = buildCycleTimes(activeDept(), new Date(), state.offsets, state.mosqueOverrides);
  const entry = {};
  document.querySelectorAll("#adminInputs input[data-prayer]").forEach((el) => {
    if (el.value) entry[el.dataset.prayer] = el.value;
  });
  state.mosqueOverrides[cycle.cycleKey] = entry;
  saveState(state);
  render();
  await publishWeeklySheet(cycle.cycleKey, entry);
});

document.getElementById("clearOverrideBtn").addEventListener("click", () => {
  const cycle = buildCycleTimes(activeDept(), new Date(), state.offsets, state.mosqueOverrides);
  delete state.mosqueOverrides[cycle.cycleKey];
  saveState(state);
  render();
});

document.getElementById("whatsappShareBtn").addEventListener("click", () => {
  const dept = activeDept();
  const cycle = buildCycleTimes(dept, new Date(), state.offsets, state.mosqueOverrides);
  const lines = [
    `*Sun Watch 1997 — ${dept.name}*`,
    cycle.subtitle,
    "",
    ...PRAYER_ORDER.map((p) => `• *${p.label}* : ${cycle.times[p.key]}`)
  ];
  window.open(`https://wa.me{encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener");
});

render();
setInterval(render, 30000);
checkGps();
