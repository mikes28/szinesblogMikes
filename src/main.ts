import Bejegyzes from "./Bejegyzes";

const posts: Bejegyzes[] = [];
posts.push(new Bejegyzes("Első poszt", "Ez egy teszt bejegyzés.", "#111111"));
posts.push(new Bejegyzes("Második poszt", "Ez egy második teszt.", "#e04141"));

const mainElem = document.querySelector("main");
const formElem = document.getElementById("form") as HTMLFormElement;
const titleInput = document.getElementById("title") as HTMLInputElement;
const contentInput = document.getElementById("content") as HTMLTextAreaElement;
const colorInput = document.getElementById("color") as HTMLInputElement;

function megjelenit(): void {
  if (!mainElem) return;

  mainElem.innerHTML = "";

  posts.forEach((post) => {
    const article = document.createElement("article");
    article.style.color = post.color;

    const h2 = document.createElement("h2");
    h2.textContent = post.title;

    const p = document.createElement("p");
    p.textContent = post.content;

    article.appendChild(h2);
    article.appendChild(p);
    mainElem.appendChild(article);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  megjelenit();
});

function addPost(event: SubmitEvent): void {
  event.preventDefault();

  if (!titleInput || !contentInput || !colorInput) return;

  try {
    const title = titleInput.value;
    const content = contentInput.value;
    const color = colorInput.value;

    const uj = new Bejegyzes(title, content, color);
    posts.push(uj);

    megjelenit();

    titleInput.value = "";
    contentInput.value = "";
    colorInput.value = "#000000";
  } catch (err) {
    if (err instanceof Error) {
      alert(err.message);
    } else {
      alert("Ismeretlen hiba történt.");
    }
  }
}

formElem?.addEventListener("submit", addPost);
