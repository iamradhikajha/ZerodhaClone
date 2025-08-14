import React from "react";

function Hero() {
  return (
    <div className="container p-5" data-testid="hero">
      <div className="row text-center justify-content-center">
        <div className="col-12">
          <img
            src="/media/homeHero.png"
            alt="HeroImg"
            className="img-fluid mb-5"
            style={{ maxWidth: "500px" }}
          />
          <h1 className="mt-5">Invest in everything</h1>
          <p>
            Online platform to invest in stocks, derivatives, mutual funds, ETFs,
            bonds, and more.
          </p>
          <button
            className="p-3 btn btn-primary fs-5 mb-5"
            style={{ width: "20%", minWidth: "200px", margin: "0 auto" }}
          >
            Sign up for free
          </button>
        </div>
      </div>
    </div>
  );
}

export default Hero;
