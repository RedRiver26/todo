(function () {
  "use strict";

  var CATEGORIES = ["仕事", "個人", "買い物", "勉強", "その他"];

  var PRIORITIES = [
    { value: "high", label: "高" },
    { value: "medium", label: "中" },
    { value: "low", label: "低" },
  ];

  var PRIORITY_LABELS = { high: "高", medium: "中", low: "低" };

  function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  }

  function createTodo(title, category, priority, dueDate) {
    var now = Date.now();
    return {
      id: generateId(),
      title: title,
      completed: false,
      category: category || "その他",
      priority: priority || "medium",
      dueDate: dueDate || "",
      createdAt: now,
      updatedAt: now,
    };
  }

  window.TodoApp = window.TodoApp || {};
  window.TodoApp.CATEGORIES = CATEGORIES;
  window.TodoApp.PRIORITIES = PRIORITIES;
  window.TodoApp.PRIORITY_LABELS = PRIORITY_LABELS;
  window.TodoApp.generateId = generateId;
  window.TodoApp.createTodo = createTodo;
})();
