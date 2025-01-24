import { describe, it, expect } from "bun:test";
import { render, fireEvent, waitFor, screen } from "@testing-library/react";
import App from "./Hello";


describe("Hello Component", () => {
  it("evento en react", async () => {

    render(<App />);
    
    const button = screen.getByText("count is 1");
    // expect(screen.getByRole('heading')).toHaveTextContent('List of Users')
    fireEvent.click(button);
    // Use waitFor to wait for the DOM to update
    await waitFor(() => {
      // Expect the counter to be 1
      expect(screen.getByText("count is 2")).toBeTruthy();
    });
  });
});
