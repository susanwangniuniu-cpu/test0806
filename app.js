const STORAGE_KEY = "ref-activity-calendar-events";

const categoryColors = {
  "部门会议": "#286f9e",
  "员工活动": "#1c8b83",
  "培训分享": "#6e60aa",
  "项目节点": "#e6843d",
  "外部活动": "#b84646"
};

function toDateInputValue(date) {
  const localDate = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return localDate.toISOString().slice(0, 10);
}

function relativeDate(days, monthOffset = 0) {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setMonth(date.getMonth() + monthOffset);
  date.setDate(date.getDate() + days);
  return toDateInputValue(date);
}

const sampleEvents = [
  {
    id: crypto.randomUUID(),
    title: "RE&F 月度业务回顾",
    startDate: relativeDate(2),
    endDate: relativeDate(2),
    category: "部门会议",
    location: "北京 / Teams",
    owner: "待确认",
    audience: "RE&F Leadership Team",
    description: "回顾月度重点工作、关键指标、风险及下月计划。",
    important: true
  },
  {
    id: crypto.randomUUID(),
    title: "办公空间安全培训",
    startDate: relativeDate(5),
    endDate: relativeDate(5),
    category: "培训分享",
    location: "上海办公室",
    owner: "待确认",
    audience: "全体员工",
    description: "办公空间安全与应急流程培训。",
    important: false
  },
  {
    id: crypto.randomUUID(),
    title: "员工开放日",
    startDate: relativeDate(11),
    endDate: relativeDate(11),
    category: "员工活动",
    location: "苏州园区",
    owner: "待确认",
    audience: "全体 RE&F",
    description: "跨团队交流与项目成果展示。",
    important: false
  },
  {
    id: crypto.randomUUID(),
    title: "新办公区交付节点",
    startDate: relativeDate(18),
    endDate: relativeDate(18),
    category: "项目节点",
    location: "深圳办公室",
    owner: "待确认",
    audience: "项目团队与管理层",
    description: "新办公区阶段性交付及现场验收。",
    important: true
  }
];

let events = loadEvents();
let currentMonth = new Date();
currentMonth.setDate(1);
currentMonth.setHours(12, 0, 0, 0);
let activeView = "calendar";

const elements = {
  monthTitle: document.querySelector("#monthTitle"),
  calendarGrid: document.querySelector("#calendarGrid"),
  calendarView: document.querySelector("#calendarView"),
  listView: document.querySelector("#listView"),
  upcomingList: document.querySelector("#upcomingList"),
  searchInput: document.querySelector("#searchInput"),
  categoryFilter: document.querySelector("#categoryFilter"),
  locationFilter: document.querySelector("#locationFilter"),
  importantFilter: document.querySelector("#importantFilter"),
  eventDialog: document.querySelector("#eventDialog"),
  eventForm: document.querySelector("#eventForm"),
  dialogTitle: document.querySelector("#dialogTitle"),
  deleteButton: document.querySelector("#deleteButton"),
  formError: document.querySelector("#formError"),
  importInput: document.querySelector("#importInput")
};

function loadEvents() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sampleEvents));
    return sampleEvents;
  }

  try {
    const parsed = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed : sampleEvents;
  } catch {
    return sampleEvents;
  }
}

function saveEvents() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
}

function parseDate(value) {
  return new Date(`${value}T12:00:00`);
}

function formatDate(value, options = { month: "short", day: "numeric" }) {
  return new Intl.DateTimeFormat("zh-CN", options).format(parseDate(value));
}

function eventOverlapsDate(event, date) {
  const target = toDateInputValue(date);
  return event.startDate <= target && event.endDate >= target;
}

function getFilteredEvents() {
  const query = elements.searchInput.value.trim().toLowerCase();
  const category = elements.categoryFilter.value;
  const location = elements.locationFilter.value;
  const importantOnly = elements.importantFilter.checked;

  return events.filter((event) => {
    const searchable = [
      event.title,
      event.location,
      event.owner,
      event.audience,
      event.description
    ].join(" ").toLowerCase();

    return (!query || searchable.includes(query))
      && (!category || event.category === category)
      && (!location || event.location === location)
      && (!importantOnly || event.important);
  });
}

