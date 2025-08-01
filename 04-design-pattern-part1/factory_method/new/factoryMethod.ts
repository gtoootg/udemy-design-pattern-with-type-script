import { get } from "lodash";

abstract class CreditCardFactory {
  abstract createCreditCard();
  abstract registerCreditCard(creditCard: CreditCard);
}

abstract class CreditCard {
  abstract getOwner();
  abstract getCardNumber();
  abstract getCardType();
}

class VisaCard extends CreditCard {
  constructor(private owner: string, private cardNumber: string) {
    super();
  }
  getOwner() {
    return this.owner;
  }
  getCardNumber() {
    return this.cardNumber;
  }
  getCardType() {
    return "Visa";
  }
}

class VisaCreditCardFactory extends CreditCardFactory {
  createCreditCard() {
    return new VisaCard("John Doe", "1234-5678-9012-3456");
  }

  registerCreditCard(creditCard: CreditCard) {
    console.log(
      `Registering ${creditCard.getCardType()} card for ${creditCard.getOwner()}`
    );
  }
}
