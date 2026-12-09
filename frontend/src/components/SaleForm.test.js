import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import SaleForm from "./SaleForm";

const products = [
  {
    id: "product-1",
    name: "Canine supplement",
    unit: "bottle",
    salePrice: 250,
    batches: [{ quantity: 12 }]
  }
];

test("submits a validated sale with the chosen payment method", async () => {
  const onSave = jest.fn().mockResolvedValue({ saleNumber: "VC-TEST-1" });
  const onClose = jest.fn();

  render(
    <SaleForm
      products={products}
      onSave={onSave}
      onClose={onClose}
    />
  );

  const quantity = screen.getByRole("spinbutton", { name: /quantity/i });
  await userEvent.clear(quantity);
  await userEvent.type(quantity, "4");
  await userEvent.selectOptions(
    screen.getByRole("combobox", { name: /payment method/i }),
    "Card"
  );
  await userEvent.click(screen.getByRole("button", { name: /save sale/i }));

  await waitFor(() => {
    expect(onSave).toHaveBeenCalledWith({
      productId: "product-1",
      quantity: 4,
      paymentMethod: "Card"
    });
  });

  await waitFor(() => expect(onClose).toHaveBeenCalledTimes(1));
});

test("shows the backend error and keeps the sale form open", async () => {
  const onSave = jest.fn().mockRejectedValue(
    new Error("Insufficient stock. Only 2 unit(s) are available.")
  );
  const onClose = jest.fn();

  render(
    <SaleForm
      products={products}
      onSave={onSave}
      onClose={onClose}
    />
  );

  await userEvent.click(screen.getByRole("button", { name: /save sale/i }));

  expect(await screen.findByRole("alert")).toHaveTextContent(
    "Insufficient stock. Only 2 unit(s) are available."
  );
  expect(onClose).not.toHaveBeenCalled();
});
