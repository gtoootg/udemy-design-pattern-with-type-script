class Order {
  placeOrder(name: string): string {
    const invoice = new Invoice();
    const product = new Product();
    const payment = new Payment();

    const invoiceResult = invoice.sendInvoice(name);
    const productResult = product.getProduct(name);
    const paymentResult = payment.makePayment(name);

    return `Order placed: ${invoiceResult}, ${productResult}, ${paymentResult}`;
  }
}

class Invoice {
  public sendInvoice(name: string): string {
    return name;
  }
}

class Product {
  public getProduct(name: string): string {
    return name;
  }
}

class Payment {
  public makePayment(name: string): string {
    return name;
  }
}

function run() {
  const order = new Order();
  console.log(order.placeOrder("John Doe"));
}
