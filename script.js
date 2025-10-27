window.onload = function() {
    alert("🌐 Welcome to the Codebound Library!\n\nThe Document Object Model (DOM) represents every element on a webpage as a tree of nodes. You can traverse this tree (move through its elements), modify it (change existing elements), or dynamically add or remove them.\n\nLet's explore these concepts interactively!");
};

const bookList = document.getElementById("bookList");
const addBookBtn = document.getElementById("addBookBtn");
const browseBtn = document.getElementById("browseBtn");
const clearBtn = document.getElementById("clearBtn");

// ✅ ADD BOOK
addBookBtn.addEventListener("click", function() {
    let title = prompt("Enter Book Title:");
    let author = prompt("Enter Author Name:");

    if (title && author) {
        const li = document.createElement("li");
        li.innerHTML = `<strong>${title}</strong> — ${author}`;
        bookList.appendChild(li);
        alert("📘 New book added! You just created a new DOM node using createElement() — similar to dynamically adding an element.");
    } else {
        alert("⚠️ Both title and author are required to add a book.");
    }
});

// 🔍 TRAVERSE BOOKS
browseBtn.addEventListener("click", function() {
    const books = document.querySelectorAll("#bookList li");
    if (books.length === 0) {
        alert("No books to browse!");
        return;
    }

    alert("🔍 Browsing books... This simulates DOM Tree Traversal — moving through each node to read or modify its data.");

    books.forEach((book, index) => {
        setTimeout(() => {
            book.style.backgroundColor = "#06d6a0";
            setTimeout(() => {
                book.style.backgroundColor = "rgba(255,255,255,0.1)";
            }, 400);
        }, index * 400);
    });
});

// 🗑️ CLEAR LIBRARY
clearBtn.addEventListener("click", function() {
    if (bookList.children.length === 0) {
        alert("📭 The library is already empty!");
        return;
    }
    bookList.innerHTML = "";
    alert("🗑️ Library cleared! This represents DOM Modification — removing all child nodes.");
});

// ✏️ MODIFY BOOK (EDIT FEATURE)
bookList.addEventListener("click", function(e) {
    if (e.target && e.target.nodeName === "LI") {
        const oldText = e.target.textContent;
        const parts = oldText.split("—").map(p => p.trim());
        const oldTitle = parts[0].replace(/(^\s*|\s*$)/g, "");
        const oldAuthor = parts[1] || "";

        const newTitle = prompt("Edit book title:", oldTitle);
        const newAuthor = prompt("Edit author name:", oldAuthor);

        if (newTitle && newAuthor) {
            e.target.innerHTML = `<strong>${newTitle}</strong> — ${newAuthor}`;
            alert("🪄 Book updated! You’ve just modified an existing DOM node — this is DOM Modification in action.");
        } else {
            alert("❗Edit cancelled or incomplete.");
        }
    }
});