function renderFilters() {
  const selectedCategory = elements.categoryFilter.value;
  const selectedLocation = elements.locationFilter.value;
  const categories = [...new Set(events.map((event) => event.category))].sort();
  const locations = [...new Set(events.map((event) => event.location))].sort();

  elements.categoryFilter.innerHTML = '<option value="">全部类型</option>';
  elements.locationFilter.innerHTML = '<option value="">全部地点</option>';

  categories.forEach((category) => {
    elements.categoryFilter.add(new Option(category, category));
  });
  locations.forEach((location) => {
    elements.locationFilter.add(new Option(location, location));
  });

  elements.categoryFilter.value = categories.includes(selectedCategory) ? selectedCategory : "";
  elements.locationFilter.value = locations.includes(selectedLocation) ? selectedLocation : "";
}

function renderSummary() {
  const today = new Date();
  today.setHours(12, 0, 0, 0);
  const weekEnd = new Date(today);
  weekEnd.setDate(weekEnd.getDate() + 7);
  const monthStart = new Date(today.getFullYear(), today.getMonth(), 1, 12);
  const monthEnd = new Date(today.getFullYear(), today.getMonth() + 1, 0, 12);

  document.querySelector("#monthCount").textContent = events.filter((event) =>
    parseDate(event.endDate) >= monthStart && parseDate(event.startDate) <= monthEnd
  ).length;
  document.querySelector("#weekCount").textContent = events.filter((event) =>
    parseDate(event.endDate) >= today && parseDate(event.startDate) <= weekEnd
  ).length;
  document.querySelector("#importantCount").textContent =
    events.filter((event) => event.important).length;
  document.querySelector("#locationCount").textContent =
    new Set(events.map((event) => event.location)).size;
}

function createEventChip(event) {
  const chip = document.createElement("div");
  chip.className = `event-chip${event.important ? " important" : ""}`;
  chip.style.borderLeftColor = categoryColors[event.category] || "#286f9e";
  chip.textContent = event.title;
  return chip;
}

function renderCalendar() {
  elements.monthTitle.textContent = new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "long"
  }).format(currentMonth);

  const firstDay = new Date(currentMonth);
  const mondayOffset = (firstDay.getDay() + 6) % 7;
  const gridStart = new Date(firstDay);
  gridStart.setDate(firstDay.getDate() - mondayOffset);
  const filteredEvents = getFilteredEvents();
  const todayValue = toDateInputValue(new Date());

  elements.calendarGrid.innerHTML = "";

  for (let index = 0; index < 42; index += 1) {
    const date = new Date(gridStart);
    date.setDate(gridStart.getDate() + index);
    const dateValue = toDateInputValue(date);
    const dayEvents = filteredEvents
      .filter((event) => eventOverlapsDate(event, date))
      .sort((a, b) => a.startDate.localeCompare(b.startDate));

    const dayButton = document.createElement("button");
    dayButton.type = "button";
    dayButton.className = "calendar-day";
    if (date.getMonth() !== currentMonth.getMonth()) dayButton.classList.add("outside");
    if (dateValue === todayValue) dayButton.classList.add("today");
    dayButton.dataset.date = dateValue;

    const dayNumber = document.createElement("span");
    dayNumber.className = "day-number";
    dayNumber.textContent = date.getDate();
    dayButton.append(dayNumber);

    dayEvents.slice(0, 3).forEach((event) => {
      const chip = createEventChip(event);
      chip.addEventListener("click", (clickEvent) => {
        clickEvent.stopPropagation();
        openEventDialog(event);
      });
      dayButton.append(chip);
    });

    if (dayEvents.length > 3) {
      const more = document.createElement("span");
      more.className = "more-events";
      more.textContent = `还有 ${dayEvents.length - 3} 项`;
      dayButton.append(more);
    }

    dayButton.addEventListener("click", () => openEventDialog(null, dateValue));
    elements.calendarGrid.append(dayButton);
  }
}

