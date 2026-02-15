(function () {
  "use strict";

  var listEl, statsEl, footerEl;

  function initUI() {
    listEl = document.getElementById("todo-list");
    statsEl = document.getElementById("stats");
    footerEl = document.getElementById("footer");
  }

  function getTodayStr() {
    var d = new Date();
    var y = d.getFullYear();
    var m = ("0" + (d.getMonth() + 1)).slice(-2);
    var day = ("0" + d.getDate()).slice(-2);
    return y + "-" + m + "-" + day;
  }

  function isOverdue(todo) {
    return todo.dueDate && !todo.completed && todo.dueDate < getTodayStr();
  }

  function escapeHtml(str) {
    var div = document.createElement("div");
    div.appendChild(document.createTextNode(str));
    return div.innerHTML;
  }

  function renderTodoItem(todo) {
    var overdue = isOverdue(todo);
    var classes = "todo-item";
    if (todo.completed) classes += " completed";
    if (overdue) classes += " overdue";

    var metaParts = [];
    metaParts.push(
      '<span class="badge-category" data-cat="' +
        escapeHtml(todo.category) +
        '">' +
        escapeHtml(todo.category) +
        "</span>"
    );
    metaParts.push(
      '<span class="priority-dot" data-priority="' +
        todo.priority +
        '">' +
        escapeHtml(TodoApp.PRIORITY_LABELS[todo.priority]) +
        "</span>"
    );
    if (todo.dueDate) {
      var dueClass = "due-label" + (overdue ? " overdue" : "");
      var prefix = overdue ? "期限切れ: " : "期限: ";
      metaParts.push(
        '<span class="' + dueClass + '">' + prefix + escapeHtml(todo.dueDate) + "</span>"
      );
    }

    return (
      '<li class="' + classes + '" data-id="' + todo.id + '">' +
      '<input type="checkbox" class="todo-checkbox"' +
      (todo.completed ? " checked" : "") + ">" +
      '<div class="todo-content">' +
      '<div class="todo-title">' + escapeHtml(todo.title) + "</div>" +
      '<div class="todo-meta">' + metaParts.join("") + "</div>" +
      "</div>" +
      '<button type="button" class="todo-delete" title="削除">&times;</button>' +
      "</li>"
    );
  }

  function applyFilters(todos, filters) {
    return todos.filter(function (todo) {
      if (filters.status === "active" && todo.completed) return false;
      if (filters.status === "completed" && !todo.completed) return false;
      if (filters.category !== "all" && todo.category !== filters.category) return false;
      if (filters.priority !== "all" && todo.priority !== filters.priority) return false;
      return true;
    });
  }

  function sortTodos(todos) {
    var priorityOrder = { high: 0, medium: 1, low: 2 };
    return todos.slice().sort(function (a, b) {
      // Incomplete first
      if (a.completed !== b.completed) return a.completed ? 1 : -1;
      // Higher priority first
      if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
        return priorityOrder[a.priority] - priorityOrder[b.priority];
      }
      // Newer first
      return b.createdAt - a.createdAt;
    });
  }

  function renderTodoList(todos, filters) {
    var filtered = applyFilters(todos, filters);
    var sorted = sortTodos(filtered);

    if (sorted.length === 0) {
      listEl.innerHTML = '<li class="empty-message">タスクがありません</li>';
    } else {
      var html = "";
      for (var i = 0; i < sorted.length; i++) {
        html += renderTodoItem(sorted[i]);
      }
      listEl.innerHTML = html;
    }

    renderStats(todos);
    renderFooter(todos);
  }

  function renderStats(todos) {
    var total = todos.length;
    var completed = 0;
    for (var i = 0; i < todos.length; i++) {
      if (todos[i].completed) completed++;
    }
    var active = total - completed;
    statsEl.textContent =
      "全 " + total + " 件 ／ 未完了 " + active + " 件 ／ 完了 " + completed + " 件";
  }

  function renderFooter(todos) {
    var hasCompleted = false;
    for (var i = 0; i < todos.length; i++) {
      if (todos[i].completed) {
        hasCompleted = true;
        break;
      }
    }
    footerEl.style.display = hasCompleted ? "" : "none";
  }

  window.TodoApp = window.TodoApp || {};
  window.TodoApp.ui = {
    initUI: initUI,
    renderTodoList: renderTodoList,
  };
})();
