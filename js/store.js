(function () {
  "use strict";

  var STORAGE_KEY = "todo-app-data";

  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      console.error("Failed to load state:", e);
      return [];
    }
  }

  function saveState(todos) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    } catch (e) {
      console.error("Failed to save state:", e);
    }
  }

  function addTodo(todo) {
    var todos = loadState();
    todos.push(todo);
    saveState(todos);
    return todos;
  }

  function updateTodo(id, updates) {
    var todos = loadState();
    for (var i = 0; i < todos.length; i++) {
      if (todos[i].id === id) {
        for (var key in updates) {
          if (updates.hasOwnProperty(key)) {
            todos[i][key] = updates[key];
          }
        }
        todos[i].updatedAt = Date.now();
        break;
      }
    }
    saveState(todos);
    return todos;
  }

  function deleteTodo(id) {
    var todos = loadState();
    todos = todos.filter(function (t) {
      return t.id !== id;
    });
    saveState(todos);
    return todos;
  }

  function toggleTodo(id) {
    var todos = loadState();
    for (var i = 0; i < todos.length; i++) {
      if (todos[i].id === id) {
        todos[i].completed = !todos[i].completed;
        todos[i].updatedAt = Date.now();
        break;
      }
    }
    saveState(todos);
    return todos;
  }

  function clearCompleted() {
    var todos = loadState();
    todos = todos.filter(function (t) {
      return !t.completed;
    });
    saveState(todos);
    return todos;
  }

  window.TodoApp = window.TodoApp || {};
  window.TodoApp.store = {
    loadState: loadState,
    saveState: saveState,
    addTodo: addTodo,
    updateTodo: updateTodo,
    deleteTodo: deleteTodo,
    toggleTodo: toggleTodo,
    clearCompleted: clearCompleted,
  };
})();
