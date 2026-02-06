import { render, screen } from "@testing-library/react";
import App from "../App";
import {test, expect } from "vitest";

/**
 * App Root Test
 * - Ensures application renders without crash
 */
test("renders application root", () => {
  render(
   
      <App />
   
  );

  expect(
    screen.getByRole("heading", { name: /admin login/i })
  ).toBeInTheDocument();
});