import React, { useEffect, useState } from 'react'
import { supabase } from '../config/supabase'

function Todo() {
    const [title, setTitle] = useState('')
    const [desc, setDesc] = useState('')
    const [todo, setTodo] = useState([])
    const [editingId, setEditingId] = useState(null)

    // ADD TODO
    const addTodo = async (e) => {
        e.preventDefault()

        if (editingId) {
            // UPDATE
            const { error } = await supabase
                .from('todo')
                .update({ title, desc })
                .eq('id', editingId)

            if (!error) {
                setEditingId(null)
            }
        } else {
            // CREATE
            const { error } = await supabase
                .from('todo')
                .insert([{ title, desc }])

            if (error) console.log(error.message)
        }

        setTitle('')
        setDesc('')
        fetchTodos()
    }

    // FETCH TODOS
    const fetchTodos = async () => {
        const { data, error } = await supabase
            .from("todo")
            .select("*")
            .order("created_at", { ascending: false })

        if (!error) setTodo(data)
    }

    useEffect(() => {
        fetchTodos()
    }, [])

    // DELETE
    const deleteTodo = async (id) => {
        await supabase.from("todo").delete().eq("id", id)
        fetchTodos()
    }

    // EDIT (fill form)
    const editTodo = (item) => {
        setTitle(item.title)
        setDesc(item.desc)
        setEditingId(item.id)
    }

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
            <div className="w-full max-w-xl bg-white shadow-lg rounded-xl p-6">

                <h1 className="text-2xl font-bold mb-4 text-center">
                    Todo App
                </h1>

                {/* FORM */}
                <form onSubmit={addTodo} className="space-y-3">
                    <input
                        className="w-full border p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                        type="text"
                        placeholder="Enter title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />
                    <input
                        className="w-full border p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                        type="text"
                        placeholder="Enter description"
                        value={desc}
                        onChange={(e) => setDesc(e.target.value)}
                    />

                    <button className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition">
                        {editingId ? "Update Todo" : "Add Todo"}
                    </button>
                </form>

                {/* TODO LIST */}
                <div className="mt-6 space-y-3">
                    {todo.length > 0 ? (
                        todo.map((item) => (
                            <div
                                key={item.id}
                                className="bg-gray-50 p-4 rounded-lg shadow-sm flex justify-between items-center"
                            >
                                <div>
                                    <h2 className="font-semibold text-lg">{item.title}</h2>
                                    <p className="text-gray-600 text-sm">{item.desc}</p>
                                </div>

                                <div className="flex gap-2">
                                    <button
                                        onClick={() => editTodo(item)}
                                        className="bg-yellow-400 px-3 py-1 rounded-lg text-white hover:bg-yellow-500"
                                    >
                                        Edit
                                    </button>

                                    <button
                                        onClick={() => deleteTodo(item.id)}
                                        className="bg-red-500 px-3 py-1 rounded-lg text-white hover:bg-red-600"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p className="text-center text-gray-500">No todos yet</p>
                    )}
                </div>

            </div>
        </div>
    )
}

export default Todo