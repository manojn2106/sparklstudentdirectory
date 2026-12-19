(function () {
  let allStudents = [];
  let searchQuery = "";
  let selectedCentre = "";

  const searchInput = document.getElementById("search-input");
  const centreSelect = document.getElementById("centre-select");
  const clearFiltersBtn = document.getElementById("clear-filters-btn");
  const emptyResetBtn = document.getElementById("empty-reset-btn");
  const resultsCount = document.getElementById("results-count");
  const directoryView = document.getElementById("directory-view");
  const directoryGrid = document.getElementById("directory-grid");
  const emptyState = document.getElementById("empty-state");
  const profileView = document.getElementById("profile-view");
  const backToDirectoryBtn = document.getElementById("back-to-directory-btn");
  const profileContent = document.getElementById("profile-content");
  const studentViewBtn = document.getElementById("students-view-btn");
  const educatorViewBtn = document.getElementById("educators-view-btn");
  const educatorView = document.getElementById("educator-view");
  const controls = document.querySelector(".controls-card");
  const educatorProfile = document.getElementById("educator-profile");
  const educatorProfileContent = document.getElementById("educator-profile-content");

  function showRecordView(view) {
    const educators = view === "educators";
    controls.classList.toggle("hidden", educators);
    directoryView.classList.toggle("hidden", educators);
    profileView.classList.add("hidden");
    educatorView.classList.toggle("hidden", !educators);
    educatorProfile.classList.add("hidden");
    studentViewBtn.classList.toggle("is-active", !educators);
    educatorViewBtn.classList.toggle("is-active", educators);
    studentViewBtn.setAttribute("aria-pressed", String(!educators));
    educatorViewBtn.setAttribute("aria-pressed", String(educators));
    if (educators) renderEducators();
  }

  const educatorFields = [
      ["educator_attendance", "Educator attendance"],
      ["language_proficiency", "Language proficiency"],
      ["teaching_creativity", "Teaching creativity"],
      ["documentation_quality", "Quality of documentation"],
      ["learning_targets", "Achievement of learning targets"],
  ];

  function renderEducators() {
    const records = Array.isArray(window.SPARKL_EDUCATORS) ? window.SPARKL_EDUCATORS : [];
    document.getElementById("educator-count").textContent = `${records.length} simulated records`;
    const grid = document.getElementById("educator-grid");
    grid.innerHTML = records.length ? records.map((record) => `
      <article class="educator-card">
        <div class="card-top"><span class="uid-badge">${formatValue(record.educator_id)}</span><span class="sim-tag">SIMULATED</span></div>
        <h3>${formatValue(record.display_name)}</h3>
        <p class="educator-note">Fictional educator profile</p>
        <button type="button" class="btn btn-primary educator-open" data-id="${formatValue(record.educator_id)}">View Profile</button>
      </article>`).join("") : '<p class="empty-state">No simulated educator records available.</p>';
    grid.querySelectorAll(".educator-open").forEach((button) => {
      button.addEventListener("click", () => openEducatorProfile(button.dataset.id));
    });
  }

  function openEducatorProfile(id) {
    const record = (window.SPARKL_EDUCATORS || []).find((item) => item.educator_id === id);
    if (!record) return;
    educatorProfileContent.innerHTML = `
      <div class="profile-header">
        <div><span class="uid-badge">${formatValue(record.educator_id)}</span>
        <h2 id="educator-profile-title" tabindex="-1">${formatValue(record.display_name)}</h2></div>
        <span class="sim-tag">SIMULATED PROFILE</span>
      </div>
      <p class="educator-note">Monitoring values are fictional placeholders. Missing values are shown as Not recorded.</p>
      <dl class="educator-fields">${educatorFields.map(([key, label]) => `
        <div class="info-box"><dt class="info-label">${label}</dt><dd class="info-value">${formatValue(record[key])}</dd></div>
      `).join("")}</dl>`;
    educatorView.classList.add("hidden");
    educatorProfile.classList.remove("hidden");
    document.getElementById("educator-profile-title").focus();
  }

  document.getElementById("back-to-educators").addEventListener("click", () => {
    showRecordView("educators");
    educatorViewBtn.focus();
  });

  studentViewBtn.addEventListener("click", () => showRecordView("students"));
  educatorViewBtn.addEventListener("click", () => showRecordView("educators"));

  function formatValue(val, suffix = "") {
    if (val === null || val === undefined || val === "") {
      return '<span class="missing-val">Not recorded</span>';
    }
    return escapeHtml(String(val) + suffix);
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function populateCentres(students) {
    const centres = Array.from(new Set(students.map((s) => s.centre).filter(Boolean))).sort();
    centreSelect.innerHTML = '<option value="">All Centres</option>';
    centres.forEach((centre) => {
      const opt = document.createElement("option");
      opt.value = centre;
      opt.textContent = centre;
      centreSelect.appendChild(opt);
    });
  }

  function getFilteredStudents() {
    const q = searchQuery.trim().toLowerCase();
    return allStudents.filter((student) => {
      const matchesCentre = !selectedCentre || student.centre === selectedCentre;
      const matchesQuery =
        !q ||
        student.full_name.toLowerCase().includes(q) ||
        student.uid.toLowerCase().includes(q);
      return matchesCentre && matchesQuery;
    });
  }

  function renderDirectory() {
    const filtered = getFilteredStudents();
    resultsCount.textContent = `Showing ${filtered.length} of ${allStudents.length} simulated student records`;
    directoryGrid.innerHTML = "";

    if (filtered.length === 0) {
      directoryGrid.classList.add("hidden");
      emptyState.classList.remove("hidden");
      return;
    }

    emptyState.classList.add("hidden");
    directoryGrid.classList.remove("hidden");

    filtered.forEach((student) => {
      const card = document.createElement("article");
      card.className = "student-card";
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", `Open profile for ${student.full_name}`);

      const yearsCount = Array.isArray(student.academic_records) ? student.academic_records.length : 0;
      card.innerHTML = `
        <div class="card-top">
          <span class="uid-badge">${escapeHtml(student.uid)}</span>
          <span class="sim-tag">SIMULATED</span>
        </div>
        <div class="student-name">${escapeHtml(student.full_name)}</div>
        <div class="student-meta"><strong>Centre:</strong> ${formatValue(student.centre)}</div>
        <div class="student-meta"><strong>School Grade:</strong> ${formatValue(student.enrolled_school_grade)} &bull; <strong>Age:</strong> ${formatValue(student.age)}</div>
        <div class="card-footer">
          <span>${yearsCount} academic ${yearsCount === 1 ? "year" : "years"}</span>
          <span>View Profile &rarr;</span>
        </div>
      `;

      card.addEventListener("click", () => openProfile(student.uid));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openProfile(student.uid);
        }
      });

      directoryGrid.appendChild(card);
    });
  }

  function openProfile(uid) {
    const student = allStudents.find((s) => s.uid === uid);
    if (!student) return;

    const personalFields = [
      ["UID", student.uid],
      ["Full Name", student.full_name],
      ["Age", student.age],
      ["Enrolled School Grade", student.enrolled_school_grade],
      ["Centre", student.centre],
      ["Guardian / Shelter Contact", student.guardian_or_shelter_contact],
      ["Joined Academic Year", student.joined_year],
    ];

    const personalHtml = personalFields
      .map(
        ([label, val]) => `
        <div class="info-box">
          <div class="info-label">${escapeHtml(label)}</div>
          <div class="info-value">${formatValue(val)}</div>
        </div>
      `
      )
      .join("");

    const records = Array.isArray(student.academic_records) ? student.academic_records : [];
    function renderPeriodicAssessments(rec) {
      const assessments = Array.isArray(rec.periodic_assessments) ? rec.periodic_assessments : [];
      if (assessments.length === 0) {
        return '<p class="assessment-empty">No periodic assessment results recorded for this academic year.</p>';
      }

      return `
        <div class="assessment-heading">Periodic assessment results</div>
        <div class="table-scroll">
          <table class="subjects-table assessment-table">
            <thead>
              <tr><th scope="col">Period</th><th scope="col">Kannada</th><th scope="col">English</th><th scope="col">Mathematics</th></tr>
            </thead>
            <tbody>
              ${assessments.map((assessment) => `
                <tr>
                  <th scope="row">${formatValue(assessment.period)}</th>
                  <td>${formatValue(assessment.kannada_level)}</td>
                  <td>${formatValue(assessment.english_level)}</td>
                  <td>${formatValue(assessment.maths_level)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>`;
    }

    const yearsHtml =
      records.length === 0
        ? '<div class="empty-state"><p>No academic-year records recorded for this student.</p></div>'
        : records
            .map(
              (rec) => `
          <div class="year-card">
            <div class="year-card-header">
              <span>Academic Year: ${escapeHtml(rec.academic_year || "Not recorded")}</span>
              <span>Attendance: ${rec.attendance_pct !== null && rec.attendance_pct !== undefined ? escapeHtml(rec.attendance_pct + "%") : "Not recorded"}</span>
            </div>
            <div class="year-card-body">
              <table class="subjects-table">
                <thead>
                  <tr>
                    <th>Subject</th>
                    <th>Starting Level</th>
                    <th>Ending Level</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Kannada</strong></td>
                    <td>${formatValue(rec.kannada_start_level)}</td>
                    <td>${formatValue(rec.kannada_end_level)}</td>
                  </tr>
                  <tr>
                    <td><strong>English</strong></td>
                    <td>${formatValue(rec.english_start_level)}</td>
                    <td>${formatValue(rec.english_end_level)}</td>
                  </tr>
                  <tr>
                    <td><strong>Mathematics</strong></td>
                    <td>${formatValue(rec.maths_start_level)}</td>
                    <td>${formatValue(rec.maths_end_level)}</td>
                  </tr>
                </tbody>
              </table>
              ${renderPeriodicAssessments(rec)}
              <div class="remarks-box">
                <strong>Educator Remarks:</strong> ${formatValue(rec.remarks)}
              </div>
            </div>
          </div>
        `
            )
            .join("");

    profileContent.innerHTML = `
      <div class="profile-header">
        <div>
          <span class="uid-badge">${escapeHtml(student.uid)}</span>
          <h2>${escapeHtml(student.full_name)}</h2>
        </div>
        <span class="sim-tag">SIMULATED RECORD</span>
      </div>
      <div class="personal-grid">${personalHtml}</div>
      <div class="years-heading">Attendance Views (Monthly &amp; Yearly)</div>
      <div id="attendance-container" class="attendance-section"></div>
      <div class="years-heading">Educator Observations</div>
      <section id="observations-container" class="observations-section" aria-label="Educator observations"></section>
      <div class="years-heading">Academic-Year Learning Records</div>
      ${yearsHtml}
    `;

    renderAttendanceView(records);
    renderEducatorObservations(student);

    directoryView.classList.add("hidden");
    profileView.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function getObservationStorageKey(uid) {
    return `sparkl-observations-${uid}`;
  }

  function getSavedObservations(uid) {
    try {
      const saved = JSON.parse(localStorage.getItem(getObservationStorageKey(uid)) || "[]");
      return Array.isArray(saved) ? saved : [];
    } catch (_) {
      return [];
    }
  }

  function renderEducatorObservations(student) {
    const container = document.getElementById("observations-container");
    if (!container) return;

    const categories = [
      ["general_development", "General development"],
      ["behaviour", "Behaviour"],
      ["memory", "Memory"],
      ["language_proficiency", "Language proficiency"],
      ["comprehension", "Comprehension"],
      ["conceptual_understanding", "Conceptual understanding"],
    ];
    const today = new Date();
    const todayLocal = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

    function render() {
      const observations = getSavedObservations(student.uid);
      const observationsHtml = observations.length === 0
        ? '<p class="observations-empty">No observations have been added for this simulated record.</p>'
        : `<div class="observation-list">${observations.slice().reverse().map((observation) => {
            const categoryLabel = categories.find(([value]) => value === observation.category)?.[1] || "Other";
            return `<article class="observation-card">
              <div class="observation-card-header">
                <strong>${escapeHtml(categoryLabel)}</strong>
                <time datetime="${escapeHtml(observation.date || "")}">${escapeHtml(observation.date || "Date not recorded")}</time>
              </div>
              <p>${escapeHtml(observation.text || "")}</p>
            </article>`;
          }).join("")}</div>`;

      container.innerHTML = `
        <form id="observation-form" class="observation-form">
          <div class="observation-form-fields">
            <div class="field-group">
              <label for="observation-category">Observation category</label>
              <select id="observation-category" name="category" required>
                <option value="">Choose a category</option>
                ${categories.map(([value, label]) => `<option value="${value}">${label}</option>`).join("")}
              </select>
            </div>
            <div class="field-group">
              <label for="observation-date">Date</label>
              <input id="observation-date" name="date" type="date" value="${todayLocal}" required />
            </div>
          </div>
          <div class="field-group">
            <label for="observation-text">Observation</label>
            <textarea id="observation-text" name="text" rows="3" maxlength="500" placeholder="Write a brief learning-related observation (500 characters maximum)." required></textarea>
          </div>
          <button class="btn btn-primary" type="submit">Save Observation</button>
          <p class="observation-note">Saved in this browser for this simulated student record. Do not enter sensitive or identifying details.</p>
        </form>
        <div class="saved-observations" aria-live="polite">
          <h3>Saved observations (${observations.length})</h3>
          ${observationsHtml}
        </div>`;

      document.getElementById("observation-form").addEventListener("submit", (event) => {
        event.preventDefault();
        const form = event.currentTarget;
        if (!form.reportValidity()) return;
        const formData = new FormData(form);
        const entry = {
          category: String(formData.get("category") || ""),
          date: String(formData.get("date") || ""),
          text: String(formData.get("text") || "").trim(),
        };
        if (!entry.text) return;

        try {
          const updated = getSavedObservations(student.uid);
          updated.push(entry);
          localStorage.setItem(getObservationStorageKey(student.uid), JSON.stringify(updated));
          render();
        } catch (_) {
          const savedList = container.querySelector(".saved-observations");
          if (savedList) savedList.insertAdjacentHTML("afterbegin", '<p class="observation-error" role="alert">This browser could not save the observation. Check browser storage settings and try again.</p>');
        }
      });
    }

    render();
  }

  function renderAttendanceView(records) {
    const container = document.getElementById("attendance-container");
    if (!container) return;

    const years = records.map((r) => r.academic_year).filter(Boolean);
    if (years.length === 0) {
      container.innerHTML = '<div class="empty-state"><p>No attendance records available for this student.</p></div>';
      return;
    }

    let mode = "yearly";
    let selectedYear = years[years.length - 1];
    let selectedMonth = "";

    function getMonthsForYear(yr) {
      // Academic years in this prototype use YYYY-YY and run July through June.
      const startYear = Number(String(yr).slice(0, 4));
      if (!Number.isFinite(startYear)) return [];
      return Array.from({ length: 12 }, (_, index) => {
        const date = new Date(Date.UTC(startYear, 6 + index, 1));
        return date.toISOString().slice(0, 7);
      });
    }

    function formatMonth(month) {
      if (!month) return "No month selected";
      const [year, monthNumber] = month.split("-").map(Number);
      return new Intl.DateTimeFormat("en", { month: "long", year: "numeric", timeZone: "UTC" })
        .format(new Date(Date.UTC(year, monthNumber - 1, 1)));
    }

    function update() {
      const rec = records.find((r) => r.academic_year === selectedYear);
      const allDates = (rec && Array.isArray(rec.attendance_dates)) ? rec.attendance_dates : [];
      const months = getMonthsForYear(selectedYear);
      if (!selectedMonth || !months.includes(selectedMonth)) {
        selectedMonth = months[0] || "";
      }

      const filteredDates = mode === "yearly"
        ? allDates
        : allDates.filter((d) => typeof d.date === "string" && d.date.slice(0, 7) === selectedMonth);

      const total = filteredDates.length;
      const present = filteredDates.filter((d) => d.status === "Present").length;
      const absent = filteredDates.filter((d) => d.status === "Absent").length;
      const pct = total > 0 ? Math.round((present / total) * 100) + "%" : "N/A";

      const monthOptions = months.length > 0
        ? months.map((m) => `<option value="${escapeHtml(m)}" ${m === selectedMonth ? "selected" : ""}>${escapeHtml(formatMonth(m))}</option>`).join("")
        : '<option value="">No months recorded</option>';

      const tableHtml = total === 0
        ? `<div class="empty-state" style="padding: 20px;"><h2>No attendance entries for this period</h2><p>Select another ${mode === "monthly" ? "month" : "academic year"} to view recorded sessions.</p></div>`
        : `<table class="subjects-table">
            <thead><tr><th>Date</th><th>Session Status</th></tr></thead>
            <tbody>
              ${filteredDates.map((d) => `
                <tr>
                  <td>${escapeHtml(d.date)}</td>
                  <td><span class="status-pill ${d.status === "Present" ? "status-present" : "status-absent"}">${escapeHtml(d.status)}</span></td>
                </tr>
              `).join("")}
            </tbody>
          </table>`;

      container.innerHTML = `
        <div class="attendance-controls">
          <div class="field-group">
            <label for="att-mode">View By</label>
            <select id="att-mode">
              <option value="yearly" ${mode === "yearly" ? "selected" : ""}>Yearly View</option>
              <option value="monthly" ${mode === "monthly" ? "selected" : ""}>Monthly View</option>
            </select>
          </div>
          <div class="field-group">
            <label for="att-year">Academic Year</label>
            <select id="att-year">
              ${years.map((y) => `<option value="${escapeHtml(y)}" ${y === selectedYear ? "selected" : ""}>${escapeHtml(y)}</option>`).join("")}
            </select>
          </div>
          <div class="field-group ${mode === "yearly" ? "hidden" : ""}">
            <label for="att-month">Month</label>
            <select id="att-month">${monthOptions}</select>
          </div>
        </div>
        <div class="attendance-summary">
          <div class="att-stat">Selected ${mode === "yearly" ? "academic year" : "month"}: ${escapeHtml(mode === "yearly" ? selectedYear : formatMonth(selectedMonth))}</div>
          <div class="att-stat">Total Sessions: ${total}</div>
          <div class="att-stat" style="color: var(--green);">Attended (Present): ${present}</div>
          <div class="att-stat" style="color: #b91c1c;">Missed (Absent): ${absent}</div>
          <div class="att-stat">Rate: ${pct}</div>
        </div>
        ${tableHtml}
      `;

      document.getElementById("att-mode").addEventListener("change", (e) => {
        mode = e.target.value;
        update();
      });
      document.getElementById("att-year").addEventListener("change", (e) => {
        selectedYear = e.target.value;
        selectedMonth = "";
        update();
      });
      const monthEl = document.getElementById("att-month");
      if (monthEl) {
        monthEl.addEventListener("change", (e) => {
          selectedMonth = e.target.value;
          update();
        });
      }
    }

    update();
  }

  function showDirectory() {
    profileView.classList.add("hidden");
    directoryView.classList.remove("hidden");
  }

  function resetFilters() {
    searchQuery = "";
    selectedCentre = "";
    searchInput.value = "";
    centreSelect.value = "";
    renderDirectory();
  }

  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    showDirectory();
    renderDirectory();
  });

  centreSelect.addEventListener("change", (e) => {
    selectedCentre = e.target.value;
    showDirectory();
    renderDirectory();
  });

  clearFiltersBtn.addEventListener("click", resetFilters);
  emptyResetBtn.addEventListener("click", resetFilters);
  backToDirectoryBtn.addEventListener("click", showDirectory);

  async function init() {
    try {
      const resp = await fetch("students.json");
      if (!resp.ok) throw new Error("Fetch failed");
      const data = await resp.json();
      allStudents = data.students || [];
    } catch (_) {
      allStudents = (window.SPARKL_SAMPLE_DATA && window.SPARKL_SAMPLE_DATA.students) || [];
    }
    populateCentres(allStudents);
    const params = new URLSearchParams(window.location.search);
    if (params.get("q")) {
      searchQuery = params.get("q");
      searchInput.value = searchQuery;
    }
    if (params.get("centre")) {
      selectedCentre = params.get("centre");
      centreSelect.value = selectedCentre;
    }
    renderDirectory();
    if (params.get("uid")) {
      openProfile(params.get("uid"));
    }
  }

  init();
})();
