const byId = (id) => document.getElementById(id);

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function setMessage(id, text = "", type = "") {
  const message = byId(id);
  message.textContent = text;
  message.className = type ? `message ${type}` : "message";
}

// Q1. Cancel the previous live search when the user types again.
let productRequest;
const priceFormat = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" });

function searchProducts() {
  productRequest?.abort();
  setMessage("product-message", "Loading products…");
  byId("products").replaceChildren();

  productRequest = $.ajax({
    url: "/products",
    method: "GET",
    dataType: "json",
    data: { q: byId("product-query").value.trim() }
  }).done((products) => {
    const rows = products.map((product) => {
      const row = element("li", undefined, "product");
      const image = element("img");
      image.src = product.image;
      image.alt = product.name;

      const details = element("div");
      details.append(element("strong", product.name), element("span", priceFormat.format(product.price)));
      row.append(image, details);
      return row;
    });

    byId("products").replaceChildren(...rows);
    setMessage("product-message", rows.length ? "" : "No products found");
  }).fail((request, status) => {
    if (status !== "abort") setMessage("product-message", "Products could not be loaded.", "error");
  });
}
$("#product-query").on("input", searchProducts);
searchProducts();

// Q2. Use XMLHttpRequest for both reading and updating employees.
function employeeRequest(method, url, body) {
  return new Promise((resolve, reject) => {
    const request = new XMLHttpRequest();
    request.open(method, url);
    request.responseType = "json";
    request.timeout = 10000;
    request.onload = () => {
      if (request.status >= 200 && request.status < 300) resolve(request.response);
      else reject(new Error(`Employee request failed (${request.status})`));
    };
    request.onerror = request.ontimeout = () => reject(new Error("Employee request failed"));
    if (body) request.setRequestHeader("Content-Type", "application/json");
    request.send(body ? JSON.stringify(body) : null);
  });
}

function employeeRow(employee) {
  const row = element("li", undefined, "row");
  const toggle = element("button");
  toggle.type = "button";
  toggle.setAttribute("role", "switch");
  toggle.setAttribute("aria-label", `${employee.name} is active`);

  function showStatus(status) {
    const isActive = status === "active";
    toggle.textContent = isActive ? "Active" : "Inactive";
    toggle.setAttribute("aria-checked", String(isActive));
  }

  showStatus(employee.status);
  toggle.addEventListener("click", async () => {
    const oldStatus = employee.status;
    const newStatus = oldStatus === "active" ? "inactive" : "active";
    toggle.disabled = true;
    showStatus(newStatus);
    setMessage("employee-message");

    try {
      const saved = await employeeRequest("PATCH", `/employees/${encodeURIComponent(employee.id)}`, { status: newStatus });
      employee.status = saved.status;
      showStatus(saved.status);
    } catch {
      showStatus(oldStatus);
      setMessage("employee-message", `Could not update ${employee.name}'s status.`, "error");
    } finally {
      toggle.disabled = false;
    }
  });
  row.append(element("span", employee.name), toggle);
  return row;
}

async function loadEmployees() {
  setMessage("employee-message", "Loading employees…");
  try {
    const employees = await employeeRequest("GET", "/employees");
    byId("employees").replaceChildren(...employees.map(employeeRow));
    setMessage("employee-message", employees.length ? "" : "No employees found.");
  } catch {
    setMessage("employee-message", "Employees could not be loaded.", "error");
  }
}
loadEmployees();

// Q3. Pass the selected filter as a query parameter to JSON Server.
let taskRequest;
const pendingTasks = new Set();

function taskRow(task) {
  const row = element("li", undefined, "row");
  const label = element("label");
  const checkbox = element("input");
  checkbox.type = "checkbox";
  checkbox.id = `task-${task.id}`;
  checkbox.checked = task.completed;
  checkbox.disabled = pendingTasks.has(task.id);
  label.append(checkbox, ` ${task.title}`);
  row.append(label, element("span", task.priority, "priority"));

  $(checkbox).on("change", () => {
    pendingTasks.add(task.id);
    checkbox.disabled = true;
    setMessage("task-message");
    $.ajax({
      url: `/tasks/${encodeURIComponent(task.id)}`,
      method: "PATCH",
      contentType: "application/json",
      data: JSON.stringify({ completed: checkbox.checked })
    }).done(() => {
      pendingTasks.delete(task.id);
      loadTasks();
    }).fail(() => {
      pendingTasks.delete(task.id);
      const visibleCheckbox = byId(checkbox.id);
      if (visibleCheckbox) {
        visibleCheckbox.checked = task.completed;
        visibleCheckbox.disabled = false;
      }
      setMessage("task-message", "Task could not be updated.", "error");
    });
  });

  return row;
}

