import price1 from '../assets/candal.png';
import price2 from '../assets/beolon.png';
import price3 from '../assets/birthday.png';
export const PriceInfo = [
     {
         img: price1,
         price: "$27.50",
         value: "Standard",
         lists: [
             {text: "Unlimited Send Message"},
             {text: "100 GB File Storage"},
             {text: "Free Toll Access"},
             {text: "Lifetime Call Support"},
             {text: "Premium Security"},
         ],
         buttons: [
              {btnText: "Get Package", to: "/"}
         ]
     },
     {
         img: price2,
         price: "$35.00",
         value: "Premium",
         lists: [
             {text: "Unlimited Send Message"},
             {text: "100 GB File Storage"},
             {text: "Free Toll Access"},
             {text: "Lifetime Call Support"},
             {text: "Premium Security"},
         ],
         buttons: [
              {btnText: "Get Package", to: "/"}
         ]
     },
     {
         img: price3,
         price: "$48.50",
         value: "Ultimate",
         lists: [
             {text: "Unlimited Send Message"},
             {text: "100 GB File Storage"},
             {text: "Free Toll Access"},
             {text: "Lifetime Call Support"},
             {text: "Premium Security"},
         ],
         buttons: [
              {btnText: "Get Package", to: "/"}
         ]
     },

]

// price head text
export const PriceHeadInfo = [
     {
         text: "Pricing Plan",
         head: "No Hidden Charges, You Can Choose Your Plan"
     }
]