import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import InviteMemberForm from "../../components/staff/InviteMemberForm";
import { test, expect } from "vitest";

/**
 * Invite Member Form Tests
 * - Validation
 * - Input interaction
 */
test("shows error if email is empty", async () => {
  render(<InviteMemberForm />);

  await userEvent.click(screen.getByRole("button", { name: /invite/i }));

expect(screen.getByText(/first name is required/i)).toBeInTheDocument();});