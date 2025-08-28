import React, { useState } from 'react';

export default function BookManager() {
    const [books, setBooks] = useState([]);
    const [form, setForm] = useState({ title: '', author: '', year: '' });
    const [isEditing, setIsEditing] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(null);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm({ ...form, [name]: value });
    };

    const handleAdd = (e) => {
        e.preventDefault();
        if (!form.title || !form.author || !form.year) return;
        setBooks([...books, form]);
        setForm({ title: '', author: '', year: '' });
    };

    const handleEdit = (index) => {
        setForm(books[index]);
        setCurrentIndex(index);
        setIsEditing(true);
    };

    const handleUpdate = (e) => {
        e.preventDefault();
        const updatedBooks = [...books];
        updatedBooks[currentIndex] = form;
        setBooks(updatedBooks);
        setForm({ title: '', author: '', year: '' });
        setIsEditing(false);
        setCurrentIndex(null);
    };

    const handleDelete = (index) => {
        const updatedBooks = books.filter((_, i) => i !== index);
        setBooks(updatedBooks);
    };

    return (
        <div className="book-manager">
            <h2>📚 Book Inventory System</h2>

            <form onSubmit={isEditing ? handleUpdate : handleAdd} className="book-form">
                <input
                    type="text"
                    name="title"
                    placeholder="Book Title"
                    value={form.title}
                    onChange={handleChange}
                    required
                />
                <input
                    type="text"
                    name="author"
                    placeholder="Author"
                    value={form.author}
                    onChange={handleChange}
                    required
                />
                <input
                    type="number"
                    name="year"
                    placeholder="Year"
                    value={form.year}
                    onChange={handleChange}
                    required
                />
                <button type="submit">{isEditing ? 'Update' : 'Add Book'}</button>
            </form>

            <table className="book-table">
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Title</th>
                        <th>Author</th>
                        <th>Year</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {books.length === 0 ? (
                        <tr>
                            <td colSpan="5" style={{ textAlign: 'center' }}>No books available.</td>
                        </tr>
                    ) : (
                        books.map((book, index) => (
                            <tr key={index}>
                                <td>{index + 1}</td>
                                <td>{book.title}</td>
                                <td>{book.author}</td>
                                <td>{book.year}</td>
                                <td>
                                    <button onClick={() => handleEdit(index)}>Edit</button>
                                    <button onClick={() => handleDelete(index)}>Delete</button>
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
}
