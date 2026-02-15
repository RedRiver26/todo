(function () {
  "use strict";

  var store = TodoApp.store;
  var ui = TodoApp.ui;
  var createTodo = TodoApp.createTodo;

  var formEl, titleInput, categorySelect, prioritySelect, dueInput;
  var filterStatus, filterCategory, filterPriority;
  var clearBtn, listEl;

  function getFilters() {
    return {
      status: filterStatus.value,
      category: filterCategory.value,
      priority: filterPriority.value,
    };
  }

  function refresh() {
    var todos = store.loadState();
    ui.renderTodoList(todos, getFilters());
  }

  function handleSubmit(e) {
    e.preventDefault();
    var title = titleInput.value.trim();
    if (!title) return;

    var todo = createTodo(
      title,
      categorySelect.value,
      prioritySelect.value,
      dueInput.value
    );
    store.addTodo(todo);

    titleInput.value = "";
    dueInput.value = "";
    categorySelect.value = "その他";
    prioritySelect.value = "medium";
    titleInput.focus();

    refresh();
  }

  function handleListClick(e) {
    var target = e.target;
    var li = target.closest(".todo-item");
    if (!li) return;
    var id = li.dataset.id;

    if (target.classList.contains("todo-checkbox")) {
      store.toggleTodo(id);
      refresh();
    } else if (target.classList.contains("todo-delete")) {
      store.deleteTodo(id);
      refresh();
    }
  }

  function handleFilterChange() {
    refresh();
  }

  function handleClearCompleted() {
    store.clearCompleted();
    refresh();
  }

  function init() {
    formEl = document.getElementById("todo-form");
    titleInput = document.getElementById("todo-title");
    categorySelect = document.getElementById("todo-category");
    prioritySelect = document.getElementById("todo-priority");
    dueInput = document.getElementById("todo-due");
    filterStatus = document.getElementById("filter-status");
    filterCategory = document.getElementById("filter-category");
    filterPriority = document.getElementById("filter-priority");
    clearBtn = document.getElementById("clear-completed");
    listEl = document.getElementById("todo-list");

    ui.initUI();

    formEl.addEventListener("submit", handleSubmit);
    listEl.addEventListener("click", handleListClick);
    filterStatus.addEventListener("change", handleFilterChange);
    filterCategory.addEventListener("change", handleFilterChange);
    filterPriority.addEventListener("change", handleFilterChange);
    clearBtn.addEventListener("click", handleClearCompleted);

    refresh();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
