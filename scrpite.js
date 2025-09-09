const todoInput = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');

// Inisialisasi 'todos' dari localStorage, jika ada. Jika tidak, gunakan array kosong.
let todos = JSON.parse(localStorage.getItem('todos')) || [];

// Fungsi untuk menyimpan data ke localStorage
function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
}

// Fungsi untuk merender daftar tugas ke UI
function renderTodos() {
    // Kosongkan dulu list-nya agar tidak ada duplikat
    todoList.innerHTML = '';

    // Loop setiap item di array 'todos'
    todos.forEach(todo => {
        // Buat elemen <li> baru untuk setiap todo
        const li = document.createElement('li');
        li.className = 'todo-item';

        // Isi konten HTML untuk item todo
        li.innerHTML = `
            <span>${todo.text}</span>
            <div>
                <button class="edit-btn" data-id="${todo.id}">Edit</button>
                <button class="delete-btn" data-id="${todo.id}">Hapus</button>
            </div>
        `;

        // Tambahkan elemen <li> yang sudah jadi ke dalam <ul>
        todoList.appendChild(li);
    });
}

// Panggil fungsi renderTodos agar daftar tugas langsung tampil saat halaman dimuat
renderTodos();

// Event listener untuk tombol 'Tambah'
addBtn.addEventListener('click', function() {
    // 1. Ambil teks dari kotak input
    const newTodoText = todoInput.value.trim();

    // 2. Pastikan input tidak kosong
    if (newTodoText !== '') {
        // 3. Buat objek todo baru
        const newTodo = {
            id: Date.now(), // Gunakan timestamp sebagai ID unik
            text: newTodoText
        };

        // 4. Tambahkan todo baru ke dalam array 'todos'
        todos.push(newTodo);

        // 5. Simpan perubahan ke localStorage
        saveTodos();

        // 6. Kosongkan kembali input field
        todoInput.value = '';

        // 7. Tampilkan ulang daftar tugas
        renderTodos();
    }
});

// Event listener untuk tombol di dalam list (Edit & Hapus)
todoList.addEventListener('click', function(event) {
    const target = event.target; // Element yang di-klik

    // --- LOGIKA HAPUS (DELETE) ---
    if (target.classList.contains('delete-btn')) {
        // Ambil ID dari atribut data-id
        const idToDelete = parseInt(target.getAttribute('data-id'));
        
        // Buat array baru yang isinya semua todo KECUALI yang ID-nya mau dihapus
        todos = todos.filter(todo => todo.id !== idToDelete);
        
        // Simpan perubahan ke localStorage
        saveTodos();
        
        // Tampilkan ulang daftar tugas
        renderTodos();
    }

    // --- LOGIKA EDIT (UPDATE) ---
    // GANTI BAGIAN INI
    if (target.classList.contains('edit-btn')) {
        // Ambil ID dari atribut data-id
        const idToEdit = target.getAttribute('data-id');
        
        // Arahkan pengguna ke halaman edit.html dengan membawa ID di URL
        window.location.href = `edit.html?id=${idToEdit}`;
    }
});

