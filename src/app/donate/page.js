"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Heart, CreditCard, Lock, ArrowRight, CheckCircle2, Loader2 } from "lucide-react";

export default function DonatePage() {
  const [donationType, setDonationType] = useState("one-time"); // 'one-time' or 'monthly'
  const [amount, setAmount] = useState(50);
  const [customAmount, setCustomAmount] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const presetAmounts = [25, 50, 100, 250];

  const handleAmountClick = (val) => {
    setAmount(val);
    setCustomAmount("");
  };

  const handleCustomAmountChange = (e) => {
    const val = e.target.value;
    setCustomAmount(val);
    if (val && !isNaN(val)) {
      setAmount(Number(val));
    }
  };

  const handleDonate = () => {
    setIsProcessing(true);
    // Simulate network request
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
    }, 1500);
  };

  return (
    <div className="flex flex-col w-full min-h-screen pt-24 pb-20 bg-muted/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-12">
          
          {/* Left Column: Context */}
          <div className="flex-1">
            <div className="sticky top-28">
              <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-2xl mb-6">
                <Heart className="h-8 w-8 text-primary fill-primary/20" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
                Your generosity changes lives.
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                Every contribution helps us deliver critical education, healthcare, and clean water to communities around the world.
              </p>
              
              <div className="space-y-6 text-sm text-muted-foreground bg-background p-6 rounded-2xl border">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 h-8 w-8 rounded-full bg-secondary flex items-center justify-center font-bold text-primary">1</div>
                  <p><strong>Impact immediately.</strong> Your funds are deployed within 48 hours to where they are needed most.</p>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 h-8 w-8 rounded-full bg-secondary flex items-center justify-center font-bold text-primary">2</div>
                  <p><strong>100% transparent.</strong> We cover our operating costs separately. Every cent you donate goes to the field.</p>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 h-8 w-8 rounded-full bg-secondary flex items-center justify-center font-bold text-primary">3</div>
                  <p><strong>Tax-deductible.</strong> You will receive a receipt for your tax records immediately after donating.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Donation Form or Success Screen */}
          <div className="flex-1">
            <div className="bg-background rounded-3xl p-6 md:p-10 shadow-2xl border">
              {isSuccess ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center text-center py-10"
                >
                  <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle2 className="h-12 w-12" />
                  </div>
                  <h2 className="text-3xl font-bold mb-4">Thank You!</h2>
                  <p className="text-lg text-muted-foreground mb-8">
                    Your generous donation of <strong>${amount}</strong> has been received successfully. A receipt has been sent to your email.
                  </p>
                  <Button 
                    variant="outline" 
                    size="lg" 
                    className="w-full rounded-xl"
                    onClick={() => setIsSuccess(false)}
                  >
                    Make another donation
                  </Button>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <h2 className="text-2xl font-bold mb-6">Make a Donation</h2>
                  
                  {/* Type Toggle */}
                  <div className="flex p-1 bg-secondary rounded-xl mb-8">
                    <button
                      className={`flex-1 py-3 text-sm font-semibold rounded-lg transition-all ${
                        donationType === "one-time" 
                          ? "bg-background text-foreground shadow-sm" 
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                      onClick={() => setDonationType("one-time")}
                    >
                      Give Once
                    </button>
                    <button
                      className={`flex-1 py-3 text-sm font-semibold rounded-lg transition-all ${
                        donationType === "monthly" 
                          ? "bg-background text-foreground shadow-sm" 
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                      onClick={() => setDonationType("monthly")}
                    >
                      Monthly
                    </button>
                  </div>

                  {/* Amount Selection */}
                  <div className="mb-8">
                    <label className="block text-sm font-medium mb-4">Select an amount</label>
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      {presetAmounts.map((preset) => (
                        <button
                          key={preset}
                          className={`py-4 rounded-xl text-lg font-bold border-2 transition-all ${
                            amount === preset && !customAmount
                              ? "border-primary bg-primary/5 text-primary"
                              : "border-border hover:border-primary/50 text-foreground"
                          }`}
                          onClick={() => handleAmountClick(preset)}
                        >
                          ${preset}
                        </button>
                      ))}
                    </div>
                    
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground font-bold">$</span>
                      <input
                        type="number"
                        placeholder="Custom Amount"
                        value={customAmount}
                        onChange={handleCustomAmountChange}
                        className={`w-full pl-8 pr-4 py-4 rounded-xl border-2 transition-all outline-none text-lg font-bold ${
                          customAmount
                            ? "border-primary bg-primary/5 text-primary"
                            : "border-border focus:border-primary/50"
                        }`}
                      />
                    </div>
                  </div>

                  {/* Personal Info Mock */}
                  <div className="space-y-4 mb-8">
                    <h3 className="text-lg font-semibold mb-2">Personal Information</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <input type="text" placeholder="First Name" className="w-full px-4 py-3 rounded-xl border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" />
                      <input type="text" placeholder="Last Name" className="w-full px-4 py-3 rounded-xl border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" />
                    </div>
                    <input type="email" placeholder="Email Address" className="w-full px-4 py-3 rounded-xl border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" />
                  </div>

                  {/* Payment Mock */}
                  <div className="mb-8">
                    <h3 className="text-lg font-semibold mb-4">Payment Method</h3>
                    <div className="p-4 border rounded-xl flex items-center justify-between mb-4 bg-secondary/50">
                      <div className="flex items-center gap-3">
                        <CreditCard className="text-muted-foreground" />
                        <span className="font-medium">Credit Card</span>
                      </div>
                      <div className="h-4 w-4 rounded-full border-4 border-primary bg-background"></div>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <Button 
                    onClick={handleDonate}
                    disabled={isProcessing}
                    size="lg" 
                    className="w-full h-16 text-lg rounded-xl flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-white shadow-lg border-0 transition-all hover:scale-[1.02]"
                  >
                    {isProcessing ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      <>
                        <Lock className="h-5 w-5" />
                        Donate ${amount} {donationType === "monthly" ? "Monthly" : ""}
                        <ArrowRight className="h-5 w-5 ml-2" />
                      </>
                    )}
                  </Button>
                  
                  <p className="text-xs text-center text-muted-foreground mt-4">
                    By donating, you agree to our Terms of Service and Privacy Policy.
                  </p>
                </motion.div>
              )}
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}
