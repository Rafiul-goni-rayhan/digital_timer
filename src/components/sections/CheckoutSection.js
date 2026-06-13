'use client';
import React, { useState } from 'react';
import { Button } from "@heroui/react";
import Image from 'next/image';

export default function CheckoutSection() {
 
  const [quantity, setQuantity] = useState(1);
  const [isProductChecked, setIsProductChecked] = useState(true);
  const [paymentMethod, setPaymentMethod] = useState('cod'); // cod, bkash, rocket, nagad

  const unitPrice = 1190;
  const currentQuantity = isProductChecked ? quantity : 0;
  const totalPrice = unitPrice * currentQuantity;

  const handleIncrement = () => {
    if (!isProductChecked) setIsProductChecked(true);
    setQuantity(prev => prev + 1);
  };

  const handleDecrement = () => {
    if (quantity > 1) setQuantity(prev => prev - 1);
  };

  return (
    <section id="checkout" className="bg-[#d4e4fc] dark:bg-gray-900 py-12 px-4 transition-colors duration-300 scroll-mt-6">
      
      <div className="max-w-5xl mx-auto bg-[#cfe1fc] dark:bg-gray-800 rounded-none border border-[#273c5c]/30 shadow-md overflow-hidden">
        
        <h2 className="bg-[#273c5c] dark:bg-gray-950 text-white text-center py-4 text-xl md:text-2xl font-bold tracking-wide">
          অর্ডার করতে নিচের ফর্মটি পূরণ করুন
        </h2>
        
        <div className="p-4 md:p-8 grid grid-cols-1 md:grid-cols-12 gap-8 text-slate-800 dark:text-gray-100">
          
         
          <div className="md:col-span-7 space-y-6">
            <h3 className="font-extrabold text-gray-700 dark:text-white border-b border-gray-400/40 pb-2 text-base">
              Billing details
            </h3>
            
            <form className="space-y-4 text-sm font-bold">
              <div>
                <label className="block mb-1.5 text-gray-700 dark:text-gray-300">
                  আপনার নাম <span className="text-red-500">*</span>
                </label>
                <input 
                  type="text" 
                  className="w-full border border-gray-400 dark:border-gray-700 p-2.5 rounded-none bg-[#eaf2ff] dark:bg-gray-900 focus:outline-none focus:border-[#273c5c]" 
                  required 
                />
              </div>
              
              <div>
                <label className="block mb-1.5 text-gray-700 dark:text-gray-300">
                  আপনার সম্পূর্ণ ঠিকানা <span className="text-red-500">*</span>
                </label>
                <input 
                  type="text" 
                  placeholder="House number and street name" 
                  className="w-full border border-gray-400 dark:border-gray-700 p-2.5 rounded-none bg-[#eaf2ff] dark:bg-gray-900 focus:outline-none focus:border-[#273c5c]" 
                  required 
                />
              </div>
              
              <div>
                <label className="block mb-1.5 text-gray-700 dark:text-gray-300">
                  আপনার ফোন নাম্বার <span className="text-red-500">*</span>
                </label>
                <input 
                  type="tel" 
                  className="w-full border border-gray-400 dark:border-gray-700 p-2.5 rounded-none bg-[#eaf2ff] dark:bg-gray-900 focus:outline-none focus:border-[#273c5c]" 
                  required 
                />
              </div>
            </form>

            <div className="mt-8">
              <h3 className="font-extrabold text-gray-700 dark:text-white mb-3 text-base">
                Your Products
              </h3>
              
              <div className="border border-gray-300/60 dark:border-gray-700 p-4 bg-[#f2f6fc] dark:bg-gray-900/50 flex items-center justify-between text-xs md:text-sm font-bold">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input 
                    type="checkbox" 
                    checked={isProductChecked}
                    onChange={(e) => setIsProductChecked(e.target.checked)}
                    className="w-4 h-4 accent-[#273c5c]" 
                  />
                  <span>ডিজিটাল টাইমার সুইচ × 1</span>
                </label>
                
                <div className="flex items-center gap-1 border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 shadow-sm">
                  <button onClick={handleDecrement} className="px-3 py-0.5 hover:bg-gray-100 dark:hover:bg-gray-700 font-extrabold text-base transition cursor-pointer">-</button>
                  <span className="px-2 text-sm font-black w-6 text-center">{quantity}</span>
                  <button onClick={handleIncrement} className="px-3 py-0.5 hover:bg-gray-100 dark:hover:bg-gray-700 font-extrabold text-base transition cursor-pointer">+</button>
                </div>
                
                <span className="font-black text-gray-700 dark:text-white">
                  ৳ {isProductChecked ? totalPrice.toLocaleString() : '0'}.00
                </span>
              </div>
            </div>
          </div>

          <div className="md:col-span-5 border-t md:border-t-0 md:border-l border-gray-400/40 dark:border-gray-700 pt-6 md:pt-0 md:pl-6 space-y-6 text-sm font-bold">
            <h3 className="font-extrabold text-gray-700 dark:text-white border-b border-gray-400/40 pb-2 text-base">
              Your order
            </h3>
            
            <div className="space-y-3.5">
              <div className="flex justify-between font-extrabold text-gray-500 dark:text-gray-400 text-xs uppercase tracking-wider">
                <span>Product</span>
                <span>Subtotal</span>
              </div>
              
              <div className="flex justify-between items-center py-2 border-b border-dashed border-gray-400 text-gray-700 dark:text-gray-200">
                <div className="flex items-center gap-2 max-w-[75%] font-medium">
                  <div className="bg-white p-1 border border-gray-200 shrink-0">
                    <Image src="/img_1.png" alt="Thumbnail" width={32} height={32} className="object-contain" />
                  </div>
                  <span className="text-xs md:text-sm font-bold">
                    ডিজিটাল টাইমার সুইচ <span className="text-gray-400 font-normal">1190 </span>
                  </span>
                </div>
                <span className="font-black text-gray-800 dark:text-white">
                  ৳ 1190.00
                </span>
              </div>
              
              <div className="flex justify-between py-1 text-gray-600 dark:text-gray-400">
                <span>Subtotal</span>
                <span className="font-black">৳ {totalPrice.toLocaleString()}.00</span>
              </div>
              
              <div className="flex justify-between font-black text-base text-gray-800 dark:text-white border-t border-gray-400 pt-3">
                <span>Total</span>
                <span className="text-base text-gray-800 dark:text-blue-400">
                  ৳ {totalPrice.toLocaleString()}.00
                </span>
              </div>
            </div>

            <div className="space-y-4 pt-2">
              
              {/* Cash on Delivery */}
              <div className="space-y-1">
                <label className="flex items-center gap-2 font-bold text-gray-700 dark:text-gray-200 cursor-pointer select-none">
                  <input type="radio" name="payment" checked={paymentMethod === 'cod'} onChange={() => setPaymentMethod('cod')} className="w-4 h-4 accent-[#273c5c]" />
                  <span>Cash on delivery</span>
                </label>
                {paymentMethod === 'cod' && (
                  <p className="text-gray-500 dark:text-gray-400 text-xs font-normal ml-6 transition-all">
                    Pay with cash upon delivery.
                  </p>
                )}
              </div>

              <div className="space-y-3">
                
                {/* bKash */}
                <div className="space-y-2">
                  <label className="flex items-center gap-2 font-bold text-gray-700 dark:text-gray-200 cursor-pointer select-none">
                    <input type="radio" name="payment" checked={paymentMethod === 'bkash'} onChange={() => setPaymentMethod('bkash')} className="w-4 h-4 accent-[#273c5c]" />
                    <span>bKash</span>
                    <span className="text-pink-500 font-black text-xs px-1 border border-pink-200 rounded bg-pink-50 ml-1">বিকাশ</span>
                  </label>
                  {paymentMethod === 'bkash' && (
                    <div className="ml-6 p-3 bg-pink-50/40 border border-pink-200 rounded space-y-2 text-xs transition-all">
                      <p className="text-pink-700 font-bold">bKash Payment Gateway</p>
                      <div>
                        <label className="block mb-1 text-gray-600">bKash Personal Number:</label>
                        <input type="text" placeholder="017XXXXXXXX" className="w-full border border-gray-300 p-2 bg-white focus:outline-none" />
                      </div>
                      <div>
                        <label className="block mb-1 text-gray-600">bKash Transaction ID:</label>
                        <input type="text" placeholder="8N7A6D5EE7M" className="w-full border border-gray-300 p-2 bg-white focus:outline-none" />
                      </div>
                    </div>
                  )}
                </div>

                {/* Rocket */}
                <div className="space-y-2">
                  <label className="flex items-center gap-2 font-bold text-gray-700 dark:text-gray-200 cursor-pointer select-none">
                    <input type="radio" name="payment" checked={paymentMethod === 'rocket'} onChange={() => setPaymentMethod('rocket')} className="w-4 h-4 accent-[#273c5c]" />
                    <span>Rocket</span>
                    <span className="text-purple-600 font-black text-xs px-1 border border-purple-200 rounded bg-purple-50 ml-1">রকেট</span>
                  </label>
                  {paymentMethod === 'rocket' && (
                    <div className="ml-6 p-3 bg-purple-50/40 border border-purple-200 rounded space-y-2 text-xs transition-all">
                      <p className="text-purple-700 font-bold">Rocket Payment Gateway</p>
                      <div>
                        <label className="block mb-1 text-gray-600">Rocket Number:</label>
                        <input type="text" placeholder="017XXXXXXXX" className="w-full border border-gray-300 p-2 bg-white focus:outline-none" />
                      </div>
                      <div>
                        <label className="block mb-1 text-gray-600">Rocket Transaction ID:</label>
                        <input type="text" placeholder="8N7A6D5EE7M" className="w-full border border-gray-300 p-2 bg-white focus:outline-none" />
                      </div>
                    </div>
                  )}
                </div>

                {/* Nagad */}
                <div className="space-y-2">
                  <label className="flex items-center gap-2 font-bold text-gray-700 dark:text-gray-200 cursor-pointer select-none">
                    <input type="radio" name="payment" checked={paymentMethod === 'nagad'} onChange={() => setPaymentMethod('nagad')} className="w-4 h-4 accent-[#273c5c]" />
                    <span>Nagad</span>
                    <span className="text-orange-500 font-black text-xs px-1 border border-orange-200 rounded bg-orange-50 ml-1">নগদ</span>
                  </label>
                  {paymentMethod === 'nagad' && (
                    <div className="ml-6 p-3 bg-orange-50/40 border border-orange-200 rounded space-y-2 text-xs transition-all">
                      <p className="text-orange-700 font-bold">Nagad Payment Gateway</p>
                      <div>
                        <label className="block mb-1 text-gray-600">Nagad Number:</label>
                        <input type="text" placeholder="017XXXXXXXX" className="w-full border border-gray-300 p-2 bg-white focus:outline-none" />
                      </div>
                      <div>
                        <label className="block mb-1 text-gray-600">Nagad Transaction ID:</label>
                        <input type="text" placeholder="8N7A6D5EE7M" className="w-full border border-gray-300 p-2 bg-white focus:outline-none" />
                      </div>
                    </div>
                  )}
                </div>

              </div>
            </div>

            <p className="text-[11px] text-gray-400 dark:text-gray-500 font-normal leading-tight">
              Your personal data will be used to process your order, support your experience throughout this website, and for other purposes described in our <span className="underline cursor-pointer">privacy policy</span>.
            </p>

            <Button 
              size="lg"
              radius="none"
              className="w-full bg-[#273c5c] dark:bg-white text-white dark:text-[#273c5c] font-black py-6 text-base md:text-lg shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              🔒 Place Order ৳ {totalPrice.toLocaleString()}.00
            </Button>
          </div>
          
        </div>
      </div>
    </section>
  );
}