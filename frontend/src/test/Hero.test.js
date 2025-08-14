import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Hero from "../landing_page/home/Hero"; // adjust path if needed

describe("Hero Component", () => {
  test("renders hero image", () => {
    render(<Hero />);
    const heroImage = screen.getByAltText("HeroImg"); // match actual alt text
    expect(heroImage).toBeInTheDocument();
    expect(heroImage).toHaveAttribute("src", "/media/homeHero.png"); // match actual src
  });

  test("renders main heading", () => {
    render(<Hero />);
    expect(
      screen.getByRole("heading", { name: /invest in everything/i })
    ).toBeInTheDocument();
  });

  test("renders description text", () => {
    render(<Hero />);
    expect(
      screen.getByText(
        /online platform to invest in stocks, derivatives, mutual funds, ETFs, bonds, and more/i
      )
    ).toBeInTheDocument();
  });

  test("renders signup button", () => {
    render(<Hero />);
    const signupButton = screen.getByRole("button", { name: /sign up for free/i });
    expect(signupButton).toBeInTheDocument();
    expect(signupButton).toHaveClass("btn-primary");
  });
});
