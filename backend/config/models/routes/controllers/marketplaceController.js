export const getMarketplaceItems = (req, res) => {
  res.json({
    success: true,
    items: [
      { id: 1, name: "Carbon Credit 1", price: 120 },
      { id: 2, name: "Carbon Credit 2", price: 300 },
    ]
  });
};