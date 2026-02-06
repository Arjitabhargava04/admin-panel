import { render, screen } from "@testing-library/react";
import Staff from "../../pages/Staff";
import { beforeEach, test, expect, vi} from "vitest";

/**
 * Staff Page Test
 * - Page render
 */

beforeEach(() => {
  globalThis.fetch = vi.fn(() =>
    Promise.resolve({
      json: () => Promise.resolve([]),
    } as any)
  );
});

test("renders staff page", () => {
  render(<Staff />);
  expect(screen.getByText(/practices/i)).toBeInTheDocument();
});