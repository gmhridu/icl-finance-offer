"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  MessageCircle,
  Play,
  TrendingUp,
  Clock,
  Users,
  Shield,
  CheckCircle,
  ArrowRight,
  Zap,
  DollarSign,
  Smartphone,
  HandCoins,
  PiggyBank,
  Gift,
  ArrowUpRight,
  ExternalLink,
} from "lucide-react";

import { BsWhatsapp } from "react-icons/bs";

export default function ICLFinanceLanding() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());

  useEffect(() => {
    setIsLoaded(true);
    setCurrentYear(new Date().getFullYear());
  }, []);

  const whatsappUrl = "https://chat.whatsapp.com/HylRK3z0LaN63OHGM15XNE";

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-amber-50 overflow-x-hidden font-sans">
      {/* Modern Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 sm:-top-40 -right-20 sm:-right-40 w-48 h-48 sm:w-96 sm:h-96 bg-gradient-to-br from-emerald-300 to-emerald-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-20 sm:-bottom-40 -left-20 sm:-left-40 w-48 h-48 sm:w-96 sm:h-96 bg-gradient-to-br from-amber-300 to-amber-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-2000"></div>
        <div className="absolute top-1/3 left-1/4 w-40 h-40 sm:w-80 sm:h-80 bg-gradient-to-br from-green-200 to-emerald-100 rounded-full mix-blend-multiply filter blur-2xl opacity-15 animate-pulse animation-delay-4000"></div>
      </div>

      <div className="relative z-10">
        {/* Modern Hero Section */}
        <section
          className={`relative px-4 py-12 sm:py-16 md:py-20 lg:py-32 transition-all duration-1000 transform ${
            isLoaded ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <div className="max-w-7xl mx-auto text-center">
            <div className="mb-6 sm:mb-8">
              <Badge className="bg-gradient-to-r from-emerald-600 to-green-600 text-white px-4 sm:px-6 py-2 sm:py-3 text-xs sm:text-sm font-semibold mb-4 sm:mb-6 shadow-lg hover:shadow-xl transition-all duration-300 inline-flex items-center">
                <Zap className="w-3 h-3 sm:w-4 sm:h-4 mr-2" />
                Pakistan's Most Trusted Investment Platform
              </Badge>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-gray-900 mb-6 sm:mb-8 leading-tight tracking-tight px-2">
              <span className="bg-gradient-to-r from-emerald-600 via-green-600 to-emerald-600 bg-clip-text text-transparent animate-gradient">
                Daily Withdrawals
              </span>
              <br />
              <span className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mt-2 sm:mt-4 block">
                Pakistan's Fastest Payment System
              </span>
            </h1>

            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-600 mb-8 sm:mb-10 md:mb-12 max-w-4xl mx-auto leading-relaxed font-medium px-2 sm:px-4">
              Start earning today with instant daily withdrawals to JazzCash &
              EasyPaisa.
              <span className="block text-emerald-600 font-bold mt-2">
                No delays • No waiting • Guaranteed payments
              </span>
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-stretch sm:items-center mb-8 sm:mb-10 md:mb-12 px-4 max-w-2xl mx-auto">
              <Button
                asChild
                size="lg"
                className="w-full sm:w-auto bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white px-6 sm:px-8 md:px-10 py-5 sm:py-5 md:py-6 text-base sm:text-lg font-bold rounded-xl sm:rounded-2xl shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300 border-2 border-emerald-500"
              >
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 sm:gap-3"
                >
                  <BsWhatsapp className="w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0" />
                  <span>Join WhatsApp Group</span>
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
                </a>
              </Button>

              <Button
                variant="outline"
                size="lg"
                className="w-full sm:w-auto border-2 border-emerald-600 text-emerald-600 hover:bg-emerald-600 hover:text-white px-6 sm:px-8 py-5 sm:py-5 md:py-6 text-base sm:text-lg font-bold rounded-xl sm:rounded-2xl transition-all duration-300"
              >
                <ExternalLink className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                Learn More
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 md:gap-6 max-w-4xl mx-auto px-4">
              <div className="flex items-center justify-center gap-3 text-gray-700 font-medium text-sm sm:text-base p-3 sm:p-0">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-600" />
                </div>
                <span>Instant Payments</span>
              </div>
              <div className="flex items-center justify-center gap-3 text-gray-700 font-medium text-sm sm:text-base p-3 sm:p-0">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-600" />
                </div>
                <span>Daily Earnings</span>
              </div>
              <div className="flex items-center justify-center gap-3 text-gray-700 font-medium text-sm sm:text-base p-3 sm:p-0 sm:col-span-2 md:col-span-1">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-600" />
                </div>
                <span>100% Secure</span>
              </div>
            </div>
          </div>
        </section>

        {/* Modern Video Section */}
        <section
          className={`py-12 sm:py-16 md:py-20 px-4 transition-all duration-1000 delay-300 transform ${
            isLoaded ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-8 sm:mb-10 md:mb-12">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 mb-4 sm:mb-6 px-2">
                <Play className="w-8 h-8 sm:w-10 sm:h-10 inline-block mr-2 sm:mr-4 text-emerald-600" />
                How ICL Finance Works
              </h2>
              <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto px-2">
                Watch this quick tutorial to understand how you can start
                earning today
              </p>
            </div>

            {/* Video Container - Optimized for vertical video */}
            <div className="flex justify-center items-center">
              <div className="w-full max-w-md sm:max-w-lg md:max-w-xl lg:max-w-2xl">
                <div className="overflow-hidden border-0">
                  <div className="p-0">
                    <video
                      className="w-full h-auto max-h-[70vh] md:max-h-[75vh] lg:max-h-[80vh] object-contain mx-auto"
                      src="/ad-normal-quality.mp4"
                      autoPlay
                      muted
                      loop
                      playsInline
                      controls
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="text-center mt-6 sm:mt-8 space-y-4 px-2">
              <p className="text-base sm:text-lg text-gray-700 font-medium">
                After watching the video, click the button below to join our
                official community
              </p>
              <Button
                asChild
                size="lg"
                className="w-full sm:w-auto bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white px-6 sm:px-8 py-4 sm:py-4 text-base sm:text-lg font-bold rounded-xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
              >
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 sm:gap-3"
                >
                  <BsWhatsapp className="w-5 h-5 sm:w-6 sm:h-6" />
                  Join WhatsApp Community
                  <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5" />
                </a>
              </Button>
            </div>
          </div>
        </section>

        {/* Modern How It Works Section */}
        <section
          className={`py-12 sm:py-16 md:py-20 px-4 bg-gradient-to-br from-emerald-50/50 to-white/50 backdrop-blur-sm transition-all duration-1000 delay-500 transform ${
            isLoaded ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-10 sm:mb-12 md:mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 mb-4 sm:mb-6 px-2">
                <TrendingUp className="w-8 h-8 sm:w-10 sm:h-10 inline-block mr-2 sm:mr-4 text-emerald-600" />
                Simple 3-Step Process
              </h2>
              <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto px-2">
                Start earning in minutes with our simple and transparent process
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              {/* Step 1 */}
              <div className="group relative h-full">
                <div className="absolute -inset-1 bg-gradient-to-r from-emerald-600 to-green-600 rounded-3xl blur opacity-25 group-hover:opacity-40 transition duration-300"></div>
                <Card className="relative h-full shadow-xl hover:shadow-2xl transition-all duration-300 border-0 bg-white transform hover:-translate-y-2">
                  <CardContent className="p-6 sm:p-8 text-center h-full flex flex-col justify-between">
                    <div>
                      <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                        <span className="text-2xl sm:text-3xl font-black text-white">
                          1
                        </span>
                      </div>
                      <div className="mb-4">
                        <HandCoins className="w-10 h-10 sm:w-12 sm:h-12 mx-auto text-emerald-600 mb-3 sm:mb-4" />
                      </div>
                      <h3 className="text-xl sm:text-2xl font-black text-gray-900 mb-3 sm:mb-4">
                        Choose Investment Plan
                      </h3>
                      <p className="text-sm sm:text-base text-gray-600 font-medium leading-relaxed">
                        Select from our range of investment plans that suit your
                        budget and earning goals
                      </p>
                    </div>
                    <div className="mt-4 sm:mt-6 inline-flex items-center gap-2 text-emerald-600 font-semibold text-sm sm:text-base">
                      <span>Start from PKR 2,000</span>
                      <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Step 2 */}
              <div className="group relative h-full">
                <div className="absolute -inset-1 bg-gradient-to-r from-emerald-600 to-green-600 rounded-3xl blur opacity-25 group-hover:opacity-40 transition duration-300"></div>
                <Card className="relative h-full shadow-xl hover:shadow-2xl transition-all duration-300 border-0 bg-white transform hover:-translate-y-2">
                  <CardContent className="p-6 sm:p-8 text-center h-full flex flex-col justify-between">
                    <div>
                      <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                        <span className="text-2xl sm:text-3xl font-black text-white">
                          2
                        </span>
                      </div>
                      <div className="mb-4">
                        <PiggyBank className="w-10 h-10 sm:w-12 sm:h-12 mx-auto text-emerald-600 mb-3 sm:mb-4" />
                      </div>
                      <h3 className="text-xl sm:text-2xl font-black text-gray-900 mb-3 sm:mb-4">
                        Earn Daily Profits
                      </h3>
                      <p className="text-sm sm:text-base text-gray-600 font-medium leading-relaxed">
                        Watch your earnings grow every day with transparent
                        profit tracking in your dashboard
                      </p>
                    </div>
                    <div className="mt-4 sm:mt-6 inline-flex items-center gap-2 text-emerald-600 font-semibold text-sm sm:text-base">
                      <span>Up to 15% Daily</span>
                      <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Step 3 */}
              <div className="group relative h-full">
                <div className="absolute -inset-1 bg-gradient-to-r from-emerald-600 to-green-600 rounded-3xl blur opacity-25 group-hover:opacity-40 transition duration-300"></div>
                <Card className="relative h-full shadow-xl hover:shadow-2xl transition-all duration-300 border-0 bg-white transform hover:-translate-y-2">
                  <CardContent className="p-6 sm:p-8 text-center h-full flex flex-col justify-between">
                    <div>
                      <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                        <span className="text-2xl sm:text-3xl font-black text-white">
                          3
                        </span>
                      </div>
                      <div className="mb-4">
                        <Smartphone className="w-10 h-10 sm:w-12 sm:h-12 mx-auto text-emerald-600 mb-3 sm:mb-4" />
                      </div>
                      <h3 className="text-xl sm:text-2xl font-black text-gray-900 mb-3 sm:mb-4">
                        Instant Withdrawal
                      </h3>
                      <p className="text-sm sm:text-base text-gray-600 font-medium leading-relaxed">
                        Withdraw your earnings instantly to JazzCash or
                        EasyPaisa - no waiting, no delays
                      </p>
                    </div>
                    <div className="mt-4 sm:mt-6 inline-flex items-center gap-2 text-emerald-600 font-semibold text-sm sm:text-base">
                      <span>Within 5 Minutes</span>
                      <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Modern Daily Withdrawal Highlight Section */}
        <section
          className={`py-12 sm:py-16 md:py-20 px-4 transition-all duration-1000 delay-700 transform ${
            isLoaded ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <div className="max-w-5xl mx-auto">
            <div className="bg-gradient-to-br from-emerald-600 via-green-600 to-emerald-700 rounded-2xl sm:rounded-3xl p-6 sm:p-10 md:p-12 lg:p-16 text-white shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 sm:w-64 sm:h-64 bg-white/10 rounded-full -mr-16 sm:-mr-32 -mt-16 sm:-mt-32"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 sm:w-48 sm:h-48 bg-white/10 rounded-full -ml-12 sm:-ml-24 -mb-12 sm:-mb-24"></div>

              <div className="relative z-10 text-center">
                <div className="mb-6 sm:mb-8">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white/20 rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6 backdrop-blur-sm">
                    <DollarSign className="w-10 h-10 sm:w-12 sm:h-12 text-white animate-pulse" />
                  </div>
                </div>

                <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4 sm:mb-6">
                  Daily Withdrawal System
                </h2>

                <p className="text-xl sm:text-2xl md:text-3xl font-bold mb-6 sm:mb-8 text-emerald-100">
                  ⚡ Pakistan's Fastest Payment Gateway
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-10 max-w-4xl mx-auto">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-white/20">
                    <Smartphone className="w-6 h-6 sm:w-8 sm:h-8 mb-2 sm:mb-3 mx-auto" />
                    <h3 className="font-bold text-base sm:text-lg mb-1 sm:mb-2">
                      JazzCash Support
                    </h3>
                    <p className="text-sm sm:text-base text-emerald-100">
                      Instant transfers to your JazzCash account
                    </p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-white/20">
                    <Smartphone className="w-6 h-6 sm:w-8 sm:h-8 mb-2 sm:mb-3 mx-auto" />
                    <h3 className="font-bold text-base sm:text-lg mb-1 sm:mb-2">
                      EasyPaisa Support
                    </h3>
                    <p className="text-sm sm:text-base text-emerald-100">
                      Quick withdrawals to EasyPaisa wallet
                    </p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-white/20">
                    <DollarSign className="w-6 h-6 sm:w-8 sm:h-8 mb-2 sm:mb-3 mx-auto" />
                    <h3 className="font-bold text-base sm:text-lg mb-1 sm:mb-2">
                      USDT Support
                    </h3>
                    <p className="text-sm sm:text-base text-emerald-100">
                      Cryptocurrency withdrawals available
                    </p>
                  </div>
                </div>

                <Button
                  asChild
                  size="lg"
                  className="w-full sm:w-auto bg-white text-emerald-600 hover:bg-emerald-50 px-6 sm:px-8 md:px-10 py-5 sm:py-6 text-base sm:text-lg font-black rounded-xl sm:rounded-2xl shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300 border-2 border-white"
                >
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 sm:gap-3"
                  >
                    <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6" />
                    Start Earning Today
                    <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5" />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Modern Referral System Section */}
        <section
          className={`py-12 sm:py-16 md:py-20 px-4 bg-gradient-to-br from-gray-50 to-white transition-all duration-1000 delay-900 transform ${
            isLoaded ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-8 sm:mb-10 md:mb-12">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 mb-4 sm:mb-6 px-2">
                <Gift className="w-8 h-8 sm:w-10 sm:h-10 inline-block mr-2 sm:mr-4 text-emerald-600" />
                Referral Rewards Program
              </h2>
              <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto px-2">
                Earn extra income through our optional referral system
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              <Card className="shadow-xl border-0 bg-gradient-to-br from-emerald-50 to-white">
                <CardContent className="p-6 sm:p-8">
                  <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 bg-emerald-100 rounded-xl sm:rounded-2xl flex items-center justify-center flex-shrink-0">
                      <Users className="w-6 h-6 sm:w-8 sm:h-8 text-emerald-600" />
                    </div>
                    <div>
                      <h3 className="text-xl sm:text-2xl font-black text-gray-900">
                        Work Independently
                      </h3>
                      <p className="text-sm sm:text-base text-gray-600 font-medium">
                        No referrals required
                      </p>
                    </div>
                  </div>
                  <p className="text-sm sm:text-base text-gray-700 font-medium leading-relaxed mb-4 sm:mb-6">
                    Start earning immediately without referring anyone. Focus on
                    your own investments and receive daily withdrawals.
                  </p>
                  <div className="flex items-center gap-2 text-emerald-600 font-semibold text-sm sm:text-base">
                    <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
                    <span>100% Independent Earning</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-xl border-0 bg-gradient-to-br from-amber-50 to-white">
                <CardContent className="p-6 sm:p-8">
                  <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 bg-amber-100 rounded-xl sm:rounded-2xl flex items-center justify-center flex-shrink-0">
                      <Gift className="w-6 h-6 sm:w-8 sm:h-8 text-amber-600" />
                    </div>
                    <div>
                      <h3 className="text-xl sm:text-2xl font-black text-gray-900">
                        Bonus Earnings
                      </h3>
                      <p className="text-sm sm:text-base text-gray-600 font-medium">
                        Optional referral rewards
                      </p>
                    </div>
                  </div>
                  <div className="space-y-3 sm:space-y-4">
                    <div className="bg-amber-50 p-3 sm:p-4 rounded-xl border border-amber-200">
                      <div className="flex items-center gap-2 sm:gap-3 mb-1 sm:mb-2">
                        <span className="text-amber-600 font-bold text-base sm:text-lg">
                          🎁
                        </span>
                        <span className="font-bold text-gray-900 text-sm sm:text-base">
                          10% Instant Bonus
                        </span>
                      </div>
                      <p className="text-gray-700 text-xs sm:text-sm">
                        Get 10% immediately when someone joins with your link
                      </p>
                    </div>
                    <div className="bg-amber-50 p-3 sm:p-4 rounded-xl border border-amber-200">
                      <div className="flex items-center gap-2 sm:gap-3 mb-1 sm:mb-2">
                        <span className="text-amber-600 font-bold text-base sm:text-lg">
                          💰
                        </span>
                        <span className="font-bold text-gray-900 text-sm sm:text-base">
                          8% Daily Commission
                        </span>
                      </div>
                      <p className="text-gray-700 text-xs sm:text-sm">
                        Receive 8% of their daily earnings every day
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Modern WhatsApp Community Section */}
        <section
          className={`py-12 sm:py-16 md:py-20 px-4 transition-all duration-1000 delay-1100 transform ${
            isLoaded ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <div className="max-w-5xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 mb-6 sm:mb-8 px-2">
              <BsWhatsapp className="w-8 h-8 sm:w-10 sm:h-10 inline-block mr-2 sm:mr-4 text-emerald-600" />
              Join Our Official Community
            </h2>

            <p className="text-base sm:text-lg md:text-xl text-gray-600 mb-8 sm:mb-10 md:mb-12 max-w-3xl mx-auto px-2">
              Connect with our team, get real-time updates, and see daily
              payment proofs from thousands of active members
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-10 md:mb-12">
              <div className="bg-white rounded-xl sm:rounded-2xl p-5 sm:p-6 shadow-lg border border-emerald-100">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-emerald-100 rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-3 sm:mb-4">
                  <Users className="w-6 h-6 sm:w-8 sm:h-8 text-emerald-600" />
                </div>
                <h3 className="font-bold text-lg sm:text-xl text-gray-900 mb-1 sm:mb-2">
                  10,000+ Members
                </h3>
                <p className="text-sm sm:text-base text-gray-600">
                  Active community of successful investors
                </p>
              </div>

              <div className="bg-white rounded-xl sm:rounded-2xl p-5 sm:p-6 shadow-lg border border-emerald-100">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-emerald-100 rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-3 sm:mb-4">
                  <Shield className="w-6 h-6 sm:w-8 sm:h-8 text-emerald-600" />
                </div>
                <h3 className="font-bold text-lg sm:text-xl text-gray-900 mb-1 sm:mb-2">
                  Official Group
                </h3>
                <p className="text-sm sm:text-base text-gray-600">
                  Verified by ICL Finance team
                </p>
              </div>

              <div className="bg-white rounded-xl sm:rounded-2xl p-5 sm:p-6 shadow-lg border border-emerald-100 sm:col-span-2 md:col-span-1">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-emerald-100 rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-3 sm:mb-4">
                  <Clock className="w-6 h-6 sm:w-8 sm:h-8 text-emerald-600" />
                </div>
                <h3 className="font-bold text-lg sm:text-xl text-gray-900 mb-1 sm:mb-2">
                  24/7 Support
                </h3>
                <p className="text-sm sm:text-base text-gray-600">
                  Round-the-clock assistance available
                </p>
              </div>
            </div>

            <Button
              asChild
              size="lg"
              className="w-full sm:w-auto bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white px-8 sm:px-10 md:px-12 py-5 sm:py-6 text-lg sm:text-xl font-black rounded-xl sm:rounded-2xl shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300 mx-4 sm:mx-0"
            >
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 sm:gap-4"
              >
                <BsWhatsapp className="w-6 h-6 sm:w-7 sm:h-7" />
                Join Official WhatsApp Group
                <ArrowUpRight className="w-5 h-5 sm:w-6 sm:h-6" />
              </a>
            </Button>
          </div>
        </section>

        {/* Modern Footer / Disclaimer Section */}
        <footer
          className={`py-10 sm:py-12 px-4 bg-gray-900 text-white transition-all duration-1000 delay-1300 transform ${
            isLoaded ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-6 sm:mb-8">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-emerald-600 rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6">
                <Shield className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
              </div>

              <div className="bg-amber-600/20 border border-amber-600/50 rounded-xl sm:rounded-2xl p-5 sm:p-6 mb-6 sm:mb-8 max-w-3xl mx-auto backdrop-blur-sm">
                <div className="flex items-center justify-center gap-2 sm:gap-3 mb-2 sm:mb-3">
                  <Shield className="w-5 h-5 sm:w-6 sm:h-6 text-amber-400 flex-shrink-0" />
                  <h3 className="text-amber-400 font-bold text-lg sm:text-xl">
                    Important Notice
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-gray-300 font-medium leading-relaxed">
                  This is the{" "}
                  <strong className="text-white">
                    official ICL Finance WhatsApp group
                  </strong>
                  . Beware of fake groups and individuals claiming to represent
                  us. Only join through the official link provided on this
                  website.
                </p>
              </div>

              <div className="border-t border-gray-700 pt-6 sm:pt-8">
                <p className="text-sm sm:text-base text-gray-400 font-medium">
                  © {currentYear} ICL Finance | All Rights Reserved
                </p>
                <p className="text-xs sm:text-sm text-gray-500 mt-2">
                  Trusted Investment Platform in Pakistan
                </p>
              </div>
            </div>
          </div>
        </footer>
      </div>

      <style jsx>{`
        @keyframes pulse {
          0%,
          100% {
            opacity: 0.15;
          }
          50% {
            opacity: 0.25;
          }
        }

        @keyframes gradient {
          0%,
          100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }

        .animation-delay-2000 {
          animation-delay: 2s;
        }

        .animation-delay-4000 {
          animation-delay: 4s;
        }

        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }
      `}</style>
    </div>
  );
}
