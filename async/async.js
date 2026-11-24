const loading = document.getElementById("loading");
const usersContainer = document.getElementById("users-container");
const deleteAllButton = document.getElementById("delete-all");
const getAllButton = document.getElementById("get-all");
const savedUsers = localStorage.getItem("users");
const parsedUsers = JSON.parse(savedUsers);
console.log(parsedUsers);
if (savedUsers !== null) {
  console.log("Пользователи уже сохранены");
  loading.style.display = "none";

  parsedUsers.forEach((user) => {
    const card = document.createElement("div");
    card.textContent =
      user.name +
      " " +
      user.surname +
      ", возраст: " +
      user.age +
      ", email: " +
      user.email;
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Удалить";

    deleteButton.addEventListener("click", () => {
      console.log("Удаляем пользователя:", user.name);

      const currentUsers = JSON.parse(localStorage.getItem("users"));
      const updatedUsers = currentUsers.filter((item) => item.id !== user.id);

      localStorage.setItem("users", JSON.stringify(updatedUsers));
      card.remove();
    });

    card.append(deleteButton);
    usersContainer.append(card);
  });
} else {
  console.log("Нужно загрузить пользователей");

  console.log(savedUsers);
  console.log(loading);

  fetch("./users.json")
    .then((response) => {
      if (!response.ok) {
        throw new Error("Ошибка при загрузке данных");
      }
      return response.json();
    })
    .then((data) => {
      const users = data.users;
      console.log(users);
      localStorage.setItem("users", JSON.stringify(users));
      setTimeout(() => {
        loading.style.display = "none";
        users.forEach((user) => {
          const card = document.createElement("div");
          card.textContent =
            user.name +
            " " +
            user.surname +
            ", возраст: " +
            user.age +
            ", email: " +
            user.email;
          const deleteButton = document.createElement("button");
          deleteButton.textContent = "Удалить";

          deleteButton.addEventListener("click", () => {
            const currentUsers = JSON.parse(localStorage.getItem("users"));
            const updatedUsers = currentUsers.filter(
              (item) => item.id !== user.id,
            );

            localStorage.setItem("users", JSON.stringify(updatedUsers));
            card.remove();
          });

          card.append(deleteButton);
          usersContainer.append(card);
        });
      }, 2000);
    })
    .catch((error) => {
      console.log(error);
      loading.textContent = "Ошибка при загрузке данных";
      loading.style.display = "block";
    });
}
deleteAllButton.addEventListener("click", () => {
  usersContainer.innerHTML = "";
  localStorage.setItem("users", JSON.stringify([]));
});

getAllButton.addEventListener("click", () => {
  console.log("Нажали кнопку Получить всех пользователей");
  console.log("Карточек на странице:", usersContainer.children.length);
  fetch("./users.json")
    .then((response) => {
      if (!response.ok) {
        throw new Error("Ошибка при загрузке данных");
      }
      return response.json();
    })
    .then((data) => {
      console.log(data.users);
      if (usersContainer.children.length === data.users.length) {
        alert("Все пользователи уже отображаются");
        return;
      }
      localStorage.setItem("users", JSON.stringify(data.users));
      usersContainer.innerHTML = "";

      data.users.forEach((user) => {
        const card = document.createElement("div");
        card.textContent =
          user.name +
          " " +
          user.surname +
          ", возраст: " +
          user.age +
          ", email: " +
          user.email;
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Удалить";
        deleteButton.addEventListener("click", () => {
          const currentUsers = JSON.parse(localStorage.getItem("users"));
          const updatedUsers = currentUsers.filter(
            (item) => item.id !== user.id,
          );

          localStorage.setItem("users", JSON.stringify(updatedUsers));
          card.remove();
        });
        card.append(deleteButton);
        usersContainer.append(card);
      });
    })
    .catch((error) => {
      console.log(error);
      loading.textContent = "Ошибка при загрузке данных";
      loading.style.display = "block";
    });
});
