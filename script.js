const inputItem = document.getElementById("input-item");
const addBtn = document.getElementById("add-btn");
const list = document.getElementById("shopping-list");
const alertBox = document.getElementById("alert");
const closeAlertBtn = document.getElementById("close-alert");

const initialItems = ["Pão de forma", "Café preto", "Suco de laranja", "Bolacha"];

function createListItem(name) {
  const li = document.createElement("li");
  li.classList.add("item");

  li.innerHTML = `
    <label class="checkbox-wrapper">
      <input type="checkbox">
      <span class="custom-check"></span>
      <span class="item-text">${name}</span>
    </label>
    <button class="delete-btn">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M5.33333 2.66667H10.6667M2 4H14M12.6667 4L12.1333 12.5333C12.1124 12.8693 11.9655 13.1856 11.7225 13.418C11.4795 13.6504 11.1578 13.7819 10.8213 13.7867H5.17867C4.84218 13.7819 4.52051 13.6504 4.27749 13.418C4.03448 13.1856 3.88761 12.8693 3.86667 12.5333L3.33333 4"></path>
      </svg>
    </button>
  `;

  // Evento Checkbox
  const checkbox = li.querySelector('input[type="checkbox"]');
  checkbox.addEventListener("change", function() {
    li.classList.toggle("checked", this.checked);
  });

  // Evento Deletar
  const deleteBtn = li.querySelector(".delete-btn");
  deleteBtn.addEventListener("click", function() {
    li.remove();
    showAlert();
  });

  return li;
}

initialItems.forEach(item => {
  list.appendChild(createListItem(item));
});

function addItem() {
  const itemName = inputItem.value.trim();
  if (itemName === "") return;

  list.appendChild(createListItem(itemName));
  inputItem.value = "";
  inputItem.focus();
}

function showAlert() {
  alertBox.classList.remove("hidden");
  setTimeout(() => {
    alertBox.classList.add("hidden");
  }, 3000);
}

addBtn.addEventListener("click", addItem);

inputItem.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addItem();
});

closeAlertBtn.addEventListener("click", () => {
  alertBox.classList.add("hidden");
});