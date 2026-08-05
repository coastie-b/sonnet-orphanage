import { useState } from "react";
import { PayPalButtons } from "@paypal/react-paypal-js";

function Donation() {
  const [amount, setAmount] = useState("10");

  return (
    <div className="min-h-screen bg-gray-100 py-16 px-6">

      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-xl p-12">

        <h1 className="text-4xl font-bold text-center text-blue-700">
          ❤️ Donate to Sonnet Orphanage
        </h1>

        <p className="text-center text-gray-600 mt-4 mb-10">
          Every contribution helps provide food, education,
          healthcare and a brighter future for our children.
        </p>

      </div>

      {/* ================= PAYMENT METHODS ================= */}

      <section className="bg-gray-100 py-20">

        <div className="max-w-6xl mx-auto px-6">

          <h2 className="text-4xl font-bold text-center text-blue-700 mb-12">
            Choose Your Preferred Payment Method
          </h2>

          <div className="grid lg:grid-cols-2 gap-8">

            {/* STK PUSH */}

            <div className="bg-white rounded-2xl shadow-lg p-8">

              <h3 className="text-3xl font-bold text-green-700 mb-6">
                💚 M-Pesa STK Push
              </h3>

              <p className="text-gray-600 mb-6">
                Receive an instant payment request on your phone.
              </p>

              <input
                type="text"
                placeholder="Phone Number"
                className="w-full border rounded-lg p-4 mb-4"
              />

              <input
                type="number"
                placeholder="Amount"
                className="w-full border rounded-lg p-4 mb-6"
              />

              <button className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-lg font-bold">
                Pay with M-Pesa
              </button>

            </div>
            {/* BUY GOODS */}

<div className="bg-white rounded-2xl shadow-lg p-8">

  <h3 className="text-3xl font-bold text-green-700 mb-6">
    🟢 M-Pesa Buy Goods
  </h3>

  <p className="text-gray-600 mb-6">
    Donate quickly and securely using M-Pesa Buy Goods.
  </p>

  <div className="space-y-4">

    <div className="flex justify-between border-b pb-2">
      <span className="font-semibold">Business Name</span>
      <span>Sonnet Orphanage</span>
    </div>

    <div className="flex justify-between border-b pb-2">
      <span className="font-semibold">Till Number</span>
      <span className="font-bold text-green-700 text-xl">
        4354860
      </span>
    </div>

  </div>

  <div className="mt-8 p-4 rounded-lg bg-green-50 border border-green-200">

    <h4 className="font-bold text-green-700 mb-2">
      Payment Instructions
    </h4>

    <ol className="list-decimal list-inside text-gray-700 space-y-2">
      <li>Open the M-Pesa Menu.</li>
      <li>Select <strong>Lipa na M-Pesa</strong>.</li>
      <li>Select <strong>Buy Goods and Services</strong>.</li>
      <li>Enter Till Number <strong>4354860</strong>.</li>
      <li>Enter the amount you wish to donate.</li>
      <li>Enter your M-Pesa PIN and confirm the payment.</li>
    </ol>

  </div>

</div>
{/* PAYBILL */}

<div className="bg-white rounded-2xl shadow-lg p-8">

  <h3 className="text-3xl font-bold text-purple-700 mb-6">
    🟣 M-Pesa Paybill
  </h3>

  <p className="text-gray-600 mb-6">
    Donate securely using the M-Pesa Paybill service.
  </p>

  <div className="space-y-4">

    <div className="flex justify-between border-b pb-2">
      <span className="font-semibold">Business Number</span>
      <span className="font-bold text-purple-700 text-xl">
        880100
      </span>
    </div>

    <div className="flex justify-between border-b pb-2">
      <span className="font-semibold">Account Number</span>
      <span className="font-bold">
        435486
      </span>
    </div>

  </div>

  <div className="mt-8 p-4 rounded-lg bg-purple-50 border border-purple-200">

    <h4 className="font-bold text-purple-700 mb-2">
      Payment Instructions
    </h4>

    <ol className="list-decimal list-inside text-gray-700 space-y-2">
      <li>Open the M-Pesa Menu.</li>
      <li>Select <strong>Lipa na M-Pesa</strong>.</li>
      <li>Select <strong>Paybill</strong>.</li>
      <li>Enter Business Number <strong>880100</strong>.</li>
      <li>Enter Account Number <strong>435486</strong>.</li>
      <li>Enter the donation amount.</li>
      <li>Enter your M-Pesa PIN and confirm the payment.</li>
    </ol>

  </div>

</div>
            {/* BANK TRANSFER */}

<div className="bg-white rounded-2xl shadow-lg p-8">

  <h3 className="text-3xl font-bold text-blue-700 mb-6">
    🏦 Bank Transfer
  </h3>

  <p className="text-gray-600 mb-6">
    Support Sonnet Orphanage by making a direct bank transfer using the details below.
  </p>

  <div className="space-y-4">

    <div className="flex justify-between border-b pb-2">
      <span className="font-semibold">Bank Name</span>
      <span>Stanbic Bank Kenya</span>
    </div>

    <div className="flex justify-between border-b pb-2">
      <span className="font-semibold">Account Name</span>
      <span>Edgar</span>
    </div>

    <div className="flex justify-between border-b pb-2">
      <span className="font-semibold">Account Number</span>
      <span>0100010129383</span>
    </div>

    <div className="flex justify-between border-b pb-2">
      <span className="font-semibold">Currency</span>
      <span>KES</span>
    </div>

  </div>

  <div className="mt-8 p-4 rounded-lg bg-blue-50 border border-blue-200">

    <h4 className="font-bold text-blue-700 mb-2">
      Payment Confirmation
    </h4>

    <p className="text-gray-700">
      After making your bank transfer, kindly send your payment confirmation to:
    </p>

    <p className="mt-3 font-semibold text-blue-700">
      justines2101@gmail.com
    </p>

  </div>

</div>

            {/* PAYPAL */}

            <div className="bg-white rounded-2xl shadow-lg p-8">

              <h3 className="text-3xl font-bold text-blue-600 mb-6">
                💳 PayPal
              </h3>

              <p className="text-gray-600 mb-4">
                International supporters can donate securely using PayPal.
              </p>

              <input
                type="number"
                value={amount}
                min="1"
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Enter donation amount (USD)"
                className="w-full border rounded-lg p-4 mb-6"
              />

              <PayPalButtons
                style={{
                  layout: "vertical",
                  color: "blue",
                  shape: "rect",
                  label: "paypal",
                }}
                createOrder={(data, actions) => {
                  return actions.order.create({
                    purchase_units: [
                      {
                        amount: {
                          value: amount || "1",
                        },
                      },
                    ],
                  });
                }}
                onApprove={(data, actions) => {
                  return actions.order.capture().then((details) => {
                    alert(
                      `Thank you ${details.payer.name.given_name} for donating $${amount}!`
                    );
                  });
                }}
              />

            </div>
                        {/* CREDIT / DEBIT CARD */}

            <div className="bg-white rounded-2xl shadow-lg p-8">

              <h3 className="text-3xl font-bold text-indigo-700 mb-6">
                💳 Credit / Debit Card
              </h3>

              <p className="text-gray-600 mb-6">
                Visa, Mastercard and other cards will be supported here.
              </p>

              <button
                className="w-full bg-indigo-700 hover:bg-indigo-800 text-white py-4 rounded-lg font-bold"
              >
                Coming Soon
              </button>

            </div>

          </div>

        </div>

      </section>

      {/* WHY DONATE */}

      <section className="max-w-6xl mx-auto px-6 py-20">

        <h2 className="text-4xl font-bold text-center text-blue-700 mb-12">
          Why Your Donation Matters
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-white rounded-2xl shadow-lg p-8">

            <div className="text-5xl mb-5">🍛</div>

            <h3 className="text-2xl font-bold mb-4">
              Food
            </h3>

            <p className="text-gray-600">
              Your support provides nutritious meals every day to children
              living at Sonnet Orphanage.
            </p>

          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8">

            <div className="text-5xl mb-5">📚</div>

            <h3 className="text-2xl font-bold mb-4">
              Education
            </h3>

            <p className="text-gray-600">
              Donations help buy books, uniforms, school fees and learning
              materials for every child.
            </p>

          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8">

            <div className="text-5xl mb-5">❤️</div>

            <h3 className="text-2xl font-bold mb-4">
              Healthcare
            </h3>

            <p className="text-gray-600">
              Every child deserves proper medical care and a healthy future.
            </p>

          </div>

        </div>

      </section>

      {/* THANK YOU */}

      <section className="bg-blue-700 text-white py-20">

        <div className="max-w-5xl mx-auto text-center px-6">

          <h2 className="text-5xl font-bold">
            Thank You ❤️
          </h2>

          <p className="text-xl mt-8 leading-9">

            Every donation changes a child's future.

            <br /><br />

            Thank you for choosing to support Sonnet Orphanage.

            <br /><br />

            Together we can provide hope, education, shelter,
            healthcare and love to every child.

          </p>

        </div>

      </section>

    </div>
  );
}

export default Donation;