function loadTasks() {
  taskRequest?.abort();
  const filter = byId("task-filter").value;
  const params = filter === "completed" ? { completed: true } : {};
  if (filter && filter !== "completed") params.priority = filter;

  byId("tasks").replaceChildren();
  setMessage("task-message", "Loading tasks…");
  taskRequest = $.ajax({ url: "/tasks", method: "GET", dataType: "json", data: params })
    .done((tasks) => {
      byId("tasks").replaceChildren(...tasks.map(taskRow));
      setMessage("task-message", tasks.length ? "" : "No tasks found.");
    }).fail((request, status) => {
      if (status !== "abort") setMessage("task-message", "Tasks could not be loaded.", "error");
    });
}
$("#task-filter").on("change", loadTasks);
loadTasks();

// Q4. Catch errors per endpoint so Promise.all can return the available counts.
async function fetchCollection(url, options) {
  const response = await fetch(url, options);
  if (!response.ok) throw new Error(`Request failed (${response.status})`);
  const collection = await response.json();
  if (!Array.isArray(collection)) throw new Error("Expected a list");
  return collection;
}

async function loadDashboard() {
  const resources = ["users", "orders", "products"];
  setMessage("dashboard-message", "Loading totals…");
  byId("stats").setAttribute("aria-busy", "true");
  resources.forEach((resource) => {
    const skeleton = element("span", undefined, "skeleton");
    skeleton.setAttribute("aria-hidden", "true");
    byId(`${resource}-total`).replaceChildren(skeleton);
  });

  const totals = await Promise.all(resources.map(async (resource) => {
    try {
      return (await fetchCollection(`/${resource}`)).length;
    } catch {
      return null;
    }
  }));

  resources.forEach((resource, index) => {
    byId(`${resource}-total`).textContent = totals[index] ?? "Unavailable";
  });
  byId("stats").setAttribute("aria-busy", "false");
  if (totals.includes(null)) {
    setMessage("dashboard-message", "Some data could not be loaded.", "error");
  } else {
    setMessage("dashboard-message");
  }
}
loadDashboard();

// Q5. Abort stale timetable requests when changing weekdays.
let timetableRequest;
async function loadTimetable() {
  timetableRequest?.abort();
  timetableRequest = new AbortController();
  const { signal } = timetableRequest;
  const params = new URLSearchParams({ day: byId("day").value });

  byId("timetable-table").hidden = true;
  setMessage("timetable-message", "Loading timetable…");

  try {
    const classes = await fetchCollection(`/timetable?${params}`, { signal });
    if (signal.aborted) return;

    const rows = classes.map(({ subject, faculty, time }) => {
      const row = element("tr");
      row.append(element("td", subject), element("td", faculty), element("td", time));
      return row;
    });
    byId("timetable").replaceChildren(...rows);
    byId("timetable-table").hidden = rows.length === 0;
    setMessage("timetable-message", rows.length ? "" : "No classes today.");
  } catch {
    if (!signal.aborted) setMessage("timetable-message", "Timetable could not be loaded.", "error");
  }
}
byId("day").addEventListener("change", loadTimetable);
loadTimetable();

// Q6. Check for an existing email before sending the registration.
byId("registration").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const button = form.querySelector("button");
  if (button.disabled) return;
  const name = form.elements.namedItem("name").value.trim();
  const email = form.elements.namedItem("email").value.trim().toLowerCase();

  if (!name) {
    setMessage("registration-message", "Enter your name.", "error");
    return;
  }

  button.disabled = true;
  setMessage("registration-message", "Checking email…");

  try {
    const { data: users } = await axios.get("/users", { params: { email } });
    if (users.length) {
      setMessage("registration-message", "Email already registered.", "error");
      return;
    }

    await axios.post("/users", { name, email });
    form.reset();
    setMessage("registration-message", "Registration successful!", "success");
    loadDashboard();
  } catch (error) {
    const message = error.response?.status === 409
      ? "Email already registered."
      : "Registration failed. Please try again.";
    setMessage("registration-message", message, "error");
  } finally {
    button.disabled = false;
  }
});
