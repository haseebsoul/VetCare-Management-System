import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Sales from "./Sales";
import { useVetCare } from "../context/VetCareContext";

jest.mock("../context/VetCareContext", () => ({
  useVetCare: jest.fn()
}));

const products = [
  {
    id: "product-1",
    name: "Canine supplement",
    unit: "bottle",
    salePrice: 250,
    isActive: true,
    batches: [{ quantity: 12 }]
  }
];

const savedSales = [
  {
    id: "sale-1",
    saleNumber: "VC-TEST-001",
    createdAt: "2026-12-09T08:30:00.000Z",
    totalAmount: 500,
    paymentMethod: "Cash",
    items: [
      { productName: "Canine supplement", quantity: 1, subtotal: 250 },
      { productName: "Canine supplement", quantity: 1, subtotal: 250 }
    ]
  }
];

beforeEach(() => {
  jest.clearAllMocks();
});

test("renders live sales metrics and grouped transaction history", () => {
  useVetCare.mockReturnValue({
    sales: savedSales,
    products,
    loading: false,
    error: "",
    recordSale: jest.fn()
  });

  render(<Sales />);

  expect(screen.getByText("VC-TEST-001")).toBeInTheDocument();
  expect(screen.getByText("Canine supplement × 2")).toBeInTheDocument();
  expect(screen.getByText("2")).toBeInTheDocument();
  expect(screen.getAllByText("Rs. 500")).toHaveLength(2);
});

test("opens the sale form and records a sale through the context handler", async () => {
  const recordSale = jest.fn().mockResolvedValue({ saleNumber: "VC-TEST-002" });

  useVetCare.mockReturnValue({
    sales: [],
    products,
    loading: false,
    error: "",
    recordSale
  });

  render(<Sales />);

  await userEvent.click(screen.getByRole("button", { name: /record sale/i }));
  expect(screen.getByRole("heading", { name: /record sale/i })).toBeInTheDocument();

  const quantity = screen.getByRole("spinbutton", { name: /quantity/i });
  await userEvent.clear(quantity);
  await userEvent.type(quantity, "3");
  await userEvent.click(screen.getByRole("button", { name: /save sale/i }));

  await waitFor(() => {
    expect(recordSale).toHaveBeenCalledWith({
      productId: "product-1",
      quantity: 3,
      paymentMethod: "Cash"
    });
  });
  await waitFor(() => {
    expect(screen.queryByRole("heading", { name: /record sale/i })).not.toBeInTheDocument();
  });
});
