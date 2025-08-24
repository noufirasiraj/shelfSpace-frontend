import React from "react";

function About() {
  return (
    <div className="container my-5">
      {/* Page Header */}
      <div className="text-center mb-5">
        <h2 className="fw-bold text-primary">📖 About ShelfSpace</h2>
        <p className="text-muted">
          Your personal library management system – organize, track, and grow your book collection with ease.
        </p>
      </div>

      {/* Mission Section */}
      <div className="row align-items-center mb-5">
        <div className="col-md-6">
          <img
            src="https://images.unsplash.com/photo-1512820790803-83ca734da794"
            alt="Library"
            className="img-fluid rounded shadow"
          />
        </div>
        <div className="col-md-6">
          <h4 className="fw-bold text-secondary">✨ Our Mission</h4>
          <p>
            At <strong>ShelfSpace</strong>, we believe that every reader deserves
            a simple and beautiful way to manage their collection. Whether you're
            a casual reader or a serious bookworm, our platform helps you keep
            track of what you own, what you’ve read, and what’s next on your list.
          </p>
        </div>
      </div>

      {/* Features Section */}
      <div className="row text-center mb-5">
        <h4 className="fw-bold text-secondary mb-4">🚀 What We Offer</h4>
        <div className="col-md-4 mb-3">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h5 className="card-title">📚 Easy Book Management</h5>
              <p className="card-text text-muted">
                Add, update, and organize books with just a few clicks.
              </p>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-3">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h5 className="card-title">🎯 Personalized Library</h5>
              <p className="card-text text-muted">
                Keep track of your favorite authors, genres, and reading goals.
              </p>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-3">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h5 className="card-title">🌍 Anywhere Access</h5>
              <p className="card-text text-muted">
                Access your library from any device, anytime you want.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Team / Closing Section */}
      <div className="text-center">
        <h4 className="fw-bold text-secondary">👩‍💻 Meet the Creator</h4>
        <p className="text-muted">
          ShelfSpace was created with love and passion for readers like you. 
          This project is built using <strong>MERN Stack (MongoDB, Express, React, Node.js)</strong> 
          to provide a smooth, modern, and user-friendly experience.
        </p>
      </div>
    </div>
  );
}

export default About;