function createEventCard(event, className) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = className;

  const badge = document.createElement("div");
  badge.className = "date-badge";
  badge.innerHTML = `<strong>${parseDate(event.startDate).getDate()}</strong><span>${formatDate(event.startDate, { month: "short" })}</span>`;

  const copy = document.createElement("div");
  copy.className = "event-copy";
  const dateRange = event.startDate === event.endDate
    ? formatDate(event.startDate, { year: "numeric", month: "long", day: "numeric" })
    : `${formatDate(event.startDate)} - ${formatDate(event.endDate)}`;
  copy.innerHTML = `
    <strong>${escapeHtml(event.title)}${event.important ? " ★" : ""}</strong>
    <span>${escapeHtml(dateRange)} · ${escapeHtml(event.location)}</span>
    <small>${escapeHtml(event.owner || "负责人待确认")}</small>
    <span class="tag">${escapeHtml(event.category)}</span>
  `;

  button.append(badge, copy);
  button.addEventListener("click", () => openEventDialog(event));
  return button;
}

function renderList() {
  const monthStart = toDateInputValue(currentMonth);
  const monthEndDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0, 12);
  const monthEnd = toDateInputValue(monthEndDate);
  const monthEvents = getFilteredEvents()
    .filter((event) => event.endDate >= monthStart && event.startDate <= monthEnd)
    .sort((a, b) => a.startDate.localeCompare(b.startDate));

  elements.listView.innerHTML = "";
  if (!monthEvents.length) {
    elements.listView.innerHTML = '<div class="empty-state">当前月份没有符合条件的活动</div>';
    return;
  }

  monthEvents.forEach((event) => {
    elements.listView.append(createEventCard(event, "list-item"));
  });
}

function renderUpcoming() {
  const today = toDateInputValue(new Date());
  const upcoming = getFilteredEvents()
    .filter((event) => event.endDate >= today)
    .sort((a, b) => a.startDate.localeCompare(b.startDate))
    .slice(0, 6);

  elements.upcomingList.innerHTML = "";
  if (!upcoming.length) {
    elements.upcomingList.innerHTML = '<div class="empty-state">暂无近期活动</div>';
    return;
  }

  upcoming.forEach((event) => {
    elements.upcomingList.append(createEventCard(event, "upcoming-item"));
  });
}

function render() {
  renderFilters();
  renderSummary();
  renderCalendar();
  renderList();
  renderUpcoming();
}

function openEventDialog(event, dateValue = toDateInputValue(new Date())) {
  elements.eventForm.reset();
  elements.formError.textContent = "";

  document.querySelector("#eventId").value = event?.id || "";
  document.querySelector("#eventTitle").value = event?.title || "";
  document.querySelector("#startDate").value = event?.startDate || dateValue;
  document.querySelector("#endDate").value = event?.endDate || dateValue;
  document.querySelector("#eventCategory").value = event?.category || "部门会议";
  document.querySelector("#eventLocation").value = event?.location || "";
  document.querySelector("#eventOwner").value = event?.owner || "";
  document.querySelector("#eventAudience").value = event?.audience || "";
  document.querySelector("#eventDescription").value = event?.description || "";
  document.querySelector("#eventImportant").checked = event?.important || false;

  elements.dialogTitle.textContent = event ? "编辑活动" : "新建活动";
  elements.deleteButton.classList.toggle("hidden", !event);
  elements.eventDialog.showModal();
}

function closeEventDialog() {
  elements.eventDialog.close();
}

