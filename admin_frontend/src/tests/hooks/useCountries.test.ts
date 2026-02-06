import { renderHook } from "@testing-library/react";
import {useCountries} from "../../hooks/useCountries";
import {test, expect } from "vitest";


/**
 * useCountries Hook Test
 */
test("returns country list", async () => {
  const { result } = renderHook(() => useCountries());

  expect(result.current).toBeDefined();
});