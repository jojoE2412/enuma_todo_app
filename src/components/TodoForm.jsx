//formulir untuk menulis tugas baru
import { useState } from "react";

export default function TodoForm({ onAddTask }) {
    //Tempat untuk menyimpan teks input dari pengguna
    const [description, setDescription] = useState("");

    //waktu tombol ditekan,  cegah browser ngerefresh, lalu kirim tugasnya
    const handleSubmit = (e) => {
        e.preventDefault();
        const success = onAddTask(description);
        if (success) {
            setDescription(""); //kosongin teks kalau berhasil
        }
    };
    
    return (
        <form onSubmit={handleSubmit} className="todo-form">
            {/*kolom ketik tugas baru*/}
            <input 
            type="text" 
            placeholder="Masukkan tugas Anda..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="input-field" 
            />
            {/*tombol tambah tugas*/}
            <button type="submit" className="btn-primary">
            Tambah
            </button>
        </form>
    );
}
