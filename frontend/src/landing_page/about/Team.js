import React from "react";

function Team() {
  return (
    <div className="container">
      <div className="row p-3 mt-5 border-top">
        <h1 className="text-center ">People</h1>
      </div>

      <div
        className="row p-3 text-muted"
        style={{ lineHeight: "1.8", fontSize: "1.2em" }}
      >
        <div className="col-6 p-3 text-center">
          <img
            src="media/Rd.jpg"
            style={{ borderRadius: "100%", width: "50%", height: "60%" }}
            alt="Radhika"
          />
          <h4 className="mt-5">Radhika</h4>
          <h6>Lead Developer & Architect (Demo Project)</h6>
        </div>
        <div className="col-6 p-3">
          <p>
            I designed and built this Zerodha clone from the ground up,
            implementing the entire codebase — frontend, backend, and
            integrations. From creating the signup flow to developing the
            dashboard and trading interface, every feature was handcrafted to
            mirror Zerodha’s core functionalities while adapting them for
            educational purposes.
          </p>
          <p>
            When I am not coding late at night, I enjoys exploring fintech
            products and perfecting UI/UX details.
          </p>
          <p>
            Connect on{" "}
            <a href="/" style={{ textDecoration: "none" }}>
              Homepage
            </a>{" "}
            /{" "}
            <a href="/" style={{ textDecoration: "none" }}>
              TradingQnA
            </a>{" "}
            /{" "}
            <a href="/" style={{ textDecoration: "none" }}>
              Twitter
            </a>
          </p>
        </div>
        <div className="col-6 p-3 text-center">
          <img
            src="media/Ak.jpg"
            style={{ borderRadius: "100%", width: "50%", height: "80%" }}
            alt="AkashYadav"
          />
          <h4 className="mt-5">Akash Yadav</h4>
          <h6>Product Strategist & Feature Innovator (Demo Project)</h6>
        </div>
        <div className="col-6 p-3">
          <p>
            Akash Yadav contributed creative ideas and enhancements that took
            the project beyond a basic clone — from suggesting unique UI
            elements to adding advanced concepts like AI-powered trading bots.
            Their vision helped shape the platform into a richer, more
            interactive experience, blending technical execution with innovative
            thinking.
          </p>
          <p>
            Always looking ahead, they focus on how to make projects smarter,
            faster, and more engaging.
          </p>
          <p>
            Connect on{" "}
            <a href="/" style={{ textDecoration: "none" }}>
              Homepage
            </a>{" "}
            /{" "}
            <a href="/" style={{ textDecoration: "none" }}>
              TradingQnA
            </a>{" "}
            /{" "}
            <a href="/" style={{ textDecoration: "none" }}>
              Twitter
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Team;
