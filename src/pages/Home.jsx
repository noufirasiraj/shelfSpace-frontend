// src/pages/Home.jsx
import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="text-center bg-light p-5 mb-5 rounded shadow">
        <h1 className="display-4 fw-bold text-primary">Welcome to ShelfSpace 📚</h1>
        <p className="lead text-muted">
          Organize your books, track your favorites, and grow your library in one place.
        </p>
        <Link to="/library" className="btn btn-primary btn-lg mt-3">
          Explore My Library
        </Link>
      </section>

      {/* Features */}
      <section className="container my-5">
        <h2 className="text-center mb-4">✨ Why ShelfSpace?</h2>
        <div className="row">
          <div className="col-md-4 text-center">
            <h4>📖 Easy Book Management</h4>
            <p>Add, edit, and remove books effortlessly with our simple interface.</p>
          </div>
          <div className="col-md-4 text-center">
            <h4>🌐 Accessible Anywhere</h4>
            <p>Your library is stored online, so you can access it from any device.</p>
          </div>
          <div className="col-md-4 text-center">
            <h4>🔎 Smart Organization</h4>
            <p>Filter by genres, authors, and more to quickly find your next read.</p>
          </div>
        </div>
      </section>

      {/* Popular Books (Static Showcase) */}
      <section className="bg-light py-5">
        <div className="container">
          <h2 className="text-center mb-4">🔥 Popular Picks</h2>
          <div className="row">
            <div className="col-md-4">
              <div className="card shadow-sm">
                <img src="https://covers.openlibrary.org/b/id/10523339-L.jpg" className="card-img-top" alt="Book" />
                <div className="card-body">
                  <h5 className="card-title">Atomic Habits</h5>
                  <p className="card-text">by James Clear</p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card shadow-sm">
                <img src="https://covers.openlibrary.org/b/id/10958382-L.jpg" className="card-img-top" alt="Book" />
                <div className="card-body">
                  <h5 className="card-title">The Alchemist</h5>
                  <p className="card-text">by Paulo Coelho</p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card shadow-sm">
                <img src="https://covers.openlibrary.org/b/id/8228691-L.jpg" className="card-img-top" alt="Book" />
                <div className="card-body">
                  <h5 className="card-title">The Psychology of Money</h5>
                  <p className="card-text">by Morgan Housel</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="text-center p-5">
        <blockquote className="blockquote">
          <p className="mb-4">“A reader lives a thousand lives before he dies. The man who never reads lives only one.”</p>
          <footer className="blockquote-footer">George R.R. Martin</footer>
        </blockquote>
      </section>
    </div>
  );
};

export default Home;
