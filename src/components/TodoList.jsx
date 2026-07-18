// Daftar semua tugas beserta tombol filternya
import{ useState } from "react";
import TodoItem from "./TodoItem";

export  default function TodoList({ tasks, onEditTask, onDeleteTask, onToggleStatus }) {
    const [filter, setFilter] = useState("all");

    //Data filter biar kodenya gak berulang ulang
    const filterOptions = [
        { id: "all", label: "Semua", emptyMsg: "Tidak ada tugas ditambahkan" },
        { id: "active", label: "Belum Selesai", emptyMsg: "Tidak ada tugas yang belum selesai" },
        { id: "completed", label: "Selesai", emptyMsg: "Tidak ada tugas selesai" }
    ];

    // Saring tugas sesuai filter aktif
    const filteredTasks = tasks.filter((task) => {
        if (filter === "all") return true;
        if (filter === "active") return task.status === "0";
        return task.status === "1";
    });

    return (<>
        <div className="todo-list-container">
            <div className="list-header">
                <span className="list-title">Daftar Tugas</span>

                {/* Bikin Tombol filter pakai looping biar rapi*/ }
                <div className="filters">
                    {filterOptions.map((f) => (
                        <button
                            key={f.id}
                            onClick={() => setFilter(f.id)}
                            className={`filter-btn ${filter === f.id ? "active" : ""}`}
                            >
                            {f.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Render daftar tugas yang sudah difilter */ }
            <ul className="todo-list">
                {filteredTasks.map((task) => (
                    <TodoItem
                        key={task.id}
                        task={task}
                        onEditTask={onEditTask}
                        onDeleteTask={onDeleteTask}
                        onToggleStatus={onToggleStatus}
                    />
                ))}

                {/* Kasih tahu kalu daftar tugasnya kosong */ }
                {filteredTasks.length === 0 && (
                    <div className="empty-state">
                        {filterOptions.find((f) => f.id === filter)?.emptyMsg}
                    </div>
                )}
            </ul>            
        </div>
    </> );
}