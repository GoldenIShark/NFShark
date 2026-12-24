(() => {
  const list = document.querySelector("#information-list");
  if (!list) return;

  const controls = document.querySelector("#information-controls");
  const search = document.querySelector("#information-search");
  const category = document.querySelector("#information-category");
  const status = document.querySelector("#information-status");
  const pagination = document.querySelector("#information-pagination");
  const previous = document.querySelector("#information-previous");
  const next = document.querySelector("#information-next");
  const pageLabel = document.querySelector("#information-page-label");
  const dialog = document.querySelector("#information-dialog");
  const dialogTitle = document.querySelector("#information-dialog-title");
  const dialogMeta = document.querySelector("#information-dialog-meta");
  const dialogBody = document.querySelector("#information-dialog-body");
  const dialogClose = document.querySelector("#information-dialog-close");
  const perPage = 13;
  let posts = [];
  let currentPage = 1;

  const parseDate = value => {
    const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(String(value || ""));
    if (!match) return null;
    const date = new Date(Number(match[3]), Number(match[2]) - 1, Number(match[1]));
    return date.getFullYear() === Number(match[3]) && date.getMonth() === Number(match[2]) - 1 && date.getDate() === Number(match[1]) ? date : null;
  };

  const make = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };

  function filteredPosts() {
    const query = search.value.trim().toLocaleLowerCase("id");
    const selectedCategory = category.value;
    return posts.filter(post => {
      const searchable = [post.title, post.summary, post.category].join(" ").toLocaleLowerCase("id");
      return (!query || searchable.includes(query)) && (!selectedCategory || post.category === selectedCategory);
    });
  }

  function showPost(post) {
    dialogTitle.textContent = post.title;
    dialogMeta.textContent = post.date + " · " + post.category;
    dialogBody.textContent = post.content || post.summary;
    dialog.showModal();
  }

  function render() {
    const filtered = filteredPosts();
    const pageCount = Math.max(1, Math.ceil(filtered.length / perPage));
    currentPage = Math.min(currentPage, pageCount);
    const visible = filtered.slice((currentPage - 1) * perPage, currentPage * perPage);
    list.replaceChildren();

    visible.forEach(post => {
      const article = make("article", "information-card");
      const meta = make("div", "information-card-meta");
      meta.append(make("time", "", post.date), make("span", "information-category", post.category));
      article.append(meta, make("h2", "", post.title), make("p", "", post.summary));
      const button = make("button", "button", "Selengkapnya");
      button.type = "button";
      button.addEventListener("click", () => showPost(post));
      article.append(button);
      list.append(article);
    });

    if (!posts.length) {
      status.hidden = false;
      status.textContent = "Belum ada informasi terbaru.";
      pagination.hidden = true;
      return;
    }
    if (!filtered.length) {
      status.hidden = false;
      status.textContent = "Tidak ada informasi yang sesuai dengan pencarian atau kategori tersebut.";
      pagination.hidden = true;
      return;
    }
    status.hidden = true;
    pagination.hidden = pageCount <= 1;
    pageLabel.textContent = "Halaman " + currentPage + " dari " + pageCount;
    previous.disabled = currentPage <= 1;
    next.disabled = currentPage >= pageCount;
  }

  search.addEventListener("input", () => { currentPage = 1; render(); });
  category.addEventListener("change", () => { currentPage = 1; render(); });
  previous.addEventListener("click", () => { currentPage = Math.max(1, currentPage - 1); render(); });
  next.addEventListener("click", () => { currentPage += 1; render(); });
  dialogClose.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });

  fetch("data/posts.json")
    .then(response => {
      if (!response.ok) throw new Error("Sumber informasi tidak dapat dibaca.");
      return response.json();
    })
    .then(data => {
      if (!Array.isArray(data)) throw new Error("Format data informasi harus berupa daftar.");
      posts = data.filter(post =>
        post && typeof post.title === "string" && typeof post.summary === "string" &&
        typeof post.category === "string" && parseDate(post.date)
      ).sort((a, b) => parseDate(b.date) - parseDate(a.date));

      const categories = [...new Set(posts.map(post => post.category))].sort((a, b) => a.localeCompare(b, "id"));
      categories.forEach(name => category.add(new Option(name, name)));
      controls.hidden = !posts.length;
      render();
    })
    .catch(() => {
      status.hidden = false;
      status.textContent = "Informasi belum dapat dimuat. Silakan coba kembali nanti.";
      pagination.hidden = true;
    });
})();