function readFormEvent() {
  return {
    id: document.querySelector("#eventId").value || crypto.randomUUID(),
    title: document.querySelector("#eventTitle").value.trim(),
    startDate: document.querySelector("#startDate").value,
    endDate: document.querySelector("#endDate").value,
    category: document.querySelector("#eventCategory").value,
    location: document.querySelector("#eventLocation").value.trim(),
    owner: document.querySelector("#eventOwner").value.trim(),
    audience: document.querySelector("#eventAudience").value.trim(),
    description: document.querySelector("#eventDescription").value.trim(),
    important: document.querySelector("#eventImportant").checked
  };
}

function validateImportedEvents(value) {
  if (!Array.isArray(value)) return false;
  return value.every((event) =>
    event
    && typeof event.title === "string"
    && /^\d{4}-\d{2}-\d{2}$/.test(event.startDate)
    && /^\d{4}-\d{2}-\d{2}$/.test(event.endDate)
    && typeof event.category === "string"
    && typeof event.location === "string"
  );
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

elements.eventForm.addEventListener("submit", (submitEvent) => {
  submitEvent.preventDefault();
  const event = readFormEvent();

  if (event.endDate < event.startDate) {
    elements.formError.textContent = "结束日期不能早于开始日期。";
    return;
  }

  const existingIndex = events.findIndex((item) => item.id === event.id);
  if (existingIndex >= 0) {
    events[existingIndex] = event;
  } else {
    events.push(event);
  }

  saveEvents();
  closeEventDialog();
  render();
});

elements.deleteButton.addEventListener("click", () => {
  const id = document.querySelector("#eventId").value;
  if (!id || !window.confirm("确定删除这个活动吗？")) return;
  events = events.filter((event) => event.id !== id);
  saveEvents();
  closeEventDialog();
  render();
});

document.querySelector("#addButton").addEventListener("click", () => openEventDialog());
document.querySelector("#closeDialog").addEventListener("click", closeEventDialog);
document.querySelector("#cancelButton").addEventListener("click", closeEventDialog);

document.querySelector("#previousMonth").addEventListener("click", () => {
  currentMonth.setMonth(currentMonth.getMonth() - 1);
  render();
});

document.querySelector("#nextMonth").addEventListener("click", () => {
  currentMonth.setMonth(currentMonth.getMonth() + 1);
  render();
});

document.querySelector("#todayButton").addEventListener("click", () => {
  currentMonth = new Date();
  currentMonth.setDate(1);
  currentMonth.setHours(12, 0, 0, 0);
  render();
});

[elements.searchInput, elements.categoryFilter, elements.locationFilter, elements.importantFilter]
  .forEach((element) => element.addEventListener("input", render));

document.querySelectorAll(".view-button").forEach((button) => {
  button.addEventListener("click", () => {
    activeView = button.dataset.view;
    document.querySelectorAll(".view-button").forEach((item) => {
      item.classList.toggle("active", item === button);
    });
    elements.calendarView.classList.toggle("hidden", activeView !== "calendar");
    elements.listView.classList.toggle("hidden", activeView !== "list");
  });
});

document.querySelector("#exportButton").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(events, null, 2)], { type: "application/json" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `ref-activity-calendar-${toDateInputValue(new Date())}.json`;
  link.click();
  URL.revokeObjectURL(link.href);
});

elements.importInput.addEventListener("change", async () => {
  const [file] = elements.importInput.files;
  if (!file) return;

  try {
    const imported = JSON.parse(await file.text());
    if (!validateImportedEvents(imported)) {
      throw new Error("文件中的活动数据格式不正确。");
    }
    events = imported.map((event) => ({
      id: event.id || crypto.randomUUID(),
      title: event.title,
      startDate: event.startDate,
      endDate: event.endDate,
      category: event.category,
      location: event.location,
      owner: event.owner || "",
      audience: event.audience || "",
      description: event.description || "",
      important: Boolean(event.important)
    }));
    saveEvents();
    render();
  } catch (error) {
    window.alert(`导入失败：${error.message}`);
  } finally {
    elements.importInput.value = "";
  }
});

render();
