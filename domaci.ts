
// funkcija addOrder("Nina Smoljan", "Belgrade, Serbia", 21000, "Monitor", 5000, "eur")

//Input argumenti:
//ime i prezime, grad i drzava, zip, ime proizvoda, kolicina, valuta (eur/rsd)

//Output: (RETURN)
//{firstName: "Nina", lastName:"Smoljan", city:"Belgrade", country:"Serbia", zip:11000, productName:"Ime", amount: 50, currency:"eur"}


type CurrencyType = "RSD" | "EUR";

interface OrderInterface {
    firstName: string,
    lastName: string,
    city: string,
    country: string,
    zip: number,
    productName: string,
    amount: number,
    currency: CurrencyType,
}

function addOrder(name: string,location: string, zip: number, productName: string, amount: number, currency: CurrencyType): OrderInterface{

    const splitName = name.split(" ");
    const splitLocation = location.split(" ");

    return {
        firstName: splitName[0] ?? "",
        lastName: splitName[1] ?? "",
        city: splitLocation[0] ?? "",
        country: splitLocation[1] ?? "",
        zip: zip,
        productName: productName,
        amount: amount,
        currency: currency
    };
}

const singleOrder = addOrder("Antonina Smoljan", "Belgrade, Serbia", 11000, "Monitor", 5, "EUR");
console.log(singleOrder);