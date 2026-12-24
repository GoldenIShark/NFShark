(() => {
  const documentRoot = document.querySelector("#agreement-document");
  const list = document.querySelector("#agreement-toc-list");
  if (!documentRoot || !list) return;

  const headings = [...documentRoot.querySelectorAll("h2")];
  const items = document.createElement("ol");
  headings.forEach((heading, index) => {
    const id = "bagian-" + (index + 1);
    heading.id = id;
    const item = document.createElement("li");
    const link = document.createElement("a");
    link.href = "#" + id;
    link.textContent = heading.textContent.trim();
    item.append(link);
    items.append(item);
  });
  list.append(items);
  if (!headings.length) {
    document.querySelector("#agreement-toc").hidden = true;
  }
})();
