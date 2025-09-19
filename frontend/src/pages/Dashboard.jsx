// src/pages/Dashboard.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { BASE_URL } from "../BaseUrl";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import Skeleton from "@mui/material/Skeleton";
import ClipLoader from "react-spinners/ClipLoader";

const Dashboard = () => {
  const navigate = useNavigate();

  // UI state
  const [books, setBooks] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1); // 1-indexed
  const [limit] = useState(10);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchBooks = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${BASE_URL}/getbook`, {
        params: { page, limit, search, status },
      });
      // expecting { books, total, page, pages } from backend
      setBooks(res.data.books || []);
      setTotal(res.data.total || 0);
    } catch (err) {
      toast.error("Failed to fetch books");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
    // eslint-disable-next-line
  }, [page, search, status]);

  const handleDelete = async (id) => {
    const ok = window.confirm("Are you sure you want to delete this book?");
    if (!ok) return;
    try {
      await axios.delete(`${BASE_URL}/deletebook/${id}`);
      toast.success("Book deleted");
      fetchBooks();
    } catch {
      toast.error("Delete failed");
    }
  };

  const totalPages = Math.max(1, Math.ceil(total / limit));

  return (
    <div className="page-container">
      <div className="header-card">
        <h1>All Books</h1>
        <div className="controls-row">
          <input
            className="search-input"
            placeholder="Search by title or author"
            value={search}
            onChange={(e) => {
              setPage(1);
              setSearch(e.target.value);
            }}
          />

          <select
            className="filter-select"
            value={status}
            onChange={(e) => {
              setPage(1);
              setStatus(e.target.value);
            }}
          >
            <option value="">All Status</option>
            <option value="Available">Available</option>
            <option value="Issued">Issued</option>
          </select>

          <button
            className="add-small-btn"
            onClick={() => navigate("/add")}
            title="Add Book"
          >
            Add
          </button>
        </div>
      </div>

      <div className="table-card">
        <table className="book-table">
          <thead>
            <tr className="table-head-row">
              <th>Sr. No.</th>
              <th>Title</th>
              <th>Author</th>
              <th>Genre</th>
              <th>Published Year</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              // skeleton rows
              [...Array(5)].map((_, i) => (
                <tr key={i}>
                  <td><Skeleton width={30} /></td>
                  <td><Skeleton width={120} /></td>
                  <td><Skeleton width={100} /></td>
                  <td><Skeleton width={80} /></td>
                  <td><Skeleton width={60} /></td>
                  <td><Skeleton width={70} /></td>
                  <td><Skeleton width={100} /></td>
                </tr>
              ))
            ) : books.length === 0 ? (
              <tr>
                <td colSpan="7" style={{ textAlign: "center" }}>
                  No books found
                </td>
              </tr>
            ) : (
              books.map((book, idx) => (
                <tr key={book._id}>
                  <td>{(page - 1) * limit + idx + 1}</td>
                  <td>{book.title}</td>
                  <td>{book.author}</td>
                  <td>{book.genre}</td>
                  <td>{book.publishedYear}</td>
                  <td>{book.status}</td>
                  <td>
                    <button
                      className="action-edit"
                      onClick={() => navigate(`/edit/${book._id}`)}
                    >
                      <EditIcon fontSize="small" />
                    </button>

                    <button
                      className="action-delete"
                      onClick={() => handleDelete(book._id)}
                    >
                      <DeleteIcon fontSize="small" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        <div className="pagination-row">
          <button
            className="pager-btn"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1 || loading}
          >
            Prev
          </button>

          <div className="page-info">
            {loading ? (
              <ClipLoader size={20} color="#007bff" />
            ) : (
              `Page ${page} of ${totalPages}`
            )}
          </div>

          <button
            className="pager-btn"
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages || loading}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
