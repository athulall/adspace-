const generateInvoice = (booking) => {
  return {
    invoiceNumber: `INV-${Date.now()}`,
    amount: booking.totalAmount,
    date: new Date()
  };
};

module.exports = generateInvoice;
