import { render, screen } from "@testing-library/react";
import App from "../App";
import "@testing-library/jest-dom";
import { expect } from "vitest";
test('muestra el título "Get started"', () => {
render(<App />);
expect(screen.getByText("Get started")).toBeInTheDocument();
});

test("verificacion atributo 'title'",()=>{
    render(<App />);
    const nuevoElemento=screen.getByTitle("Soy gilipollas");
    expect(nuevoElemento).toBeInTheDocument();
});