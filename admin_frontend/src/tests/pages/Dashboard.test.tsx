import { render, screen } from "@testing-library/react";
import Dashboard from "../../pages/Dashboard";
import {test, expect } from "vitest";

/**
 * Dashboard Test
 * - Renders dashboard heading
 */
test("renders dashboard page", () => {
  render(<Dashboard />);

  expect(screen.getByText(/dashboard/i)).toBeInTheDocument();
});