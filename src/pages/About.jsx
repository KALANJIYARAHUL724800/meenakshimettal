
import React from "react";
import { Link } from "react-router-dom";

function About() {
  return (
    <div style={{ background: "#090806", color: "#F5EBD8" }}>

      {/* Hero */}
      <section className="text-center py-5 px-3">
        <p style={{ color: "#C99A45", letterSpacing: "4px" }}>
          OUR STORY
        </p>

        <h1
          className="display-4 fw-bold"
          style={{ color: "#F5D58A" }}
        >
          About Aimpon Silai
        </h1>

        <p className="mx-auto mt-3" style={{ maxWidth: "700px" }}>
          Celebrating the beauty of traditional Indian craftsmanship
          through timeless Panchaloha and brass sculptures.
        </p>
      </section>

      {/* Image and Story */}
      <section className="container py-5">
        <div className="row align-items-center g-4">

          <div className="col-md-6">
            <img
              src="/images/about-sculpture.jpg"
              alt="Traditional Panchaloha sculpture"
              className="img-fluid rounded shadow"
              style={{ width: "100%", height: "450px", objectFit: "cover" }}
            />
          </div>

          <div className="col-md-6">
            <h2 style={{ color: "#C99A45" }}>
              The Art of Panchaloha
            </h2>

            <p className="mt-3">
              Aimpon Silai celebrates the timeless art of traditional
              metal sculptures. Each sculpture reflects the beauty
              of Indian heritage, devotion and skilled craftsmanship.
            </p>

            <p>
              From divine idols to decorative brass creations,
              our collection brings traditional artistry into
              modern homes and sacred spaces.
            </p>

            <p>
              Every creation represents dedication, artistic
              excellence and a passion for preserving our heritage.
            </p>
          </div>

        </div>
      </section>

      {/* Five Metals */}
      <section className="container py-5 text-center">
        <h2 style={{ color: "#F5D58A" }}>
          The Five Sacred Metals
        </h2>

        <p className="mb-4">
          Panchaloha represents five traditional metals.
        </p>

        <div className="row g-3">
          {["Gold", "Silver", "Copper", "Brass", "Lead"].map(
            (metal, index) => (
              <div className="col-6 col-md" key={index}>
                <div
                  className="p-4 rounded h-100"
                  style={{
                    border: "1px solid #C99A45",
                    background: "#17130D"
                  }}
                >
                  <h5 style={{ color: "#F5D58A" }}>
                    {metal}
                  </h5>
                </div>
              </div>
            )
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="text-center py-5">
        <h2 style={{ color: "#F5D58A" }}>
          Discover Our Collection
        </h2>

        <p>Bring traditional craftsmanship into your life.</p>

        <Link
          to="/shop"
          className="btn mt-3 px-4 py-2"
          style={{
            background: "#C99A45",
            color: "#090806",
            fontWeight: "bold"
          }}
        >
          Explore Products
        </Link>
      </section>

    </div>
  );
}

export default About;
