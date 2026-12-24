import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "./components/App/App";

test("renders without crashing", () => {
  render(
    <MemoryRouter>
      <App />
    </MemoryRouter>
  );
  expect(screen.getByText("Marin Umegane")).toBeInTheDocument();
});

test("locks body scroll while the project modal is open", () => {
  render(
    <MemoryRouter initialEntries={["/projects"]}>
      <App />
    </MemoryRouter>
  );
  expect(document.body.style.overflow).toBe("");

  fireEvent.click(screen.getByText("J.A.I LLC Website"));
  expect(document.body.style.overflow).toBe("hidden");

  fireEvent.keyDown(document, { key: "Escape" });
  expect(document.body.style.overflow).toBe("");
});
