import { render, screen } from "@testing-library/react";
import ProtectedRoute from "../../ProtectedRoute";
import { MemoryRouter } from "react-router-dom";
import {test, expect } from "vitest";

/**
 * Protected Route Test
 * - Redirects user if token not present
 */
test("redirects unauthenticated user", () => {

  render(
    <MemoryRouter>
      <ProtectedRoute>
        <div>Protected Content</div>
      </ProtectedRoute>
    </MemoryRouter>
  );

  expect(screen.queryByText("Protected Content")).not.toBeInTheDocument();
});