// src/pages/AddBook.jsx
import React from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { BASE_URL } from "../BaseUrl";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const Addbook = () => {
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    defaultValues: {
      title: "",
      author: "",
      genre: "",
      publishedYear: "",
      status: "Available"
    }
  });

  const onSubmit = async (data) => {
    try {
      await axios.post(`${BASE_URL}/createbook`, data);

      toast.success("Book added");
      navigate("/");
    } catch (err) {
      console.error(err);
      toast.error("Failed to add book");
    }
  };

  return (
    <div className="form-page">
      <div className="form-card">
        <h2>Add Book</h2>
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
              Add Book
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Addbook;
