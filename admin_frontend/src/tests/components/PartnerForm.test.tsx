import { render, screen } from "@testing-library/react";
import PartnerForm from "../../components/partners/PartnerForm";
import {test, expect } from "vitest";

/**
 * Partner Form Test
 * - Form render
 */
test("renders partner form", () => {
  render(<PartnerForm onSuccess={() => {}} />);

  expect(
  screen.getByRole("button", { name: /add partner/i })
).toBeInTheDocument();
});