// HTTP: get, post, put/id, patch/id
async function LoadData() {
    try {
        let res = await fetch('http://localhost:3000/posts');
        let posts = await res.json();

        let body = document.getElementById("table-body");
        body.innerHTML = "";

        for (const post of posts) {
            let style = post.isDeleted
                ? "text-decoration: line-through; color: gray"
                : "";

            body.innerHTML += `<tr style="${style}">
                <td>${post.id}</td>
                <td>${post.title}</td>
                <td>${post.views}</td>
                <td>
                    ${
                        post.isDeleted
                            ? "Đã xoá"
                            : `<input type='submit' value='delete' onclick='Delete("${post.id}")'/>`
                    }
                </td>
            </tr>`;
        }
    } catch (error) {
        console.log(error);
    }
}

// CREATE + UPDATE
async function Save() {
    let title = document.getElementById("title_txt").value;
    let views = document.getElementById("view_txt").value;

    // lấy toàn bộ post để tính maxId
    let resAll = await fetch("http://localhost:3000/posts");
    let posts = await resAll.json();

    // ID tự tăng = maxId + 1 (ID là chuỗi)
    let maxId = posts.length
        ? Math.max(...posts.map(p => Number(p.id)))
        : 0;

    let newId = String(maxId + 1);

    let res = await fetch('http://localhost:3000/posts', {
        method: 'POST',
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            id: newId,
            title: title,
            views: views,
            isDeleted: false
        })
    });

    if (res.ok) {
        console.log("them du lieu thanh cong");
    }

    LoadData();
}

// XOÁ MỀM
async function Delete(id) {
    let res = await fetch('http://localhost:3000/posts/' + id, {
        method: 'PATCH',
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            isDeleted: true
        })
    });

    if (res.ok) {
        console.log("xoa mem thanh cong");
    }

    LoadData();
}

LoadData();
