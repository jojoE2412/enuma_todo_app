// Halaman utama tempat semua fitur Todo List disatukan.
import { useTask } from "../hooks/UseTask";
import TodoForm from "../components/TodoForm";
import TodoList from "../components/TodoList";
import Toast from "../components/Toast";

export default function Home() {
    // Ambil paket lengkap (data & fungsi) dari custom hook useTask
    const {
        tasks,
        error,
        success,
        addTask,
        editTask,
        toggleTaskStatus,
        deleteTask,
    } = useTask();

    return (
        <>
        {/* Judul atas halaman */}
        <header>
            <h1 className="page-title">Daftar Tugas</h1>
            <p className="page-subtitle">Kelola prioritas harian Anda dengan presisi minimalis.</p>
        </header>

        <main>
             {/* Form ketik tugas baru, dikasih fungsi tambah (addTask) */}
             <TodoForm onAddTask={addTask} />

             <TodoList
             tasks={tasks}
             onEditTask={editTask}
             onDeleteTask={deleteTask}
             onToggleStatus={toggleTaskStatus}
             />             
        </main>

         {/* Pop-up notifikasi, diam-diam nunggu pesan error/sukses */}
      <Toast error={error} success={success} />
    </>
  );
}