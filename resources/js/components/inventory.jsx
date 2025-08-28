import React, { useState } from "react";
import { FiPlus, FiMinus, FiEdit, FiSave, FiTrash, FiLogOut, FiBook, FiSearch } from "react-icons/fi";

export default function Inventory({ onLogout }) {
    const [books, setBooks] = useState([]);
    const [title, setTitle] = useState("");
    const [author, setAuthor] = useState("");
    const [search, setSearch] = useState("");
    const [editingIndex, setEditingIndex] = useState(null);
    const [editTitle, setEditTitle] = useState("");
    const [editAuthor, setEditAuthor] = useState("");

    const handleAdd = () => {
        if (title && author) {
            setBooks([...books, { title, author, quantity: 1 }]);
            setTitle("");
            setAuthor("");
        }
    };

    const handleRemove = (index) => {
        setBooks(books.filter((_, i) => i !== index));
    };

    const increaseQty = (index) => {
        const updated = [...books];
        updated[index].quantity += 1;
        setBooks(updated);
    };

    const decreaseQty = (index) => {
        const updated = [...books];
        if (updated[index].quantity > 1) {
            updated[index].quantity -= 1;
            setBooks(updated);
        }
    };

    const startEdit = (index) => {
        setEditingIndex(index);
        setEditTitle(books[index].title);
        setEditAuthor(books[index].author);
    };

    const saveEdit = (index) => {
        const updated = [...books];
        updated[index].title = editTitle;
        updated[index].author = editAuthor;
        setBooks(updated);
        setEditingIndex(null);
    };

    // Filter books by search query
    const filteredBooks = books.filter(book =>
        book.title.toLowerCase().includes(search.toLowerCase()) ||
        book.author.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div style={styles.layout}>
            {/* Sidebar */}
            <div style={styles.sidebar}>
                <div style={styles.sidebarHeader}>
                    <FiBook size={24} style={{ marginRight: 8 }} />
                    <span>Book Inventory</span>
                </div>
                <div style={{ flex: 1 }}></div>
                <button style={styles.logoutButton} onClick={onLogout}>
                    <FiLogOut size={18} style={{ marginRight: 6 }} /> Logout
                </button>
            </div>

            {/* Main Content */}
            <div style={styles.container}>
                <h2 style={styles.header}>Manage Your Inventory</h2>

                {/* Search Bar */}
                <div style={styles.searchRow}>
                    <FiSearch size={18} style={{ marginRight: 8, color: "#555" }} />
                    <input
                        style={styles.searchInput}
                        type="text"
                        placeholder="Search by title or author..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                {/* Add Book Form */}
                <div style={styles.inputRow}>
                    <input
                        style={styles.input}
                        type="text"
                        placeholder="Book Title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />
                    <input
                        style={styles.input}
                        type="text"
                        placeholder="Author"
                        value={author}
                        onChange={(e) => setAuthor(e.target.value)}
                    />
                    <button style={styles.addButton} onClick={handleAdd}>
                        Add Book
                    </button>
                </div>

                {/* Inventory Table */}
                {filteredBooks.length > 0 ? (
                    <table style={styles.table}>
                        <thead>
                            <tr>
                                <th style={styles.th}>Title</th>
                                <th style={styles.th}>Author</th>
                                <th style={styles.th}>Quantity</th>
                                <th style={styles.th}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredBooks.map((book, index) => (
                                <tr key={index} style={index % 2 === 0 ? styles.rowEven : styles.rowOdd}>
                                    <td style={styles.td}>
                                        {editingIndex === index ? (
                                            <input
                                                style={styles.editInput}
                                                value={editTitle}
                                                onChange={(e) => setEditTitle(e.target.value)}
                                            />
                                        ) : (
                                            book.title
                                        )}
                                    </td>
                                    <td style={styles.td}>
                                        {editingIndex === index ? (
                                            <input
                                                style={styles.editInput}
                                                value={editAuthor}
                                                onChange={(e) => setEditAuthor(e.target.value)}
                                            />
                                        ) : (
                                            book.author
                                        )}
                                    </td>
                                    <td style={styles.td}>
                                        <button style={styles.iconButton} onClick={() => decreaseQty(index)}>
                                            <FiMinus />
                                        </button>
                                        <span style={styles.qty}>{book.quantity}</span>
                                        <button style={styles.iconButton} onClick={() => increaseQty(index)}>
                                            <FiPlus />
                                        </button>
                                    </td>
                                    <td style={styles.td}>
                                        {editingIndex === index ? (
                                            <button style={styles.saveButton} onClick={() => saveEdit(index)}>
                                                <FiSave /> Save
                                            </button>
                                        ) : (
                                            <button style={styles.editButton} onClick={() => startEdit(index)}>
                                                <FiEdit /> Edit
                                            </button>
                                        )}
                                        <button style={styles.deleteButton} onClick={() => handleRemove(index)}>
                                            <FiTrash /> Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                ) : (
                    <p style={{ marginTop: 20, textAlign: "center", color: "#777" }}>
                        No matching books found.
                    </p>
                )}
            </div>
        </div>
    );
}

const styles = {
    layout: { display: "flex", minHeight: "100vh", fontFamily: "Segoe UI, Arial" },
    sidebar: { width: "220px", backgroundColor: "#1a73e8", color: "#fff", display: "flex", flexDirection: "column", padding: "20px" },
    sidebarHeader: { display: "flex", alignItems: "center", fontWeight: "bold", fontSize: "18px", marginBottom: 20 },
    logoutButton: { backgroundColor: "#dc3545", color: "#fff", border: "none", padding: "10px", cursor: "pointer", display: "flex", alignItems: "center", borderRadius: "5px" },
    container: { flex: 1, padding: 40, backgroundColor: "#f5f7fa" },
    header: { marginBottom: 20, color: "#333" },
    searchRow: { display: "flex", alignItems: "center", marginBottom: 20, background: "#fff", padding: "8px 12px", borderRadius: "6px", border: "1px solid #ccc" },
    searchInput: { flex: 1, border: "none", outline: "none", fontSize: "14px" },
    inputRow: { display: "flex", gap: 10, marginBottom: 20 },
    input: { padding: 10, fontSize: 16, flex: 1, border: "1px solid #ccc", borderRadius: "5px" },
    addButton: { padding: "10px 20px", backgroundColor: "#28a745", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer", fontWeight: "bold" },
    table: { width: "100%", borderCollapse: "collapse", backgroundColor: "#fff", borderRadius: "5px", overflow: "hidden", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" },
    th: { textAlign: "left", padding: 12, backgroundColor: "#1a73e8", color: "#fff" },
    td: { padding: 12, borderBottom: "1px solid #ddd" },
    rowEven: { backgroundColor: "#f9f9f9" },
    rowOdd: { backgroundColor: "#fff" },
    iconButton: { backgroundColor: "#1a73e8", color: "#fff", border: "none", padding: "5px", margin: "0 5px", borderRadius: "5px", cursor: "pointer" },
    qty: { minWidth: "30px", display: "inline-block", textAlign: "center" },
    editButton: { backgroundColor: "#ffc107", color: "#000", border: "none", padding: "6px 10px", marginRight: "5px", borderRadius: "5px", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 4 },
    saveButton: { backgroundColor: "#28a745", color: "#fff", border: "none", padding: "6px 10px", marginRight: "5px", borderRadius: "5px", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 4 },
    deleteButton: { backgroundColor: "#dc3545", color: "#fff", border: "none", padding: "6px 10px", borderRadius: "5px", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 4 },
    editInput: { padding: "5px", border: "1px solid #ccc", borderRadius: "4px" }
};
