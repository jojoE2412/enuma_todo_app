import { useState, useEffect } from "react"; 

export function useTask() {
    const [tasks, setTasks] = useState(() => {
        const savedTasks = localStorage.getItem('tasks');
        return savedTasks ? JSON.parse(savedTasks) : [];
    });

    //kotak untuk menyipan pesan sukses atau error sementara
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    
    //Asisten rajin: memunculkan ada perubahan pada tasks, maka simpan ke localStorage
    useEffect(()=>{
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }, [tasks]);

    //Fungsi untuk menampilkan pesan notifikasi . akan hilang setelah 3 detik
    const showFlash = (message, type) => {
    if (type === "error") {
        setError(message);
        setSuccess("");
    } else {
        setSuccess(message);
        setError("");
    }
    const timer = setTimeout(() => {
        setError("");
        setSuccess("");
    }, 3000);
    return () => clearTimeout(timer);
};

    // Tambah tugas baru ke daftar. Cek dulu tidak boleh kosong & minimal 5 huruf.
    const addTask = (description) => {
        setError("");
        setSuccess("");

        if (!description) {
            showFlash ("Error", "Mohon isi to do list yang akan disimpan");
            return false;
        }
        if (description.length < 5) {
            showFlash ("Error", "Mohon isi to do list minimal 5 karakter");
            return false;
        }

        
        const newTask = {
            id: +new Date(), // Jadikan waktu saat ini sebagai ID unik.
            description: description.trim(),
            status: 0 // 0 = belum selesai, 1 = sudah selesai.
        }
        setTasks(prevTasks => [...prevTasks, newTask]);
        showFlash("success" , "Berhasil menyimpan data");
        return true;
    };

    // Ubah teks atau status tugas yang sudah ada.
    const editTask = (id, editDesc, editStatus) => {
        setError("");
        setSuccess("");

        if (!editDesc || editDesc.trim().length < 5) {
            showFlash("Error", "Mohon isi to do list minimal 5 karakter");
            return false;
        }

        setTasks((prevTasks) =>
            prevTasks.map((task) =>
                task.id === id ? { ...task, description: editDesc.trim(), status: editStatus } : task
            )
        );
        showFlash("success", "Berhasil mengedit data");
        return true;
    };

    //klik cepat untuk ganti status dari "belum" jadi "selesai" (atau sebaliknya).
    const toggleTaskStatus = (id) => {
        setTasks((prevTasks) =>
            prevTasks.map((task) =>
                task.id === id ? { ...task, status: task.status === "0" ? "1" : "0" } : task
            )
        );
      showFlash("success", "Berhasil mengubah status tugas");
    };
    
    // Hapus tugas dari daftar berdasarkan ID-nya.
    const deleteTask = (id) => {
        setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
        showFlash("success", "Berhasil menghapus data");
    };

    // Bungkus semua fungsi dan data untuk dikirim ke komponen yang membutuhkan.
    return { 
        tasks, 
        error, 
        success,
        addTask,
        deleteTask, 
        editTask, 
        toggleTaskStatus 
    };

}
