import { render, screen } from "@testing-library/react";
import ProjectModal from "./ProjectModal";

const noop = () => {};

test("links to the project when it has a url", () => {
  const card = {
    title: "Live",
    url: "https://example.com/",
    img: "live.png",
    tech: "React",
    for: "Demo",
  };
  render(<ProjectModal selectedCard={card} onClose={noop} />);
  expect(screen.getByRole("link")).toHaveAttribute("href", card.url);
  expect(screen.queryByText(/no longer public/i)).not.toBeInTheDocument();
});

test("shows no link and an archived note for archived projects", () => {
  const card = {
    title: "Old",
    archived: true,
    img: "old.png",
    tech: "React",
    for: "Demo",
  };
  render(<ProjectModal selectedCard={card} onClose={noop} />);
  expect(screen.queryByRole("link")).not.toBeInTheDocument();
  expect(screen.getByText(/no longer public/i)).toBeInTheDocument();
});
