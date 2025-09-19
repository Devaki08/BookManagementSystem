// src/pages/EditBook.jsx
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { BASE_URL } from "../BaseUrl";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";

const Updatebook = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm();
  const [loading, setLoading] = useState(true);

  const loadBook = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/getbookbyid/${id}`);
      reset({
        title: res.data.title,
        author: res.data.author,
        genre: res.data.genre,
        publishedYear: res.data.publishedYear,
        status: res.data.status,
      });
    } catch {
      toast.error("Failed to load book");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBook();
    // eslint-disable-next-line
  }, [id]);

  const onSubmit = async (data) => {
    try {
      await axios.put(`${BASE_URL}/updatebook/${id}`, data);

      toast.success("Book updated");
      navigate("/");
    } catch (err) {
      console.error(err);
      toast.error("Update failed");
    }
  };

  if (loading) return <div style={{ padding: 30 }}>Loading...</div>;

  return (
    <div className="form-page">
      <div className="form-card">
        <h2>Edit Book</h2>
        <form onSubmit={handleSubmit(onSubmit)} className="book-form">
          <label>Title</label>
          <input {...register("title", { required: "Title is required" })} />
          {errors.title && <small className="error">{errors.title.message}</small>}

          <label>Author</label>
          <input {...register("author", { required: "Author is required" })} />
          {errors.author && <small className="error">{errors.author.message}</small>}

          <label>Genre</label>
          <input {...register("genre", { required: "Genre is required" })} />
          {errors.genre && <small className="error">{errors.genre.message}</small>}

          <label>Published Year</label>
          <input
            type="number"
            {...register("publishedYear", {
              required: "Year is required",
              min: { value: 1000, message: "Enter valid year" },
              max: { value: new Date().getFullYear(), message: "Enter valid year" }
            })}
          />
          {errors.publishedYear && <small className="error">{errors.publishedYear.message}</small>}

          <label>Status</label>
          <select {...register("status")}>
            <option value="Available">Available</option>
            <option value="Issued">Issued</option>
          </select>

          <div className="form-actions">
            <button
              type="button"
              className="btn-secondary"
              onClick={() => navigate("/")}
            >
              Cancel
            </button>
            <button type="submit" className="btn-primary" disabled={isSubmitting}>
              Update Book
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Updatebook;
